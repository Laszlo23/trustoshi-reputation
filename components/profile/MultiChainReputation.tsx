"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { motion, useReducedMotion } from "framer-motion";
import type { ChainLane } from "@/lib/profile/types";
import { cn } from "@/lib/utils";

const ACCENT: Record<ChainLane["accent"], string> = {
  bitcoin: "from-bitcoin/80 to-bitcoin/20",
  base: "from-base to-base-soft/40",
  stacks: "from-violet-600/80 to-violet-500/20",
  neutral: "from-neutral-500/70 to-neutral-600/20",
};

export function MultiChainReputation({ chains, useSample }: { chains: ChainLane[]; useSample: boolean }) {
  const reduce = useReducedMotion();

  return (
    <Card>
      <CardHeader className="pb-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <CardTitle className="text-base">Multi-chain reputation</CardTitle>
          {useSample && <Badge variant="outline">Includes sample chains</Badge>}
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm text-muted-foreground">
          {useSample
            ? "Trustoshi lanes plus illustrative L1/L2 scores for prototyping."
            : "Product-native lanes (Bitcoin, Base, Stacks). More chains when indexers ship."}
        </p>
        <div className="space-y-3">
          {chains.map((c, i) => (
            <div key={c.id} className="space-y-1">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">{c.label}</span>
                <span className="font-mono font-semibold text-foreground">{c.score}</span>
              </div>
              <div className="h-2.5 overflow-hidden rounded-full bg-muted">
                <motion.div
                  className={cn("h-full rounded-full bg-gradient-to-r", ACCENT[c.accent])}
                  initial={reduce ? false : { width: 0 }}
                  whileInView={reduce ? undefined : { width: `${c.score}%` }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06, duration: 0.55, ease: "easeOut" }}
                />
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
