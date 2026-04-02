"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { motion, useReducedMotion } from "framer-motion";
import type { ProfileViewModel } from "@/lib/profile/types";
import { cn } from "@/lib/utils";

export function BaseReputationPanel({
  base,
  useSample,
}: {
  base: ProfileViewModel["base"];
  useSample: boolean;
}) {
  const reduce = useReducedMotion();
  const maxM = Math.max(1, ...base.monthlyActivity.map((m) => m.count));

  return (
    <Card className="border-base/30">
      <CardHeader className="pb-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <CardTitle className="text-base text-base-soft">Base reputation</CardTitle>
          {useSample && base.sampleDecoration && (
            <Badge variant="outline" className="border-amber-500/40 text-amber-200/90">
              Demo metrics
            </Badge>
          )}
        </div>
      </CardHeader>
      <CardContent className="space-y-4 text-sm text-muted-foreground">
        <p>
          In-app prediction stakes and quest rhythm on Base — not a full chain indexer yet.
        </p>
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-lg border border-border/60 bg-neutral-950/50 p-3">
            <p className="text-xs uppercase tracking-wide text-gray-500">Total pooled (wei → ETH)</p>
            <p className="mt-1 font-mono text-lg text-foreground">
              {Number.parseFloat(base.totalStakeEth).toFixed(4)} ETH
            </p>
          </div>
          <div className="rounded-lg border border-border/60 bg-neutral-950/50 p-3">
            <p className="text-xs uppercase tracking-wide text-gray-500">Predictions · Tasks</p>
            <p className="mt-1 font-mono text-lg text-foreground">
              {base.predictionCount} · {base.taskCompletionCount}
            </p>
          </div>
        </div>

        {useSample && base.sampleDecoration && (
          <div className="space-y-2 rounded-xl border border-base/25 bg-base-muted/30 p-4">
            <p className="text-xs font-semibold text-base-soft">Sample overlay (development)</p>
            <p>Base activity score: {base.sampleDecoration.activityScore}</p>
            <ul className="grid gap-1 text-xs sm:grid-cols-2">
              <li>Transactions: {base.sampleDecoration.transactions}</li>
              <li>Protocols used: {base.sampleDecoration.protocolsUsed}</li>
              <li>Gas efficiency: {base.sampleDecoration.gasTier}</li>
              <li>DeFi participation: {base.sampleDecoration.defiLevel}</li>
              <li>NFT interactions: {base.sampleDecoration.nftLevel}</li>
            </ul>
            <div className="flex flex-wrap gap-2 pt-2">
              {base.sampleDecoration.badges.map((b) => (
                <Badge key={b} variant="secondary" className="text-[10px]">
                  {b}
                </Badge>
              ))}
            </div>
          </div>
        )}

        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-gray-500">
            Quest completions by month
          </p>
          {base.monthlyActivity.length === 0 ? (
            <p className="text-xs">No completion history in window.</p>
          ) : (
            <div className="flex h-28 items-end gap-2">
              {base.monthlyActivity.map((m) => {
                const pct = (m.count / maxM) * 100;
                return (
                  <div key={m.month} className="flex h-full min-h-0 flex-1 flex-col items-center justify-end gap-1">
                    <motion.div
                      className={cn("w-full max-w-[48px] rounded-t-md bg-gradient-to-t from-base to-base-soft/80")}
                      initial={reduce ? false : { height: "0%" }}
                      whileInView={reduce ? undefined : { height: `${pct}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, ease: "easeOut" }}
                      style={{ maxHeight: "100%" }}
                    />
                    <span className="shrink-0 text-[9px] text-gray-500">{m.month.slice(5)}</span>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
