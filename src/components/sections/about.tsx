import { Reveal } from "@/components/motion/reveal";
import { Section } from "@/components/section";
import { profile } from "@/data/profile";

export function About() {
  return (
    <Section id="about">
      <div className="grid gap-12 xl:grid-cols-[minmax(0,1fr)_18rem]">
        <div className="max-w-2xl space-y-5 text-lg leading-relaxed">
          {profile.about.map((paragraph, i) => (
            <Reveal as="p" key={paragraph.slice(0, 32)} delay={i * 0.08}>
              {paragraph}
            </Reveal>
          ))}
        </div>

        <dl className="divide-y self-start border-y text-sm">
          {profile.facts.map((f, i) => (
            <Reveal
              key={f.term}
              delay={0.1 + i * 0.06}
              className="grid grid-cols-[6rem_minmax(0,1fr)] gap-4 py-3"
            >
              <dt className="label-mono pt-0.5">{f.term}</dt>
              <dd>{f.detail}</dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </Section>
  );
}
