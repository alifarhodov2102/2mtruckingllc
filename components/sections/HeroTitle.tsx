"use client";

import { motion, useReducedMotion } from "motion/react";

/** The one orchestrated moment on the page: the headline rolls in line by line. */
export function HeroTitle() {
  const reduce = useReducedMotion();
  const lines = ["Drive for a", "carrier that", "picks up", "the phone."];
  return (
    <h1 className="display text-[clamp(42px,11vw,58px)] lg:text-[clamp(56px,5.6vw,84px)] leading-[0.92]" aria-label="Drive for a carrier that picks up the phone.">
      {lines.map((l, i) => (
        <span key={l} className="block overflow-hidden pb-[0.06em]" aria-hidden>
          <motion.span
            className="block"
            initial={reduce ? false : { y: "105%" }}
            animate={{ y: 0 }}
            transition={{ duration: 0.7, delay: 0.08 * i, ease: [0.2, 0.7, 0.2, 1] }}
          >
            {l}
          </motion.span>
        </span>
      ))}
    </h1>
  );
}
