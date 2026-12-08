import type { ReactNode } from "react";

import { Parallax } from "@/components/motion/parallax";
import { Reveal } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";
import { getSection, type SectionId } from "@/lib/sections";

type SectionHeadingProps = {
  id: SectionId;
  lead?: ReactNode;
  /** Show the large faint index behind the heading. */
  showIndex?: boolean;
  className?: string;
};

/** "02 — Experience" label, the h2 and the large faint index that drifts on scroll. */
export function SectionHeading({ id, lead, showIndex = true, className }: SectionHeadingProps) {
  const { index, title } = getSection(id);

  return (
    <div className={cn("space-y-3", className)}>
      {/* The faint index is centered vertically behind the label + title,
          so it never pokes above the heading into the sticky header. */}
      <div className="relative space-y-3">
        {showIndex ? (
          <div
            aria-hidden
            className="pointer-events-none absolute inset-y-0 -left-1 flex items-center select-none"
          >
            <Parallax
              distance={40}
              className="font-mono text-[5.5rem] leading-none font-medium text-foreground/5 lg:text-[7.5rem]"
            >
              {index}
            </Parallax>
          </div>
        ) : null}
        <p className="relative label-mono">
          {index} — {title}
        </p>
        <h2
          id={`${id}-heading`}
          className="relative text-3xl font-semibold tracking-tight sm:text-4xl"
        >
          {title}
        </h2>
      </div>
      {lead ? <p className="max-w-xs text-sm text-muted-foreground">{lead}</p> : null}
    </div>
  );
}

type SectionProps = {
  id: SectionId;
  /** Optional one-line description under the title. */
  lead?: ReactNode;
  /** Extra content pinned in the left rail under the heading (large screens). */
  rail?: ReactNode;
  children: ReactNode;
  className?: string;
};

/**
 * Spec-sheet section layout: on large screens the heading sits in a sticky
 * left rail and the content in the right column; on small screens they stack.
 */
export function Section({ id, lead, rail, children, className }: SectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className={cn("border-b", className)}>
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 sm:px-8 lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-16 lg:py-28">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <Reveal>
            <SectionHeading id={id} lead={lead} />
            {rail}
          </Reveal>
        </div>
        {/* Each section wraps its own items in <Reveal> so they come in one by one. */}
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}
