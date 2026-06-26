"use client";

import { useRef } from "react";
import { motion, useInView } from "motion/react";

interface AnimatedTextProps {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  once?: boolean;
  mount?: boolean;
}

export default function AnimatedText({
  text,
  className = "",
  delay = 0,
  stagger = 0.06,
  once = true,
  mount = false,
}: AnimatedTextProps) {
  const words = text.split(" ");
  const containerRef = useRef<HTMLSpanElement>(null);
  // Single observer on the container — avoids N per-word observers firing
  // before parent SectionReveal has animated in (which would mark them
  // as already-seen and block the animation forever with once:true).
  const inView = useInView(containerRef, { once, margin: "-30px" });

  return (
    <span
      ref={containerRef}
      className={`inline-flex flex-wrap gap-x-[0.25em] ${className}`}
    >
      {words.map((word, i) => (
        <span key={i} className="overflow-hidden inline-block">
          <motion.span
            className="inline-block"
            initial={{ y: "110%", opacity: 0 }}
            animate={
              mount || inView
                ? { y: "0%", opacity: 1 }
                : { y: "110%", opacity: 0 }
            }
            transition={{
              duration: 0.85,
              ease: [0.16, 1, 0.3, 1],
              delay: delay + i * stagger,
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </span>
  );
}
