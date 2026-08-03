import { Reveal } from "./Reveal";

export function About() {
  return (
    <section id="about" className="mx-auto max-w-4xl border-t border-black/10 px-6 py-14 dark:border-white/10">
      <Reveal>
        <h2 className="mb-4 text-2xl font-bold">About</h2>
        {/* TODO: replace with your real background/summary */}
        <p className="max-w-2xl text-black/70 dark:text-white/70">
          Write 2-4 sentences here about your background, what you&apos;re learning, and what kind
          of role you&apos;re targeting. Mention your language/tooling background and what
          you&apos;re currently building toward.
        </p>
      </Reveal>
    </section>
  );
}
