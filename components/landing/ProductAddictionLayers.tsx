"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Flame,
  Target,
  MessagesSquare,
  Zap,
  Trophy,
  Users,
  Share2,
  ArrowRight,
  Sparkles,
  Swords,
  CalendarDays,
  Network,
  Bitcoin,
} from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Section,
  SectionShell,
  SectionTitle,
  SectionDescription,
  SectionEyebrow,
  CardGrid,
} from "@/components/ui/Section";
import { cn } from "@/lib/utils";

const THREE_LOOPS = [
  {
    title: "Daily Trust Builder",
    body: "Small on-chain actions every day — streaks, multipliers, and rep that compounds like a skill tree.",
    icon: Flame,
    accent: "text-orange-400",
    border: "border-orange-500/25",
    glow: "from-orange-500/10",
  },
  {
    title: "Predictions & stakes",
    body: "Back calls with Base stakes. Arenas, accuracy, and resolved outcomes that actually move your rank.",
    icon: Target,
    accent: "text-[#93b4ff]",
    border: "border-[#0052ff]/30",
    glow: "from-[#0052ff]/12",
  },
  {
    title: "Signal Board",
    body: "A live feed of predictions, research, and mission reports — back, comment, and boost trust.",
    icon: MessagesSquare,
    accent: "text-violet-300",
    border: "border-violet-500/25",
    glow: "from-violet-500/10",
  },
] as const;

const TIERS = [
  { range: "0 – 500", name: "Explorer", perks: "Learn the ropes, unlock basics" },
  { range: "500 – 1,500", name: "Builder", perks: "Higher task caps, early quests" },
  { range: "1,500 – 4,000", name: "Signal Hunter", perks: "Bigger prediction limits" },
  { range: "4,000 – 8,000", name: "Oracle", perks: "Mission creation, boosted Base rewards" },
  { range: "8,000+", name: "Trust Legend", perks: "Guild leadership, rare Ordinal eligibility" },
] as const;

const ORDINAL_ACHIEVEMENTS = [
  { title: "Truth Seeker", body: "Prediction accuracy above 80% over 20+ calls" },
  { title: "Protocol Detective", body: "Flagged a harmful pattern the community verified" },
  { title: "Base Pioneer", body: "100+ Base-linked missions or stakes" },
] as const;

const SIGNAL_POSTS = [
  {
    user: "LightningDev",
    tier: "Oracle",
    body: "Aerodrome TVL crosses $1B before July — LPs rotating from legacy pools.",
    confidence: "82%",
    stake: "0.4 ETH",
  },
  {
    user: "TaprootTina",
    tier: "Trust Legend",
    body: "ETF flow week: net positive — watch for basis trade unwind on Monday.",
    confidence: "71%",
    stake: "120 USDC",
  },
  {
    user: "BaseBuilder_42",
    tier: "Builder",
    body: "New lending market on Base: audit notes + risk flags in thread.",
    confidence: "—",
    stake: "Stake pending",
  },
] as const;

const GUILDS = [
  "Base Builders",
  "AI Researchers",
  "DeFi Analysts",
  "Macro Hunters",
  "Ordinal Archivists",
] as const;

