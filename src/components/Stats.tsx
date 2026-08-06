"use client";

import { useEffect, useState } from "react";
import { useReveal } from "@/hooks/useReveal";
import { stats } from "@/data/stats";

function useCountUp(target: number, start: boolean, durationMs = 1100) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!start) return;

    // With reduced motion the duration collapses to zero, so the first frame
    // lands on the final value instead of animating toward it.
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const duration = reduced ? 0 : durationMs;

    let frame = 0;
    const began = performance.now();

    const tick = (now: number) => {
      const t = duration === 0 ? 1 : Math.min((now - began) / duration, 1);
      // easeOutCubic so it decelerates into the final value
      setValue(Math.round(target * (1 - Math.pow(1 - t, 3))));
      if (t < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target, start, durationMs]);

  return value;
}

function Stat({ value, suffix, label, start }: {
  value: number;
  suffix: string;
  label: string;
  start: boolean;
}) {
  const count = useCountUp(value, start);

  return (
    <div className="flex flex-col gap-1">
      <span className="text-3xl font-bold tabular-nums text-accent sm:text-4xl">
        {count}
        {suffix}
      </span>
      <span className="text-xs font-medium uppercase tracking-wide text-muted">{label}</span>
    </div>
  );
}

export function Stats() {
  const { ref, isVisible } = useReveal<HTMLDivElement>();

  return (
    <section aria-label="At a glance" className="mx-auto max-w-4xl px-6 pb-4">
      <div
        ref={ref}
        className="grid grid-cols-2 gap-6 rounded-2xl border border-line bg-surface p-6 sm:grid-cols-4"
      >
        {stats.map((stat) => (
          <Stat key={stat.label} {...stat} start={isVisible} />
        ))}
      </div>
    </section>
  );
}
