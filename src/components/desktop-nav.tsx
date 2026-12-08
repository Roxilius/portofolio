"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

import { sections, type SectionId } from "@/lib/sections";
import { cn } from "@/lib/utils";

const navItems = sections.filter((s) => s.nav);

/** Sections that aren't in the navbar highlight the closest nav item before them. */
function toNavId(id: SectionId): SectionId | null {
  const start = sections.findIndex((s) => s.id === id);
  for (let i = start; i >= 0; i--) {
    if (sections[i].nav) return sections[i].id;
  }
  return null;
}

/**
 * The section whose top has passed 45% of the viewport height.
 * Elements are looked up on every call, so sections that swap their DOM
 * (e.g. Projects switching to its pinned layout) are still tracked.
 */
function findCurrent(): SectionId | null {
  const line = window.innerHeight * 0.45;
  let current: SectionId | null = null;
  for (const s of sections) {
    const el = document.getElementById(s.id);
    if (el && el.getBoundingClientRect().top <= line) current = s.id;
  }
  return current ? toNavId(current) : null;
}

export function DesktopNav() {
  const [current, setCurrent] = useState<SectionId | null>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => setCurrent(findCurrent()));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <nav aria-label="Primary" className="hidden md:block">
      <ul className="flex items-center gap-1">
        {navItems.map((s) => {
          const active = current === s.id;
          return (
            <li key={s.id} className="relative">
              <a
                href={`#${s.id}`}
                aria-current={active ? "location" : undefined}
                className={cn(
                  "block rounded-md px-3 py-2 font-mono text-xs tracking-wide uppercase transition-colors hover:text-foreground focus-visible:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none",
                  active ? "text-foreground" : "text-muted-foreground",
                )}
              >
                {s.title}
              </a>
              {active ? (
                <motion.span
                  layoutId="nav-underline"
                  aria-hidden
                  className="absolute inset-x-3 -bottom-px h-px bg-foreground"
                  transition={{ type: "spring", stiffness: 420, damping: 36 }}
                />
              ) : null}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
