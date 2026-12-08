"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, type ReactNode } from "react";

import { LG_MOTION_QUERY, useMediaQuery } from "@/lib/use-media-query";

type HeroPinProps = {
  /** Small label above the name. */
  eyebrow: ReactNode;
  /** The <h1>. */
  title: ReactNode;
  /** Headline, intro and buttons. */
  body: ReactNode;
  /** Portrait. */
  media: ReactNode;
};

/**
 * On large screens (and without reduced motion) the hero is pinned for a
 * stretch of scroll: the name shrinks, the copy and the photo drift at
 * different speeds (parallax) and the photo fades to grayscale.
 *
 * Pinning is pure CSS (`lg:motion-safe:` variants), so server and client render
 * the same layout. The scroll-linked styles are only attached after mount on
 * matching screens; at progress 0 they are the identity, so nothing jumps.
 */
export function HeroPin({ eyebrow, title, body, media }: HeroPinProps) {
  const ref = useRef<HTMLDivElement>(null);
  const enabled = useMediaQuery(LG_MOTION_QUERY);

  // The hero starts right under the 56px sticky header, so progress begins there.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 56px", "end end"] });

  const titleScale = useTransform(scrollYProgress, [0, 1], [1, 0.82]);
  // Three layers at different speeds: name fastest up, copy slower, photo down.
  const titleY = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const eyebrowY = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const bodyY = useTransform(scrollYProgress, [0, 1], [0, -40]);
  const bodyOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.5]);
  const mediaY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const mediaScale = useTransform(scrollYProgress, [0, 1], [1, 0.9]);
  const mediaFilter = useTransform(scrollYProgress, [0, 0.8], ["grayscale(0)", "grayscale(1)"]);

  return (
    // Pin length = outer height minus the sticky area. Here 100px, about one mouse-wheel step.
    <div ref={ref} className="relative lg:motion-safe:h-[calc(100svh-3.5rem+100px)]">
      <div className="lg:motion-safe:sticky lg:motion-safe:top-14 lg:motion-safe:flex lg:motion-safe:h-[calc(100svh-3.5rem)] lg:motion-safe:items-center">
        <div className="mx-auto grid w-full max-w-6xl gap-12 px-5 pt-16 pb-16 sm:px-8 lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-center lg:gap-16 lg:pt-24 lg:pb-24 lg:motion-safe:py-0">
          <div>
            <motion.div style={enabled ? { y: eyebrowY } : undefined}>{eyebrow}</motion.div>
            <motion.div
              className="origin-bottom-left"
              style={enabled ? { scale: titleScale, y: titleY } : undefined}
            >
              {title}
            </motion.div>
            <motion.div style={enabled ? { y: bodyY, opacity: bodyOpacity } : undefined}>
              {body}
            </motion.div>
          </div>

          <motion.div
            className="mx-auto w-full max-w-[16rem] sm:max-w-xs lg:mx-0"
            style={enabled ? { y: mediaY, scale: mediaScale, filter: mediaFilter } : undefined}
          >
            {media}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
