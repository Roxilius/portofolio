"use client";

import { motion, type Variants } from "framer-motion";
import { useEffect, useRef, useState, type ReactNode, type Ref } from "react";

/*
 * Scroll reveal that replays in both directions.
 *
 * - Entering from below (scrolling down): rises into place.
 * - Leaving through the top: fades out upward.
 * - Entering from above (scrolling up): drops into place.
 * - Leaving through the bottom: fades out downward.
 *
 * The markup is identical on server and client, so hydration never leaves
 * content stuck. Reduced motion is handled by <MotionConfig reducedMotion="user">
 * in MotionProvider: the travel is dropped and only the fade remains.
 *
 * Note: IntersectionObserver measures the transformed box, so the 40px offset
 * of the hidden state acts as hysteresis and prevents flicker at the edges.
 */

const EASE = [0.22, 1, 0.36, 1] as const;
const DISTANCE = 40;

type RevealState = "below" | "show" | "above";

const variants: Variants = {
  below: { opacity: 0, y: DISTANCE, transition: { duration: 0.45, ease: EASE } },
  above: { opacity: 0, y: -DISTANCE, transition: { duration: 0.45, ease: EASE } },
  show: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: EASE, delay },
  }),
};

type Tag = "div" | "li" | "p" | "ul" | "header" | "article";

type RevealProps = {
  children: ReactNode;
  className?: string;
  as?: Tag;
  /**
   * Seconds to wait before revealing. Give list items increasing delays
   * (e.g. index * 0.06) so items entering together come in one after another.
   */
  delay?: number;
};

export function Reveal({ children, className, as = "div", delay = 0 }: RevealProps) {
  const ref = useRef<HTMLElement>(null);
  const [state, setState] = useState<RevealState>("below");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setState("show");
        else setState(entry.boundingClientRect.top < 0 ? "above" : "below");
      },
      // treat the bottom 8% of the viewport as "not yet visible"
      { rootMargin: "0px 0px -8% 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const Component = motion[as];

  return (
    <Component
      ref={ref as Ref<never>}
      className={className}
      initial="below"
      animate={state}
      custom={delay}
      variants={variants}
    >
      {children}
    </Component>
  );
}
