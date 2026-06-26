"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";

interface CourtCardProps {
  name: string;
  color: string;
  price: string;
  src: string;
  href?: string;
}

export default function CourtCard({ name, color, price, src, href = "/lapangan" }: CourtCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const rotateX = useSpring(useTransform(rawY, [-1, 1], [6, -6]), { stiffness: 300, damping: 30 });
  const rotateY = useSpring(useTransform(rawX, [-1, 1], [-6, 6]), { stiffness: 300, damping: 30 });

  function onMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = ref.current!.getBoundingClientRect();
    rawX.set(((e.clientX - rect.left) / rect.width - 0.5) * 2);
    rawY.set(((e.clientY - rect.top) / rect.height - 0.5) * 2);
  }

  function onMouseLeave() {
    rawX.set(0);
    rawY.set(0);
  }

  return (
    <Link href={href} className="block">
      <motion.div
        ref={ref}
        onMouseMove={onMouseMove}
        onMouseLeave={onMouseLeave}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d", perspective: 800 }}
        whileHover={{ scale: 1.02 }}
        transition={{ duration: 0.2 }}
        className="relative aspect-[3/4] overflow-hidden group"
      >
        <Image src={src} alt={name} fill className="object-cover transition-transform duration-700 group-hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-tp-navy/90 via-tp-navy/20 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
          <span
            className="inline-block px-3 py-1 text-xs font-bold uppercase tracking-widest mb-2"
            style={{ backgroundColor: color, color: "#0D1B38", fontFamily: "var(--font-barlow-condensed)" }}
          >
            {name}
          </span>
          <p className="text-white/70 text-sm" style={{ fontFamily: "var(--font-space-grotesk)" }}>
            {price}
          </p>
        </div>
      </motion.div>
    </Link>
  );
}
