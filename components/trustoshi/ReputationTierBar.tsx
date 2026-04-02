"use client";

import { motion } from "framer-motion";
import { tierForScore, tierProgress } from "@/lib/gamification";
import { cn } from "@/lib/utils";

export function ReputationTierBar({ score }: { score: number }) {
  const { current, next, idx } = tierForScore(score);
  const pct = tierProgress(score);

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-xs">
        <span className={cn("font-semibold", current.color)}>{current.name} tier</span>
        {idx < 3 && next.min > current.min && (
          <span className="text-muted-foreground">
            Next: {next.name} ({next.min.toLocaleString()} rep)
          </span>
        )}
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-muted">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-bitcoin via-[#ffd700] to-bitcoin"
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ type: "spring", stiffness: 80, damping: 20 }}
        />
      </div>
      <p className="text-xs text-muted-foreground">
        {idx >= 3 ? "Max tier — keep inscribing proof." : `${pct}% to next tier`}
      </p>
    </div>
  );
}
