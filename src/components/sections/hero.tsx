import { ArrowDownRightIcon, MailIcon } from "lucide-react";
import Image from "next/image";

import profilePhoto from "@/assets/profile.jpeg";
import { HeroPin } from "@/components/motion/hero-pin";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { profile } from "@/data/profile";

export function Hero() {
  return (
    <section id="top" aria-label="Introduction" className="border-b">
      <HeroPin
        eyebrow={
          <p className="label-mono mb-6">
            {profile.role} · {profile.location}
          </p>
        }
        title={
          <h1 className="text-5xl leading-[0.95] font-semibold tracking-tighter text-balance sm:text-6xl lg:text-7xl xl:text-8xl">
            {profile.name}
          </h1>
        }
        body={
          <>
            <Reveal delay={0.1} className="mt-8 max-w-2xl space-y-4">
              <p className="text-xl leading-snug text-balance sm:text-2xl">{profile.headline}</p>
              <p className="text-base text-muted-foreground">{profile.intro}</p>
            </Reveal>
            <Reveal delay={0.2} className="mt-10 flex flex-wrap gap-3">
              <Button asChild size="lg" className="h-10 px-4">
                <a href="#experience">
                  View experience
                  <ArrowDownRightIcon data-icon="inline-end" aria-hidden />
                </a>
              </Button>
              <Button asChild size="lg" variant="outline" className="h-10 px-4">
                <a href="#contact">
                  <MailIcon data-icon="inline-start" aria-hidden />
                  Contact me
                </a>
              </Button>
            </Reveal>
          </>
        }
        media={
          <div className="overflow-hidden rounded-md border bg-muted">
            <Image
              src={profilePhoto}
              alt={`Portrait of ${profile.name}`}
              preload
              placeholder="blur"
              sizes="(min-width: 640px) 20rem, 16rem"
              className="aspect-4/5 h-auto w-full object-cover object-[50%_20%]"
            />
          </div>
        }
      />
    </section>
  );
}
