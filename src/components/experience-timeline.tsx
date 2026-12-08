"use client";

import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type Dispatch,
  type ReactNode,
  type SetStateAction,
} from "react";

import { Reveal } from "@/components/motion/reveal";
import { TechList } from "@/components/tech-list";
import { experience } from "@/data/experience";
import { cn } from "@/lib/utils";

type ActiveState = [number, Dispatch<SetStateAction<number>>];

const ActiveContext = createContext<ActiveState | null>(null);

function useActive() {
  const ctx = useContext(ActiveContext);
  if (!ctx) throw new Error("useActive must be used inside <ExperienceProvider>");
  return ctx;
}

/** Shares which role is currently being read between the rail and the timeline. */
export function ExperienceProvider({ children }: { children: ReactNode }) {
  const state = useState(0);
  return <ActiveContext.Provider value={state}>{children}</ActiveContext.Provider>;
}

const pad = (n: number) => String(n).padStart(2, "0");

/** Pinned in the left rail on large screens: which role you're on, and how far along. */
export function ExperienceRail() {
  const [active] = useActive();
  const job = experience[active];
  const total = experience.length;

  return (
    <div className="mt-10 hidden space-y-4 lg:block" aria-hidden>
      <div className="flex items-baseline justify-between font-mono text-xs text-muted-foreground">
        <span className="text-foreground">{pad(active + 1)}</span>
        <span>/ {pad(total)}</span>
      </div>
      <div className="relative h-px bg-border">
        <motion.div
          className="absolute inset-y-0 left-0 bg-foreground"
          initial={false}
          animate={{ width: `${((active + 1) / total) * 100}%` }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25 }}
          className="space-y-1 text-sm"
        >
          <p className="font-medium">{job.placement.replace(/^Placed at /, "")}</p>
          <p className="text-muted-foreground">
            {job.start} – {job.end}
          </p>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export function ExperienceTimeline() {
  const [active, setActive] = useActive();
  const listRef = useRef<HTMLOListElement>(null);

  // The line fills as the middle of the viewport moves through the list.
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 50%", "end 50%"] });
  const fill = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });

  // A role becomes active when it crosses a thin band in the middle of the viewport.
  useEffect(() => {
    const items = listRef.current?.querySelectorAll<HTMLElement>("[data-index]");
    if (!items?.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(Number(entry.target.getAttribute("data-index")));
        }
      },
      { rootMargin: "-48% 0px -50% 0px" },
    );
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, [setActive]);

  return (
    <ol ref={listRef} className="relative space-y-14 pl-6 sm:pl-8">
      {/* track + scroll-linked fill */}
      <span aria-hidden className="absolute inset-y-0 left-0 w-px bg-border" />
      <motion.span
        aria-hidden
        style={{ scaleY: fill }}
        className="absolute inset-y-0 left-0 w-px origin-top bg-foreground"
      />

      {experience.map((job, i) => {
        const isActive = i === active;
        const isPast = i < active;

        return (
          <li key={`${job.start}-${job.placement}`} className="relative">
            <div data-index={i}>
              <span
                aria-hidden
                className={cn(
                  "absolute top-1.5 -left-[calc(1.5rem+4.5px)] size-2.5 rounded-full border transition-colors duration-300 sm:-left-9.25",
                  isActive || isPast
                    ? "border-foreground bg-foreground"
                    : "border-foreground/40 bg-background",
                )}
              />
              <article
                className={cn(
                  "space-y-4 transition-opacity duration-500",
                  isActive ? "opacity-100" : "lg:opacity-45",
                )}
              >
                <Reveal as="header" className="space-y-1.5">
                  <p className="label-mono">
                    <time>{job.start}</time> – <time>{job.end}</time> · {job.location}
                  </p>
                  <h3 className="text-xl font-semibold tracking-tight">{job.role}</h3>
                  <p className="text-muted-foreground">
                    {job.company} <span aria-hidden>·</span> {job.placement}
                  </p>
                </Reveal>

                <Reveal as="p" delay={0.06} className="max-w-3xl leading-relaxed">
                  {job.summary}
                </Reveal>

                <ul className="max-w-3xl space-y-2 text-[0.95rem] leading-relaxed text-muted-foreground">
                  {job.highlights.map((h, j) => (
                    <Reveal
                      as="li"
                      key={h.slice(0, 40)}
                      delay={0.1 + Math.min(j, 3) * 0.05}
                      className="grid grid-cols-[1rem_minmax(0,1fr)]"
                    >
                      <span aria-hidden className="font-mono text-foreground/40">
                        –
                      </span>
                      <span>{h}</span>
                    </Reveal>
                  ))}
                </ul>

                <Reveal delay={0.1}>
                  <TechList items={job.tech} className="pt-1" />
                </Reveal>
              </article>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
