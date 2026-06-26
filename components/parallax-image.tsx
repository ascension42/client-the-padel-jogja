"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";

export default function ParallaxImage({
  children,
  strength = 0.25,
  className = "",
}: {
  children: React.ReactNode;
  strength?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [`-${strength * 100}%`, `${strength * 100}%`]);

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <motion.div className="will-change-transform" style={{ y, scale: 1 + strength * 0.5 }}>
        {children}
      </motion.div>
    </div>
  );
}
