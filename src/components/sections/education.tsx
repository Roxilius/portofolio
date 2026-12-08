import { Reveal } from "@/components/motion/reveal";
import { Section } from "@/components/section";
import { education } from "@/data/education";

export function Education() {
  return (
    <Section id="education">
      <ul className="divide-y border-y">
        {education.map((e, i) => (
          <Reveal
            as="li"
            key={e.school}
            delay={i * 0.06}
            className="grid gap-2 py-6 sm:grid-cols-[minmax(0,1fr)_auto] sm:gap-8"
          >
            <div className="space-y-1">
              <h3 className="text-xl font-semibold tracking-tight">{e.school}</h3>
              <p className="text-muted-foreground">{e.degree}</p>
            </div>
            <dl className="grid grid-cols-[auto_auto] gap-x-4 gap-y-1 text-sm sm:text-right">
              <dt className="label-mono">Period</dt>
              <dd>
                <time>{e.start}</time> - <time>{e.end}</time>
              </dd>
              <dt className="label-mono">Location</dt>
              <dd>{e.location}</dd>
              <dt className="label-mono">GPA</dt>
              <dd className="font-mono">{e.gpa}</dd>
            </dl>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
