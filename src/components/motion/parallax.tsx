"use client";

import { motion, useMotionValue, useReducedMotion, useScroll } from "framer-motion";
import { useEffect, useRef, type ReactNode } from "react";

type ParallaxProps = {
  children: ReactNode;
  className?: string;
  /**
   * How far (px) the element drifts over the scroll range.
   * Positive moves it up while scrolling down (slower than the page);
   * negative moves it down.
   */
  distance?: number;
  /**
   * "through": tracks the element while it crosses the viewport (for content mid-page).
   * "exit": tracks from the top of the page until the element leaves (for the hero).
   */
  range?: "through" | "exit";
  "aria-hidden"?: boolean;
};

export function Parallax({
  children,
  className,
  distance = 60,
  range = "through",
  "aria-hidden": ariaHidden,
}: ParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: range === "exit" ? ["start start", "end start"] : ["start end", "end start"],
  });

  // Starts at 0 on both server and client so hydration matches;
  // scroll is only wired up after mount, and never under reduced motion.
  const y = useMotionValue(0);

  useEffect(() => {
    if (reduce) {
      y.set(0);
      return;
    }

    const map = (progress: number) =>
      range === "exit" ? -distance * progress : distance / 2 - distance * progress;

    y.set(map(scrollYProgress.get()));
    return scrollYProgress.on("change", (progress) => y.set(map(progress)));
  }, [reduce, range, distance, scrollYProgress, y]);

  return (
    <motion.div ref={ref} className={className} style={{ y }} aria-hidden={ariaHidden}>
      {children}
    </motion.div>
  );
}
