import { Reveal } from "@/components/motion/reveal";
import { Section } from "@/components/section";
import { mentoring } from "@/data/education";

export function Mentoring() {
  return (
    <Section id="mentoring">
      <ul className="space-y-10">
        {mentoring.map((m) => (
          <li key={m.role} className="space-y-4">
            <Reveal as="header" className="space-y-1.5">
              <p className="label-mono">
                <time>{m.start}</time> - <time>{m.end}</time> · {m.location}
              </p>
              <h3 className="text-xl font-semibold tracking-tight">{m.role}</h3>
              <p className="text-muted-foreground">{m.organization}</p>
            </Reveal>
            <ul className="max-w-3xl space-y-2 leading-relaxed text-muted-foreground">
              {m.highlights.map((h, i) => (
                <Reveal
                  as="li"
                  key={h.slice(0, 40)}
                  delay={0.08 + i * 0.06}
                  className="grid grid-cols-[1rem_minmax(0,1fr)]"
                >
                  <span aria-hidden className="font-mono text-foreground/40">
                    -
                  </span>
                  <span>{h}</span>
                </Reveal>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </Section>
  );
}
