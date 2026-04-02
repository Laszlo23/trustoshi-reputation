"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { TrustRingSegment } from "@/lib/profile/types";

const COLORS: Record<TrustRingSegment["key"], string> = {
  reliability: "#22c55e",
  activity: "#f7931a",
  community: "#a78bfa",
  onchain: "#0052ff",
};

function conicStops(segments: TrustRingSegment[]): string {
  let pct = 0;
  const parts: string[] = [];
  for (const s of segments) {
    const start = pct;
    pct += 25;
    const alpha = 0.25 + (s.value / 100) * 0.75;
    const c = COLORS[s.key];
    const m = c.match(/^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i);
    if (m) {
      const r = parseInt(m[1], 16);
      const g = parseInt(m[2], 16);
      const b = parseInt(m[3], 16);
      parts.push(`rgba(${r},${g},${b},${alpha}) ${start}% ${pct}%`);
    } else {
      parts.push(`${c} ${start}% ${pct}%`);
    }
  }
  return parts.join(", ");
}

export function TrustScoreRing({ segments, average }: { segments: TrustRingSegment[]; average: number }) {
  const reduce = useReducedMotion();
  const gradient = `conic-gradient(from -90deg, ${conicStops(segments)})`;

  return (
    <div className="flex flex-col items-center gap-6 md:flex-row md:items-start md:justify-between">
      <div className="relative flex shrink-0 flex-col items-center">
        {!reduce && (
          <motion.div
            className="pointer-events-none absolute inset-0 rounded-full bg-bitcoin/15 blur-3xl"
            animate={{ opacity: [0.3, 0.55, 0.3], scale: [0.85, 1, 0.85] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          />
        )}
        <motion.div
          className="relative size-[200px] md:size-[220px]"
          animate={reduce ? undefined : { rotate: 360 }}
          transition={{ duration: 140, repeat: Infinity, ease: "linear" }}
        >
          <div
            className="size-full rounded-full p-[10px] shadow-[inset_0_0_20px_rgba(0,0,0,0.5)]"
            style={{ background: gradient }}
          >
            <div className="flex size-full items-center justify-center rounded-full bg-neutral-950 ring-1 ring-white/5">
              <div className="text-center">
                <span className="text-[10px] font-semibold uppercase tracking-wider text-gray-500">Blend</span>
                <p className="font-heading text-2xl font-bold text-neutral-50">{Math.round(average)}</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="w-full max-w-md flex-1 space-y-3">
        <h3 className="ds-h3 text-left">Trust breakdown</h3>
        {segments.map((s) => (
          <div key={s.key} className="space-y-1">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">{s.label}</span>
              <span className="font-mono font-medium text-foreground">{s.value}</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-muted">
              <motion.div
                className="h-full rounded-full"
                style={{ backgroundColor: COLORS[s.key] }}
                initial={reduce ? false : { width: 0 }}
                whileInView={reduce ? undefined : { width: `${s.value}%` }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, ease: "easeOut" }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
