"use client";

import { useState } from "react";

interface MarqueeProps {
  text: string;
  speed?: number;
  className?: string;
}

export default function Marquee({ text, speed = 30, className = "" }: MarqueeProps) {
  const [reversed, setReversed] = useState(false);
  const repeated = Array(8).fill(text).join("  |  ");

  return (
    <div
      className={`overflow-hidden mask-x ${className}`}
      onMouseEnter={() => setReversed(true)}
      onMouseLeave={() => setReversed(false)}
    >
      <div
        className="flex whitespace-nowrap"
        style={{
          animation: `marquee ${speed}s linear infinite ${reversed ? "reverse" : "normal"}`,
        }}
      >
        <span className="pr-8">{repeated}</span>
        <span className="pr-8" aria-hidden="true">{repeated}</span>
      </div>
      <style>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}
