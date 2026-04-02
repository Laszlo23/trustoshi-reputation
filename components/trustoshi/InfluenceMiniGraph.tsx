"use client";

import { motion } from "framer-motion";

/** Mock influence graph: wallet nodes + edges (placeholder for future graph index). */
export function InfluenceMiniGraph() {
  return (
    <div className="relative h-36 w-full overflow-hidden rounded-lg border border-border/50 bg-black/30">
      <svg viewBox="0 0 200 120" className="h-full w-full" aria-hidden>
        <defs>
          <linearGradient id="ig" x1="0" x2="1">
            <stop offset="0%" stopColor="#f7931a" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#ffd700" stopOpacity="0.9" />
          </linearGradient>
        </defs>
        {[
          [30, 60, 100, 40],
          [100, 40, 160, 70],
          [30, 60, 90, 90],
          [90, 90, 160, 70],
        ].map(([x1, y1, x2, y2], i) => (
          <motion.line
            key={i}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke="url(#ig)"
            strokeWidth="1.5"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.85 }}
            transition={{ duration: 0.6, delay: i * 0.12 }}
          />
        ))}
        {[
          [30, 60],
          [100, 40],
          [90, 90],
          [160, 70],
        ].map(([cx, cy], i) => (
          <motion.circle
            key={i}
            cx={cx}
            cy={cy}
            r="8"
            fill="#14161f"
            stroke="#f7931a"
            strokeWidth="1.5"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.4 + i * 0.08, type: "spring" }}
          />
        ))}
      </svg>
      <p className="absolute bottom-2 left-3 text-[10px] text-muted-foreground">Research → Predict → Build</p>
    </div>
  );
}