export function ThreeAddictiveLoopsSection() {
  return (
    <Section className="border-t border-neutral-800 bg-neutral-950/35 py-20 md:py-24">
      <SectionShell>
        <SectionEyebrow className="text-bitcoin">Product layer</SectionEyebrow>
        <SectionTitle as="h2" className="mt-2">
          Three loops that bring you back daily
        </SectionTitle>
        <SectionDescription className="mt-3 max-w-2xl">
          Bitcoin anchors truth. Base delivers speed. The addictive part is{" "}
          <strong className="font-medium text-neutral-200">habit + competition + social proof</strong> — the same
          chemistry that built Duolingo, Polymarket, and great dev communities.
        </SectionDescription>
        <CardGrid className="mt-12 md:grid-cols-3">
          {THREE_LOOPS.map((loop, i) => {
            const Icon = loop.icon;
            return (
              <motion.div
                key={loop.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-32px" }}
                transition={{ delay: i * 0.07 }}
              >
                <Card
                  className={cn(
                    "relative h-full overflow-hidden border-neutral-800/90 bg-neutral-950/60",
                    loop.border
                  )}
                >
                  <div
                    className={cn(
                      "pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b to-transparent opacity-90",
                      loop.glow
                    )}
                    aria-hidden
                  />
                  <CardHeader className="relative space-y-4">
                    <div
                      className={cn(
                        "flex size-12 items-center justify-center rounded-2xl border bg-neutral-900/80",
                        loop.border
                      )}
                    >
                      <Icon className={cn("size-6", loop.accent)} strokeWidth={1.75} aria-hidden />
                    </div>
                    <CardTitle className="text-lg text-neutral-100">{loop.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="relative text-sm leading-relaxed text-gray-400">{loop.body}</CardContent>
                </Card>
              </motion.div>
            );
          })}
        </CardGrid>
      </SectionShell>
    </Section>
  );
}

export function TrustBuilderSection() {
  return (
    <Section className="border-t border-neutral-800 py-20 md:py-24">
      <SectionShell>
        <div className="grid gap-10 lg:grid-cols-[1fr_min(100%,380px)] lg:items-center">
          <div>
            <SectionEyebrow className="text-orange-400/90">Loop 1</SectionEyebrow>
            <SectionTitle as="h2" className="mt-2">
              Trust Builder
            </SectionTitle>
            <SectionDescription className="mt-3">
              Duolingo-style streaks meet on-chain reputation — daily challenges, multipliers, and sponsored partner
              tasks. Complete everything on the dedicated page.
            </SectionDescription>
            <ul className="mt-6 space-y-2 text-sm text-gray-400">
              <li className="flex gap-2">
                <Zap className="mt-0.5 size-4 shrink-0 text-bitcoin" aria-hidden />
                Verify predictions, review research, stake, hunt fake signal — rep adds up.
              </li>
              <li className="flex gap-2">
                <Sparkles className="mt-0.5 size-4 shrink-0 text-violet-300" aria-hidden />
                Sponsored missions (Base, Ordinals partners) stack bonus rep when you follow the brief.
              </li>
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/trust-builder" className={cn(buttonVariants({ variant: "primary" }), "gap-2")}>
                Open Trust Builder
                <ArrowRight className="size-4" aria-hidden />
              </Link>
              <Link href="/tasks" className={buttonVariants({ variant: "outlineStrong" })}>
                Protocol tasks
              </Link>
            </div>
          </div>

          <Card className="border-orange-500/20 bg-gradient-to-b from-neutral-950 to-neutral-950/80 shadow-[0_24px_80px_-40px_rgba(247,147,26,0.2)]">
            <CardHeader>
              <CardTitle className="text-base text-neutral-100">Today on Trust Builder</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm text-gray-400">
              <p>Streaks, multipliers, AI hints per task, and partner-funded sponsored rows — all in one place.</p>
              <Link
                href="/trust-builder"
                className={cn(buttonVariants({ variant: "outlineStrong" }), "inline-flex w-full justify-center")}
              >
                Go to Trust Builder
              </Link>
            </CardContent>
          </Card>
        </div>
      </SectionShell>
    </Section>
  );
}

export function ReputationTiersAndOrdinalsSection() {
  return (
    <Section className="border-t border-neutral-800 bg-[radial-gradient(ellipse_70%_50%_at_50%_-20%,rgba(247,147,26,0.06),transparent)] py-20 md:py-24">
      <SectionShell>
        <SectionEyebrow className="text-gray-500">Progression</SectionEyebrow>
        <SectionTitle as="h2" className="mt-2">
          Reputation tiers &amp; Bitcoin Ordinals
        </SectionTitle>
        <SectionDescription className="mt-3 max-w-2xl">
          Raw rep maps to named tiers — so progression is visible and brag-worthy. Top achievements can mint as{" "}
          <strong className="font-medium text-orange-400">rare Ordinals</strong>: collectible proof you were early and
          right.
        </SectionDescription>

        <div className="mt-12 grid gap-10 lg:grid-cols-2">
          <Card className="border-neutral-800 bg-neutral-950/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <Trophy className="size-5 text-bitcoin" aria-hidden />
                Reputation levels
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-0">
              {TIERS.map((tier, i) => (
                <div
                  key={tier.name}
                  className={cn(
                    "flex flex-col gap-1 border-neutral-800/80 py-3 sm:flex-row sm:items-center sm:justify-between",
                    i > 0 && "border-t"
                  )}
                >
                  <div>
                    <p className="font-medium text-neutral-100">{tier.name}</p>
                    <p className="font-mono text-xs text-gray-500">{tier.range} rep</p>
                  </div>
                  <p className="max-w-xs text-sm text-gray-400">{tier.perks}</p>
                </div>
              ))}
            </CardContent>
          </Card>

          <div className="space-y-6">
            <Card className="border-orange-500/20 bg-neutral-950/60">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base">
                  <Bitcoin className="size-5 text-bitcoin" aria-hidden />
                  Reputation NFTs (Ordinals)
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {ORDINAL_ACHIEVEMENTS.map((a) => (
                  <div
                    key={a.title}
                    className="rounded-lg border border-neutral-800 bg-neutral-900/40 px-3 py-2.5"
                  >
                    <p className="font-medium text-neutral-200">{a.title}</p>
                    <p className="mt-1 text-sm text-gray-500">{a.body}</p>
                  </div>
                ))}
              </CardContent>
            </Card>

            <TrustCardViralMock />
          </div>
        </div>
      </SectionShell>
    </Section>
  );
}

function TrustCardViralMock() {
  return (
    <Card className="overflow-hidden border-neutral-700 bg-gradient-to-br from-neutral-900 via-neutral-950 to-[#0a0a10]">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="flex items-center gap-2 text-sm font-medium text-neutral-300">
          <Share2 className="size-4 text-bitcoin" aria-hidden />
          Shareable Trust Card
        </CardTitle>
        <Badge variant="outline" className="text-[10px] text-gray-400">
          Viral loop
        </Badge>
      </CardHeader>
      <CardContent>
        <div className="rounded-xl border border-bitcoin/25 bg-[#121218] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gray-500">Trustoshi</p>
          <p className="mt-3 font-heading text-2xl font-bold tabular-nums text-bitcoin">7,210</p>
          <p className="text-xs text-gray-500">Reputation · Top 1% this week</p>
          <div className="mt-4 flex flex-wrap gap-2 border-t border-neutral-800 pt-4 text-[11px] text-gray-400">
            <span>Predictions 81% accuracy</span>
            <span className="text-neutral-600">·</span>
            <span>Bitcoin · Base · Stacks</span>
          </div>
        </div>
        <p className="mt-3 text-xs text-gray-500">
          One tap to share on X or Farcaster — free marketing from your best users.
        </p>
      </CardContent>
    </Card>
  );
}

export function MissionsArenaSocialSection() {
  return (
    <Section className="border-t border-neutral-800 py-20 md:py-24">
      <SectionShell>
        <SectionEyebrow className="text-[#93b4ff]">Loops 2 &amp; 3</SectionEyebrow>
        <SectionTitle as="h2" className="mt-2">
          Missions, arenas, and Signal Board
        </SectionTitle>
        <SectionDescription className="mt-3 max-w-2xl">
          DAOs fund missions on Base. Predictors battle in arenas. The Signal Board is where insights go to compete for
          attention — <strong className="font-medium text-neutral-200">back, comment, boost trust</strong>.
        </SectionDescription>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          <Card className="border-[#0052ff]/25 bg-neutral-950/50">
            <CardHeader>
              <CardTitle className="text-base">Reputation mission</CardTitle>
              <p className="text-sm text-gray-500">Funded on Base · example brief</p>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Badge variant="outline" className="mb-2 border-base/40 text-base-soft">
                  Base DeFi mission
                </Badge>
                <ul className="list-inside list-disc space-y-1 text-sm text-gray-300">
                  <li>Analyze 3 new Base protocols</li>
                  <li>Write a short risk review</li>
                  <li>Predict 30d TVL trajectory</li>
                </ul>
              </div>
              <div className="rounded-lg border border-emerald-500/20 bg-emerald-500/5 px-3 py-2 text-sm">
                <span className="font-medium text-emerald-200/90">Reward:</span>{" "}
                <span className="text-neutral-200">500 USDC</span>
                <span className="text-gray-500"> + </span>
                <span className="text-bitcoin">+120 rep</span>
              </div>
            </CardContent>
          </Card>

          <Card className="border-neutral-800 bg-neutral-950/50">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="flex items-center gap-2 text-base">
                <Swords className="size-5 text-violet-300" aria-hidden />
                Prediction arena
              </CardTitle>
              <Badge variant="live" className="text-[10px]">
                Live preview
              </Badge>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-center text-sm font-medium text-neutral-200">
                {"ETH > $6k in 2026?"}
              </p>
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/5 p-3 text-center">
                  <p className="text-[10px] font-semibold uppercase tracking-wide text-emerald-300/90">Yes</p>
                  <p className="mt-1 font-mono text-lg text-neutral-100">$34k</p>
                  <p className="text-[10px] text-gray-500">staked</p>
                </div>
                <div className="rounded-lg border border-rose-500/25 bg-rose-500/5 p-3 text-center">
                  <p className="text-[10px] font-semibold uppercase tracking-wide text-rose-300/80">No</p>
                  <p className="mt-1 font-mono text-lg text-neutral-100">$18k</p>
                  <p className="text-[10px] text-gray-500">staked</p>
                </div>
              </div>
              <p className="text-center text-xs text-gray-500">Correct side earns rep when the market resolves.</p>
              <Link
                href="/predictions"
                className={cn(buttonVariants({ variant: "outlineStrong" }), "w-full justify-center")}
              >
                View predictions
              </Link>
            </CardContent>
          </Card>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          <Card className="border-violet-500/20 bg-neutral-950/50 lg:col-span-2">
            <CardHeader className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <CardTitle className="flex items-center gap-2 text-base">
                  <MessagesSquare className="size-5 text-violet-300" aria-hidden />
                  Signal Board
                </CardTitle>
                <p className="mt-1 text-sm text-gray-500">Predictions · insights · mission reports</p>
              </div>
              <Badge variant="outline" className="w-fit border-violet-500/30 text-violet-200/80">
                Social layer
              </Badge>
            </CardHeader>
            <CardContent className="space-y-3">
              {SIGNAL_POSTS.map((post) => (
                <div
                  key={post.user}
                  className="rounded-lg border border-neutral-800 bg-neutral-900/40 px-4 py-3"
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-medium text-neutral-100">@{post.user}</span>
                    <Badge variant="outline" className="text-[10px] text-gray-400">
                      {post.tier}
                    </Badge>
                  </div>
                  <p className="mt-2 text-sm text-gray-300">{post.body}</p>
                  <div className="mt-2 flex flex-wrap gap-3 text-xs text-gray-500">
                    <span>Confidence: {post.confidence}</span>
                    <span>Stake: {post.stake}</span>
                  </div>
                </div>
              ))}
              <p className="text-xs text-gray-500">
                Ship next: back predictions, threaded comments, and trust-weighted ranking so high-signal authors
                surface first.
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="mt-10 grid gap-8 md:grid-cols-2">
          <Card className="border-neutral-800 bg-neutral-950/40">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <Users className="size-5 text-gray-400" aria-hidden />
                Signal Room (trust-weighted)
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 font-mono text-xs leading-relaxed text-gray-400">
              <p>
                <span className="text-violet-300">@TaprootTina</span>{" "}
                <span className="text-[10px] text-gray-600">(Oracle)</span>
                <br />
                <span className="text-neutral-300">&quot;Base liquidity is moving to new pools.&quot;</span>
              </p>
              <p>
                <span className="text-bitcoin/90">@DevZero</span>{" "}
                <span className="text-[10px] text-gray-600">(Builder)</span>
                <br />
                <span className="text-neutral-300">&quot;Interesting — got a Dune link?&quot;</span>
              </p>
              <p className="text-[11px] text-gray-500">
                Higher trust = larger presence in-room. Spam sinks. Proof rises.
              </p>
            </CardContent>
          </Card>

          <Card className="border-neutral-800 bg-neutral-950/40">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <CalendarDays className="size-5 text-bitcoin" aria-hidden />
                Weekly signal tournament
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm text-gray-400">
              <p className="text-neutral-200">This week: predict BTC ETF net flows</p>
              <div className="rounded-lg border border-bitcoin/20 bg-bitcoin/5 px-3 py-2">
                <p className="font-medium text-bitcoin">Prize pool</p>
                <p className="text-neutral-200">$5,000 + 500 rep</p>
              </div>
              <p className="text-xs">Leaderboard slices reset weekly — fresh shots at the podium.</p>
            </CardContent>
          </Card>
        </div>

        <div className="mt-10">
          <Card className="border-neutral-800 bg-neutral-950/40">
            <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-2">
                <Network className="size-5 text-gray-400" aria-hidden />
                <CardTitle className="text-base">Trust graph</CardTitle>
              </div>
              <p className="text-sm text-gray-500">You → predictors → DAOs → missions</p>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap items-center justify-center gap-2 py-4 text-sm md:justify-start">
                <span className="rounded-lg border border-bitcoin/30 bg-bitcoin/10 px-3 py-2 font-medium text-bitcoin">
                  You
                </span>
                <ArrowRight className="size-4 text-gray-600" aria-hidden />
                <span className="rounded-lg border border-neutral-700 px-3 py-2 text-neutral-300">@MacroOracle</span>
                <ArrowRight className="size-4 text-gray-600" aria-hidden />
                <span className="rounded-lg border border-violet-500/25 px-3 py-2 text-violet-200/90">DAO mission</span>
                <ArrowRight className="size-4 text-gray-600" aria-hidden />
                <span className="rounded-lg border border-base/30 px-3 py-2 text-base-soft">Base payout</span>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="mt-10">
          <p className="text-center text-xs font-semibold uppercase tracking-wider text-gray-500">Trustoshi guilds</p>
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            {GUILDS.map((g) => (
              <Badge
                key={g}
                variant="outline"
                className="border-neutral-600 px-3 py-1.5 text-sm font-normal text-neutral-300"
              >
                {g}
              </Badge>
            ))}
          </div>
          <p className="mx-auto mt-4 max-w-lg text-center text-sm text-gray-500">
            Guilds compete on aggregate reputation — seasonal leaderboards and shared Ordinal badges.
          </p>
        </div>
      </SectionShell>
    </Section>
  );
}
