import { Reveal } from "@/components/motion/reveal";
import { Section } from "@/components/section";
import { TechIcon } from "@/components/tech-icon";
import { skills } from "@/data/skills";

export function TechStack() {
  return (
    <Section id="stack" lead="What I've used at work and in my own projects.">
      <dl className="divide-y border-y">
        {skills.map((group, i) => (
          <Reveal
            key={group.category}
            delay={(i % 4) * 0.06}
            className="grid gap-3 py-5 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-6"
          >
            <dt className="label-mono pt-1.5">{group.category}</dt>
            <dd>
              <ul className="flex flex-wrap gap-x-5 gap-y-2.5">
                {group.items.map((item) => (
                  <li key={item} className="flex items-center gap-2 text-[0.95rem]">
                    <TechIcon name={item} className="size-4 shrink-0 text-muted-foreground" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </dd>
          </Reveal>
        ))}
      </dl>
    </Section>
  );
}
