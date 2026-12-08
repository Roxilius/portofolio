import { Reveal } from "@/components/motion/reveal";
import { Section } from "@/components/section";
import { certifications } from "@/data/certifications";

export function Certifications() {
  return (
    <Section id="certifications">
      <div className="divide-y border-y">
        {certifications.map((c, i) => (
          <Reveal
            key={c.issuer}
            delay={i * 0.08}
            className="grid gap-3 py-6 sm:grid-cols-[16rem_minmax(0,1fr)] sm:gap-8"
          >
            <div className="space-y-1">
              <h3 className="font-semibold tracking-tight">{c.issuer}</h3>
              {c.program ? <p className="text-sm text-muted-foreground">{c.program}</p> : null}
            </div>
            <ul className="grid gap-x-6 gap-y-2 text-[0.95rem] sm:grid-cols-2">
              {c.courses.map((course) => (
                <li key={course} className="grid grid-cols-[1rem_minmax(0,1fr)]">
                  <span aria-hidden className="font-mono text-foreground/40">
                    -
                  </span>
                  <span>{course}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
