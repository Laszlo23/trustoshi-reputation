"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ProfileAchievement } from "@/lib/profile/types";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

const rarityStyles: Record<string, string> = {
  mythic:
    "border-fuchsia-500/55 shadow-[0_0_28px_-6px_rgba(217,70,239,0.45)] from-fuchsia-950/40 to-[#0d0e12]",
  legendary:
    "border-amber-400/50 shadow-[0_0_28px_-6px_rgba(251,191,36,0.4)] from-amber-950/50 to-[#0d0e12]",
  rare: "border-sky-500/45 shadow-[0_0_24px_-8px_rgba(56,189,248,0.35)] from-sky-950/35 to-[#0d0e12]",
  uncommon:
    "border-emerald-500/40 shadow-[0_0_20px_-8px_rgba(52,211,153,0.3)] from-emerald-950/30 to-[#0d0e12]",
  common:
    "border-[#ffd700]/35 shadow-[0_0_24px_-8px_rgba(247,147,26,0.35)] from-[#2a2110] to-[#0d0e12]",
};

export function AchievementGrid({ achievements }: { achievements: ProfileAchievement[] }) {
  const reduce = useReducedMotion();

  if (achievements.length === 0) {
    return (
      <p className="rounded-lg border border-dashed border-border py-8 text-center text-sm text-muted-foreground">
        No reputation badges yet — complete quests and predictions to unlock Ordinal achievements.
      </p>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
      {achievements.slice(0, 16).map((a, i) => {
        const r = (a.rarity || "common").toLowerCase();
        const shell = rarityStyles[r] ?? rarityStyles.common;
        return (
          <motion.div
            key={a.id}
            initial={reduce ? false : { opacity: 0, scale: 0.9 }}
            whileInView={reduce ? undefined : { opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.04, type: "spring", stiffness: 260, damping: 22 }}
            whileHover={reduce ? undefined : { scale: 1.04, y: -3 }}
            className={cn(
              "group relative flex flex-col overflow-hidden rounded-2xl border-2 bg-gradient-to-br",
              shell
            )}
            title={a.title}
          >
            <div className="relative aspect-square w-full overflow-hidden bg-black/40">
              {a.imageUrl ? (
                // eslint-disable-next-line @next/next/no-img-element -- remote ordinal art; avoids SVG remotePatterns edge cases
                <img
                  src={a.imageUrl}
                  alt=""
                  className="size-full object-cover transition-transform duration-300 group-hover:scale-105"
                  loading="lazy"
                />
              ) : (
                <div className="flex size-full items-center justify-center text-3xl font-bold text-bitcoin/90">
                  ₿
                </div>
              )}
              {!reduce && (
                <motion.span
                  className="pointer-events-none absolute inset-0 bg-bitcoin/0"
                  animate={{ opacity: [0, 0.12, 0] }}
                  transition={{ duration: 2.8, repeat: Infinity, delay: i * 0.15 }}
                />
              )}
            </div>
            <div className="space-y-1.5 p-2.5">
              <Badge
                variant="outline"
                className={cn(
                  "text-[9px] font-bold uppercase tracking-wide",
                  r === "mythic" && "border-fuchsia-500/50 text-fuchsia-200",
                  r === "legendary" && "border-amber-400/50 text-amber-200",
                  r === "rare" && "border-sky-500/50 text-sky-200",
                  r === "uncommon" && "border-emerald-500/50 text-emerald-200",
                  r === "common" && "border-bitcoin/40 text-bitcoin/90"
                )}
              >
                {r}
              </Badge>
              <p className="line-clamp-2 text-[11px] font-semibold leading-tight text-foreground">{a.title}</p>
              {(a.satPoint || a.inscriptionId) && (
                <p className="font-mono text-[9px] text-muted-foreground">
                  {a.satPoint ? `${a.satPoint}` : a.inscriptionId}
                </p>
              )}
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
