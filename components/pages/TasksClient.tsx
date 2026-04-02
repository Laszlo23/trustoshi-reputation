"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useWalletAddress } from "@/components/trustoshi/WalletConnect";
import { OrdinalBurst } from "@/components/trustoshi/OrdinalBurst";
import { BitcoinGlyph, BaseGlyph } from "@/components/trustoshi/CryptoGlyphs";
import { toast } from "sonner";
import {
  Lock,
  Sparkles,
  BookOpen,
  LineChart,
  Hammer,
  GraduationCap,
  Clock,
  type LucideIcon,
} from "lucide-react";
import { SurpriseDropBanner } from "@/components/landing/EngagementSections";
import { bumpStreak } from "@/lib/streak";
import { cn } from "@/lib/utils";

type Task = {
  id: string;
  title: string;
  description: string;
  type: string;
  rewardRep: number;
  ordinalEligible: boolean;
  questSlug: string;
  questOrder: number;
};

const TASK_ICONS: Record<string, LucideIcon> = {
  research: BookOpen,
  prediction: LineChart,
  contribution: Hammer,
  educational: GraduationCap,
};

function difficultyFromRep(rep: number): "easy" | "medium" | "hard" {
  if (rep >= 40) return "hard";
  if (rep >= 20) return "medium";
  return "easy";
}

function difficultyBadgeVariant(
  d: "easy" | "medium" | "hard"
): "difficultyEasy" | "difficultyMedium" | "difficultyHard" {
  if (d === "hard") return "difficultyHard";
  if (d === "medium") return "difficultyMedium";
  return "difficultyEasy";
}

function difficultyLabel(d: "easy" | "medium" | "hard") {
  if (d === "hard") return "Hard";
  if (d === "medium") return "Medium";
  return "Easy";
}

