import { site } from "@/data/site";

export function Hero() {
  return (
    <section id="top" className="mx-auto max-w-4xl px-6 pt-20 pb-16">
      <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
        Hi, I&apos;m <span className="text-accent">{site.name}</span>
      </h1>
      <p className="mt-3 text-sm font-medium uppercase tracking-wide text-muted">
        {site.roles.join(" · ")}
      </p>
      <p className="mt-4 max-w-2xl text-lg text-muted">{site.tagline}</p>

      <div className="mt-8 flex flex-wrap gap-3">
        <a
          href="#projects"
          className="rounded-full bg-accent-solid px-5 py-2.5 text-sm font-semibold text-accent-fg transition hover:opacity-90"
        >
          View Projects
        </a>
        <a
          href="#contact"
          className="rounded-full border border-accent px-5 py-2.5 text-sm font-semibold text-accent transition hover:bg-accent-soft"
        >
          Get in Touch
        </a>
        <a
          href={site.resumeUrl}
          className="rounded-full border border-line px-5 py-2.5 text-sm font-semibold text-muted transition hover:border-muted hover:text-foreground"
        >
          Download Resume
        </a>
      </div>
    </section>
  );
}
