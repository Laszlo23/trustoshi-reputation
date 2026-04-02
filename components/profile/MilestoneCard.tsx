"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { motion, useReducedMotion } from "framer-motion";
import { Sparkles } from "lucide-react";

export function MilestoneCard({
  displayScore,
  milestone,
}: {
  displayScore: number;
  milestone: { nextTarget: number; label: string; perks: string[] };
}) {
  const reduce = useReducedMotion();
  const gap = Math.max(0, milestone.nextTarget - displayScore);

  return (
    <Card className="overflow-hidden border-bitcoin/25 bg-gradient-to-br from-bitcoin/10 via-transparent to-base-muted/20">
      <CardHeader className="pb-2">
        <CardTitle className="flex items-center gap-2 text-base text-bitcoin">
          <Sparkles className="size-4" aria-hidden />
          Next milestone
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3 text-sm">
        <p className="text-muted-foreground">
          Push trust score toward{" "}
          <span className="font-mono font-semibold text-foreground">{milestone.nextTarget}</span>
          {gap > 0 && (
            <>
              {" "}
              — <span className="text-bitcoin">{gap}</span> to go
            </>
          )}
        </p>
        <p className="text-xs font-medium text-gray-500">Complete to unlock</p>
        <ul className="space-y-2">
          {milestone.perks.map((p, i) => (
            <motion.li
              key={p}
              initial={reduce ? false : { x: -6, opacity: 0 }}
              whileInView={reduce ? undefined : { x: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="flex items-center gap-2 rounded-md border border-border/50 bg-neutral-950/50 px-3 py-2 text-sm"
            >
              <span className="text-bitcoin">◇</span>
              {p}
            </motion.li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
