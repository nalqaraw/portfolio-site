import { site } from "@/data/site";

export function Hero() {
  return (
    <section id="top" className="mx-auto max-w-4xl px-6 pt-20 pb-16">
      <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
        Hi, I&apos;m <span className="text-blue-600 dark:text-blue-400">{site.name}</span>
      </h1>
      <p className="mt-3 text-sm font-medium uppercase tracking-wide text-black/50 dark:text-white/50">
        {site.role} · {site.location}
      </p>
      <p className="mt-4 max-w-2xl text-lg text-black/70 dark:text-white/70">{site.tagline}</p>

      <div className="mt-8 flex flex-wrap gap-3">
        <a
          href="#projects"
          className="rounded-full bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:opacity-90"
        >
          View Projects
        </a>
        <a
          href="#contact"
          className="rounded-full border border-blue-600 px-5 py-2.5 text-sm font-semibold text-blue-600 transition hover:bg-blue-600/10 dark:text-blue-400"
        >
          Get in Touch
        </a>
        <a
          href={site.resumeUrl}
          className="rounded-full border border-black/15 px-5 py-2.5 text-sm font-semibold text-black/70 transition hover:border-black/30 dark:border-white/20 dark:text-white/70 dark:hover:border-white/40"
        >
          Download Resume
        </a>
      </div>
    </section>
  );
}
