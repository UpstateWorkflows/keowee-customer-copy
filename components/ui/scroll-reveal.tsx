"use client";

/*
 * Source: 21st.dev @cnippet-dev/scroll-reveal-2 (MCP id 18654). MIT.
 * Security-reviewed 2026-10-09 (scan clean; no network, storage or HTML injection).
 * Deps: motion@13.4.6 (motiondivision, no install scripts). Pinned exact.
 * Local changes:
 *   1. Default variant is the site's quiet rise (opacity + 18px), easing matches --ease-out-soft.
 *   2. Defaults to once-only with a small viewport margin, so sections don't re-hide on scroll up.
 *   3. Respects prefers-reduced-motion (renders static).
 *   4. Added className + delay props; dropped the demo (emoji icon cards).
 *   5. 12/03/2026: quieter still (12px, 0.45s) to keep motion subtle. This is now the site's only scroll motion (word-mask headlines and parallax photos removed).
 *   Below-the-fold only: content starts hidden until hydration.
 */

import { motion, type Transition, type Variant, useInView, useReducedMotion } from "motion/react";
import { type ReactNode, useRef } from "react";

export type ScrollRevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  variants?: { hidden: Variant; visible: Variant };
  transition?: Transition;
};

const rise = { hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0 } };

export function ScrollReveal({ children, className, delay = 0, variants = rise, transition }: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -6% 0px" });
  const reduce = useReducedMotion();

  if (reduce) return <div className={className}>{children}</div>;

  return (
    <motion.div
      ref={ref}
      className={className}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      variants={variants}
      transition={transition ?? { duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export default ScrollReveal;
