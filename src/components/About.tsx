import { site } from "@/data/site";
import { Reveal } from "./Reveal";

export function About() {
  return (
    <section id="about" className="mx-auto max-w-4xl border-t border-line px-6 py-14">
      <Reveal>
        <h2 className="mb-4 text-2xl font-bold">About</h2>
        <p className="max-w-2xl text-muted">{site.about}</p>
      </Reveal>
    </section>
  );
}
