import { ArrowUpRightIcon, MailIcon } from "lucide-react";

import { CopyEmailButton } from "@/components/copy-email-button";
import { Reveal } from "@/components/motion/reveal";
import { Section } from "@/components/section";
import { SocialIcon } from "@/components/social-icon";
import { Button } from "@/components/ui/button";
import { profile } from "@/data/profile";

export function Contact() {
  return (
    <Section id="contact" className="border-b-0">
      <div className="space-y-10">
        <div className="space-y-4">
          <Reveal as="p" className="max-w-xl text-lg text-muted-foreground">
            The easiest way to reach me is by email.
          </Reveal>
          <Reveal delay={0.08}>
            <a
              href={`mailto:${profile.email}`}
              className="inline-block font-mono text-xl break-all underline decoration-border decoration-1 underline-offset-8 transition-colors hover:decoration-foreground focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none sm:text-3xl"
            >
              {profile.email}
            </a>
          </Reveal>
        </div>

        <Reveal delay={0.16} className="flex flex-wrap gap-3">
          <Button asChild size="lg" className="h-10 px-4">
            <a href={`mailto:${profile.email}`}>
              <MailIcon data-icon="inline-start" aria-hidden />
              Email me
            </a>
          </Button>
          <CopyEmailButton email={profile.email} />
        </Reveal>

        <ul className="divide-y border-y">
          {profile.socials.map((s, i) => (
            <Reveal as="li" key={s.label} delay={0.2 + i * 0.06}>
              <a
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 py-4 transition-colors focus-visible:bg-muted focus-visible:outline-none"
              >
                <SocialIcon label={s.label} className="size-4 text-muted-foreground" />
                <span className="w-24 font-medium">{s.label}</span>
                <span className="flex-1 truncate font-mono text-sm text-muted-foreground">
                  {s.handle}
                </span>
                <ArrowUpRightIcon
                  aria-hidden
                  className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground"
                />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </Reveal>
          ))}
        </ul>
      </div>
    </Section>
  );
}