export function TasksClient() {
  const [address] = useWalletAddress();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [completed, setCompleted] = useState<Set<string>>(new Set());
  const [burst, setBurst] = useState<{ open: boolean; title: string }>({ open: false, title: "" });

  useEffect(() => {
    fetch("/api/tasks")
      .then((r) => r.json())
      .then((d) => setTasks(d.tasks ?? []));
  }, []);

  useEffect(() => {
    if (!address) {
      setCompleted(new Set());
      return;
    }
    fetch(`/api/me/tasks?address=${encodeURIComponent(address)}`)
      .then((r) => r.json())
      .then((d) => setCompleted(new Set(d.completedTaskIds ?? [])));
  }, [address, tasks]);

  const bySlug = useMemo(() => {
    const m = new Map<string, Task[]>();
    tasks.forEach((t) => {
      const arr = m.get(t.questSlug) ?? [];
      arr.push(t);
      m.set(t.questSlug, arr);
    });
    m.forEach((arr, k) => {
      arr.sort((a, b) => a.questOrder - b.questOrder);
      m.set(k, arr);
    });
    return m;
  }, [tasks]);

  function isUnlocked(task: Task): boolean {
    const chain = bySlug.get(task.questSlug) ?? [];
    const prior = chain.filter((x) => x.questOrder < task.questOrder);
    return prior.every((x) => completed.has(x.id));
  }

  async function complete(taskId: string) {
    if (!address) {
      toast.error("Connect a wallet first");
      return;
    }
    const t = tasks.find((x) => x.id === taskId);
    if (t && !isUnlocked(t)) {
      toast.error("Complete prior quests in this chain first");
      return;
    }
    const res = await fetch(`/api/tasks/${taskId}/complete`, {
      method: "POST",
      headers: { "x-wallet-address": address },
    });
    const data = await res.json();
    if (!res.ok) {
      toast.error(data.error ?? "Failed");
      return;
    }
    bumpStreak();
    if (data.alreadyCompleted) {
      toast.message("Already completed");
      return;
    }
    setCompleted((prev) => new Set(prev).add(taskId));
    toast.success(`+${t?.rewardRep ?? 0} reputation · Base vault notified (demo)`);
    if (t?.ordinalEligible) {
      setBurst({ open: true, title: t.title });
    }
  }

  return (
    <div className="space-y-8">
      <SurpriseDropBanner />
      <OrdinalBurst open={burst.open} title={burst.title} onClose={() => setBurst({ open: false, title: "" })} />
      <div>
        <h1 className="ds-h1">Quests</h1>
        <p className="ds-body-sm mt-2 max-w-2xl">
          Chained missions unlock in order.{" "}
          <span className="inline-flex items-center gap-1">
            <BitcoinGlyph className="size-3.5" />
            Ordinal-eligible
          </span>{" "}
          quests trigger a mint-ready celebration — proof still finalizes on Bitcoin. Rewards route on{" "}
          <span className="inline-flex items-center gap-1 text-base-soft">
            <BaseGlyph className="size-3.5" />
            Base
          </span>
          .
        </p>
      </div>
      <div className="space-y-10">
        {Array.from(bySlug.entries()).map(([slug, chain]) => (
          <div key={slug}>
            <h2 className="ds-h2 mb-4 flex items-center gap-2 capitalize text-bitcoin">
              <Sparkles className="size-5 shrink-0" aria-hidden />
              {slug} path
            </h2>
            <div className="grid gap-4 md:grid-cols-2">
              {chain.map((t, idx) => {
                const unlocked = isUnlocked(t);
                const done = completed.has(t.id);
                const difficulty = difficultyFromRep(t.rewardRep);
                const TypeIcon = TASK_ICONS[t.type] ?? Sparkles;
                const stepsUpToHere = chain.filter((x) => x.questOrder <= t.questOrder);
                const doneUpToHere = stepsUpToHere.filter((x) => completed.has(x.id)).length;
                const stepProgress =
                  stepsUpToHere.length > 0 ? Math.round((doneUpToHere / stepsUpToHere.length) * 100) : 0;
                return (
                  <motion.div
                    key={t.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.05 }}
                  >
                    <Card
                      className={cn(
                        "h-full overflow-hidden",
                        done && "border-emerald-500/35",
                        t.ordinalEligible && "ring-1 ring-bitcoin/30",
                        !unlocked && !done && "opacity-75"
                      )}
                    >
                      <CardHeader className="space-y-3">
                        <div className="flex flex-wrap items-start gap-3">
                          <div
                            className={cn(
                              "flex size-11 shrink-0 items-center justify-center rounded-xl border border-border bg-muted/50 text-bitcoin",
                              done && "border-emerald-500/40 text-emerald-400"
                            )}
                          >
                            <TypeIcon className="size-5" aria-hidden />
                          </div>
                          <div className="min-w-0 flex-1 space-y-2">
                            <div className="flex flex-wrap items-center gap-2">
                              <CardTitle className="ds-h3 text-left">
                                Step {t.questOrder}: {t.title}
                              </CardTitle>
                              <Badge variant="outline" className="capitalize">
                                {t.type}
                              </Badge>
                              <Badge variant={difficultyBadgeVariant(difficulty)}>
                                {difficultyLabel(difficulty)}
                              </Badge>
                            </div>
                            <div className="h-1.5 overflow-hidden rounded-full bg-muted">
                              <div
                                className="h-full rounded-full bg-gradient-to-r from-bitcoin/80 to-bitcoin transition-all duration-500"
                                style={{ width: `${done ? 100 : stepProgress}%` }}
                              />
                            </div>
                            <p className="ds-body-sm">
                              Steps 1–{t.questOrder} in this path: {doneUpToHere}/{stepsUpToHere.length} complete (
                              {stepProgress}%)
                            </p>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <p className="ds-body text-sm leading-relaxed">{t.description}</p>
                        {t.ordinalEligible && (
                          <p className="flex items-center gap-2 text-xs text-amber-200/90">
                            <Clock className="size-3.5 shrink-0" />
                            Limited Ordinal window — aligns with surprise drops & refresh cadence.
                          </p>
                        )}
                        {!unlocked && !done && (
                          <p className="flex items-center gap-2 text-xs text-muted-foreground">
                            <Lock className="size-3.5 shrink-0" />
                            Locked until prior quests complete
                          </p>
                        )}
                        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border/60 pt-4">
                          <div className="flex flex-wrap items-center gap-2 text-sm">
                            <span className="inline-flex items-center gap-1.5 font-medium text-bitcoin">
                              <BaseGlyph className="size-3.5" />+{t.rewardRep} rep
                            </span>
                            {t.ordinalEligible && (
                              <Badge className="gap-1 border-amber-500/40 bg-amber-500/10 text-amber-400 hover:bg-amber-500/15">
                                <BitcoinGlyph className="size-3" />
                                Ordinal track
                              </Badge>
                            )}
                          </div>
                          <Button
                            size="sm"
                            variant={done ? "outlineStrong" : "primary"}
                            onClick={() => complete(t.id)}
                            disabled={!address || done || !unlocked}
                          >
                            {done ? "Cleared" : unlocked ? "Complete quest" : "Locked"}
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
      {!address && (
        <p className="ds-body-sm flex items-center gap-2">
          <BitcoinGlyph />
          Connect a Bitcoin wallet to complete quests.
        </p>
      )}
    </div>
  );
}
