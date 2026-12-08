"use client";

import { motion, useMotionValue, useMotionValueEvent, useScroll } from "framer-motion";
import { useEffect, useRef, useState } from "react";

import { Reveal } from "@/components/motion/reveal";
import { ProjectCard } from "@/components/project-card";
import { Section, SectionHeading } from "@/components/section";
import { projects } from "@/data/projects";
import { PIN_QUERY, useMediaQuery } from "@/lib/use-media-query";

const LEAD = "Things I built on my own time.";
const pad = (n: number) => String(n).padStart(2, "0");
const SCROLL_RATIO = 1.4;

/** Default layout: a two-column grid (mobile, short screens, reduced motion). */
function ProjectsGrid() {
  return (
    <Section id="projects" lead={LEAD}>
      <ul className="grid gap-6 sm:grid-cols-2">
        {projects.map((project, i) => (
          <Reveal as="li" key={project.slug} delay={0.08 * (i % 2)} className="flex">
            <ProjectCard project={project} index={i} />
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}

/**
 * Pinned layout: the section sticks to the viewport and vertical scroll
 * drives the cards horizontally. The section's height is set to
 * "horizontal distance + one viewport" so the scroll length matches.
 */
function ProjectsPinned() {
  const outerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLUListElement>(null);
  const distanceRef = useRef(0);
  const [height, setHeight] = useState<number>();
  const [current, setCurrent] = useState(0);

  const x = useMotionValue(0);
  const { scrollYProgress } = useScroll({ target: outerRef, offset: ["start start", "end end"] });

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const measure = () => {
      const distance = Math.max(0, track.scrollWidth - document.documentElement.clientWidth);
      distanceRef.current = distance;
      // Vertical scroll spent per horizontal pixel, so the cards don't rush past.
      // 56px = sticky header height.
      setHeight(distance * SCROLL_RATIO + window.innerHeight - 56);
      x.set(-scrollYProgress.get() * distance);
    };

    const observer = new ResizeObserver(measure);
    observer.observe(track);
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [scrollYProgress, x]);

  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    x.set(-progress * distanceRef.current);
    // First card at the start, last card at the end.
    const next = Math.round(progress * (projects.length - 1));
    setCurrent((prev) => (prev === next ? prev : next));
  });

  return (
    <section id="projects" aria-labelledby="projects-heading" className="border-b">
      <div ref={outerRef} className="relative" style={{ height }}>
        <div className="sticky top-14 flex h-[calc(100svh-3.5rem)] flex-col justify-center gap-10 overflow-hidden">
          <div className="mx-auto flex w-full max-w-6xl items-end justify-between gap-8 px-8">
            <Reveal>
              <SectionHeading id="projects" lead={LEAD} showIndex={false} />
            </Reveal>
            <div className="w-56 space-y-3 pb-1" aria-hidden>
              <div className="flex items-baseline justify-between font-mono text-xs text-muted-foreground">
                <span className="text-foreground">{pad(current + 1)}</span>
                <span>/ {pad(projects.length)}</span>
              </div>
              <div className="relative h-px bg-border">
                <motion.div
                  className="absolute inset-0 origin-left bg-foreground"
                  style={{ scaleX: scrollYProgress }}
                />
              </div>
            </div>
          </div>

          <motion.ul
            ref={trackRef}
            style={{ x }}
            className="flex w-max gap-6 pr-8 pl-[max(2rem,calc((100%-72rem)/2+2rem))]"
          >
            {projects.map((project, i) => (
              <Reveal
                as="li"
                key={project.slug}
                delay={Math.min(i, 2) * 0.08}
                className="flex w-96 xl:w-104"
              >
                <ProjectCard project={project} index={i} />
              </Reveal>
            ))}
          </motion.ul>
        </div>
      </div>
    </section>
  );
}

export function ProjectsShowcase() {
  const pinned = useMediaQuery(PIN_QUERY);
  return pinned ? <ProjectsPinned /> : <ProjectsGrid />;
}
