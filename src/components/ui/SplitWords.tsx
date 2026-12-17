"use client";

import { motion } from "framer-motion";

interface SplitWordsProps {
  text: string;
  className?: string;
  /** Words (exact match) rendered in the emerald serif-italic accent style. */
  accent?: string[];
  delay?: number;
  /** Animate on mount instead of when scrolled into view. */
  immediate?: boolean;
}

/**
 * GSAP-style "masked line" text reveal: each word slides up from behind a mask.
 */
export default function SplitWords({
  text,
  className = "",
  accent = [],
  delay = 0,
  immediate = false,
}: SplitWordsProps) {
  const words = text.split(" ");
  const trigger = immediate
    ? { animate: "show" as const }
    : { whileInView: "show" as const, viewport: { once: true, margin: "-40px" } };

  return (
    <motion.span
      className={className}
      initial="hidden"
      {...trigger}
      transition={{ staggerChildren: 0.06, delayChildren: delay }}
      aria-label={text}
    >
      {words.map((word, i) => (
        <span key={i} aria-hidden className="inline-block overflow-hidden pb-[0.12em] align-top">
          <motion.span
            className={`inline-block ${
              accent.includes(word) ? "font-display italic text-emerald" : ""
            }`}
            variants={{
              hidden: { y: "110%", rotate: 4 },
              show: { y: "0%", rotate: 0, transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] } },
            }}
          >
            {word}
          </motion.span>
          {i < words.length - 1 && " "}
        </span>
      ))}
    </motion.span>
  );
}
