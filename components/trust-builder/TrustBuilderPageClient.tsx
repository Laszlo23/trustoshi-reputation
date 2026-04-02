"use client";

import Link from "next/link";
import { Flame, Zap, Sparkles, ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TRUST_BUILDER_DAILY_TASKS, trustBuilderDoneCount } from "@/lib/trust-builder/daily-tasks";
import { SPONSORED_TRUST_TASKS } from "@/lib/trust-builder/sponsored-tasks";
import { TrustBuilderTaskList } from "@/components/trust-builder/TrustBuilderTaskList";
import { TrustBuilderStreakCard } from "@/components/trust-builder/TrustBuilderStreakCard";
import { TrustBuilderSponsoredBlock } from "@/components/trust-builder/TrustBuilderSponsoredBlock";
import { cn } from "@/lib/utils";

export function TrustBuilderPageClient() {
  const tasks = TRUST_BUILDER_DAILY_TASKS;
  const done = trustBuilderDoneCount(tasks);

  return (
    <div className="space-y-12">
      <div className="flex flex-col gap-4 border-b border-neutral-800 pb-8">
        <div className="flex items-center gap-2">
          <span className="flex size-10 items-center justify-center rounded-xl border border-orange-500/30 bg-orange-500/10">
            <Flame className="size-5 text-orange-400" aria-hidden />
          </span>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-orange-400/90">Daily loop</p>
            <h1 className="font-heading text-2xl font-bold tracking-tight text-neutral-50 md:text-3xl">Trust Builder</h1>
          </div>
        </div>
        <p className="max-w-2xl text-sm text-gray-400 md:text-base">
          Small actions every day — verify, review, stake, hunt bad signal — with streaks and multipliers so reputation
          compounds. Complete tasks for rep; sponsored missions add partner-funded bonuses.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link href="/tasks" className={cn(buttonVariants({ variant: "primary" }), "gap-2")}>
            Protocol tasks
            <ArrowRight className="size-4" aria-hidden />
          </Link>
          <Link href="/dashboard" className={buttonVariants({ variant: "outlineStrong" })}>
            Dashboard
          </Link>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1fr_360px] lg:items-start">
        <div className="space-y-6">
          <div>
            <h2 className="font-heading text-lg font-semibold text-neutral-100">Why show up daily</h2>
            <ul className="mt-4 space-y-2 text-sm text-gray-400">
              <li className="flex gap-2">
                <Zap className="mt-0.5 size-4 shrink-0 text-bitcoin" aria-hidden />
                Streaks amplify rep — miss a day and the multiplier resets toward baseline.
              </li>
              <li className="flex gap-2">
                <Sparkles className="mt-0.5 size-4 shrink-0 text-violet-300" aria-hidden />
                Tasks tie into predictions, research, and on-chain proof you actually did the work.
              </li>
            </ul>
          </div>

          <TrustBuilderSponsoredBlock tasks={SPONSORED_TRUST_TASKS} />
        </div>

        <Card className="border-orange-500/20 bg-gradient-to-b from-neutral-950 to-neutral-950/80 shadow-[0_24px_80px_-40px_rgba(247,147,26,0.25)]">
          <CardHeader className="border-b border-neutral-800/80 pb-4">
            <div className="flex items-center justify-between gap-3">
              <CardTitle className="text-base font-semibold text-neutral-100">Today&apos;s Trust Builder</CardTitle>
              <Badge variant="outline" className="border-emerald-500/35 text-emerald-300/90">
                {done}/{tasks.length} done
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-4 pt-4">
            <TrustBuilderTaskList tasks={tasks} showHints />
            <TrustBuilderStreakCard />
            <p className="text-[11px] text-gray-500">
              Demo checklist — persistence and anti-abuse checks ship with account-linked completions.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
