"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Section,
  SectionShell,
  SectionTitle,
  SectionDescription,
  SectionHeader,
  CardGrid,
} from "@/components/ui/Section";
import { HeroNetwork } from "@/components/trustoshi/HeroNetwork";
import { NarrativeCard } from "@/components/trustoshi/NarrativeCard";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useEffect, useState } from "react";
import {
  Trophy,
  Shield,
  Cpu,
  Network,
  TrendingUp,
  TrendingDown,
  Check,
  Coins,
  BadgeCheck,
  UserCircle2,
  ListChecks,
  LineChart,
  Award,
  Bitcoin,
} from "lucide-react";
import {
  BaseFlowPipeline,
  BaseWhySection,
  BotsVsTruthSection,
  SurpriseDropBanner,
  TopStakersStrip,
} from "@/components/landing/EngagementSections";
import { ParallaxVideoShowcase } from "@/components/landing/ParallaxVideoShowcase";
import { HeroWalletRail } from "@/components/trustoshi/HeroWalletRail";
import {
  ThreeAddictiveLoopsSection,
  TrustBuilderSection,
  ReputationTiersAndOrdinalsSection,
  MissionsArenaSocialSection,
} from "@/components/landing/ProductAddictionLayers";
import { SignalPotSection } from "@/components/landing/SignalPotSection";

type PreviewEntry = {
  username: string;
  reputationScore: number;
  ordinalsEarned: number;
  predictionAccuracy: number;
};

export function LandingView() {
  const [preview, setPreview] = useState<{
    builders: PreviewEntry[];
    predictors: PreviewEntry[];
    researchers: PreviewEntry[];
  } | null>(null);

  useEffect(() => {
    async function load() {
      const [b, p, r] = await Promise.all([
        fetch("/api/leaderboard?category=builders&limit=3").then((res) => res.json()),
        fetch("/api/leaderboard?category=predictors&limit=3").then((res) => res.json()),
        fetch("/api/leaderboard?category=researchers&limit=3").then((res) => res.json()),
      ]);
      setPreview({
        builders: (b.entries ?? []).map(mapEntry),
        predictors: (p.entries ?? []).map(mapEntry),
        researchers: (r.entries ?? []).map(mapEntry),
      });
    }
    load();
  }, []);

  return (
    <div className="trustoshi-page-depth min-h-screen">
      <div className="relative z-10">
        <main>
          <SurpriseDropBanner />
          <TopStakersStrip />
          <Section className="pb-24 pt-12 md:pt-20">
            <SectionShell>
              <div className="pointer-events-none absolute -right-24 top-1/2 hidden h-[min(440px,80vw)] w-[min(440px,80vw)] -translate-y-1/2 rounded-full bg-orange-500/12 blur-[110px] lg:block" />
              <div className="pointer-events-none absolute -left-32 top-0 h-72 w-72 rounded-full bg-[#0052ff]/10 blur-[95px]" />
              <div className="relative grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
                <div>
                  <motion.p
                    className="mb-4 text-xs font-semibold uppercase tracking-wide text-gray-500"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    Proof-of-Reputation
                  </motion.p>
                  <motion.h1
                    className="ds-display"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.05 }}
                  >
                    Trust is Broken.{" "}
                    <span className="text-gradient-btc">Let&apos;s Fix It.</span>
                  </motion.h1>
                  <motion.p
                    className="mt-4 max-w-xl text-lg font-medium text-neutral-200"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.12 }}
                  >
                    <span className="text-neutral-100">What&apos;s in it for you?</span> Portable reputation that
                    follows you—not a platform score that can vanish overnight. Anchor proof on Bitcoin, earn on Base,
                    and show the world what you&apos;re actually good at.
                  </motion.p>
                  <motion.p
                    className="mt-3 max-w-xl text-base text-gray-400"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.15 }}
                  >
                    Stop competing on likes. Start stacking signal you own.
                  </motion.p>
                  <motion.ul
                    className="mt-6 max-w-xl space-y-2.5 text-sm text-neutral-200"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.17 }}
                  >
                    {[
                      "Own your reputation",
                      "Earn rewards",
                      "Build verifiable credibility",
                    ].map((line) => (
                      <li key={line} className="flex items-start gap-2.5">
                        <Check
                          className="mt-0.5 size-4 shrink-0 text-bitcoin"
                          strokeWidth={2.5}
                          aria-hidden
                        />
                        <span>{line}</span>
                      </li>
                    ))}
                  </motion.ul>
                  <motion.div
                    className="mt-8 flex flex-wrap gap-3"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                  >
                    <Dialog>
                      <DialogTrigger
                        className={cn(buttonVariants({ size: "lg", variant: "primary" }))}
                      >
                        Join Early Access
                      </DialogTrigger>
                      <DialogContent className="border-neutral-800 bg-neutral-950">
                        <DialogHeader>
                          <DialogTitle className="text-lg font-semibold text-neutral-100">
                            Early access
                          </DialogTitle>
                          <DialogDescription className="text-gray-400">
                            Leave your email — we&apos;ll reach out when Trustoshi opens wider onboarding.
                          </DialogDescription>
                        </DialogHeader>
                        <div className="grid gap-3 py-2">
                          <Label htmlFor="email">Email</Label>
                          <Input id="email" type="email" placeholder="you@domain.com" />
                          <Button type="button" variant="outlineStrong" className="w-full">
                            Join waitlist (demo)
                          </Button>
                        </div>
                      </DialogContent>
                    </Dialog>
                    <Link
                      href="/leaderboard"
                      className={cn(buttonVariants({ variant: "outlineStrong", size: "lg" }))}
                    >
                      Explore Leaderboard
                    </Link>
                    <Link
                      href="/dashboard#base-stake"
                      className={cn(
                        buttonVariants({ variant: "outlineStrong", size: "lg" }),
                        "border-base/45 text-base-soft hover:border-base/60 hover:bg-base-muted"
                      )}
                    >
                      Stake Your Trust
                    </Link>
                  </motion.div>
                  <div className="mt-10 max-w-2xl">
                    <HeroWalletRail />
                  </div>
                  <div className="mt-10 max-w-md">
                    <NarrativeCard index={0} />
                  </div>
                </div>
                <HeroNetwork />
              </div>
            </SectionShell>
          </Section>

          <ParallaxVideoShowcase />

          <ThreeAddictiveLoopsSection />

          <WhyUseTrustoshiSection />

          <TrustBuilderSection />

          <TrustProblem />
          <BotsVsTruthSection />
          <Solution />
          <BaseWhySection />
          <BaseFlowPipeline />
          <ReputationTiersAndOrdinalsSection />
          <HowItWorks />
          <MissionsArenaSocialSection />
          <SignalPotSection />
          <LeaderboardPreview preview={preview} />
        </main>
        <footer className="relative z-10 border-t border-neutral-800 py-10 text-center text-xs text-gray-500">
          <div className="mx-auto max-w-7xl px-8">
            Trustoshi — GitHub for intelligence, LinkedIn for reputation, Bitcoin for truth.
          </div>
        </footer>
      </div>
    </div>
  );
}

function mapEntry(e: {
  username: string;
  reputationScore: number;
  ordinalsEarned: number;
  predictionAccuracy: number;
}): PreviewEntry {
  return {
    username: e.username,
    reputationScore: e.reputationScore,
    ordinalsEarned: e.ordinalsEarned,
    predictionAccuracy: e.predictionAccuracy,
  };
}

function WhyUseTrustoshiSection() {
  const cards = [
    {
      title: "Own Your Reputation",
      body: "Achievements become permanent Bitcoin Ordinals.",
      icon: Shield,
    },
    {
      title: "Earn Rewards",
      body: "High-signal work earns Base rewards and staking opportunities.",
      icon: Coins,
    },
    {
      title: "Build Credibility",
      body: "Predictions and research become verifiable proof of skill.",
      icon: BadgeCheck,
    },
  ];
  return (
    <Section className="border-t border-neutral-800 py-20 md:py-24">
      <SectionShell>
        <SectionTitle as="h2">Why Use Trustoshi</SectionTitle>
        <SectionDescription className="mt-3">
          Three ways we help you turn real work into reputation you control.
        </SectionDescription>
        <CardGrid className="mt-10 md:grid-cols-3">
          {cards.map((card) => {
            const Icon = card.icon;
            return (
              <Card key={card.title} className="h-full">
                <CardHeader className="space-y-3">
                  <Icon className="size-8 text-bitcoin" aria-hidden />
                  <CardTitle className="text-base">{card.title}</CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-gray-400">{card.body}</CardContent>
              </Card>
            );
          })}
        </CardGrid>
      </SectionShell>
    </Section>
  );
}

function TrustProblem() {
  const items = [
    { icon: Cpu, title: "Bots", body: "Automated accounts dilute real signal." },
    { icon: Network, title: "Fake followers", body: "Vanity metrics replace credibility." },
    { icon: Trophy, title: "Paid influence", body: "Narratives are rented, not earned." },
    { icon: Shield, title: "Captured truth", body: "Governments and algorithms gate what spreads." },
  ];
  return (
    <Section className="border-t border-neutral-800 bg-neutral-950/40">
      <SectionShell>
        <SectionTitle>The Trust Problem</SectionTitle>
        <SectionDescription>
          The modern internet has a trust crisis: bots, fake engagement, and profit-driven feeds make credibility
          opaque.
        </SectionDescription>
        <CardGrid className="mt-10 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
            >
              <Card className="h-full transition-transform duration-200 hover:scale-[1.02]">
                <CardHeader className="space-y-3">
                  <item.icon className="size-9 text-orange-400" />
                  <CardTitle>{item.title}</CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-gray-400">{item.body}</CardContent>
              </Card>
            </motion.div>
          ))}
        </CardGrid>
      </SectionShell>
    </Section>
  );
}

function Solution() {
  return (
    <Section>
      <SectionShell>
        <SectionTitle>
          The <span className="text-gradient-btc">Trustoshi</span> Solution
        </SectionTitle>
        <SectionDescription className="text-lg">
          Trustoshi introduces <strong className="text-neutral-100">Proof-of-Reputation</strong>. Meaningful actions
          become <strong className="text-orange-400">Ordinal achievements</strong> — predictions, research, shipping
          tools, verified contributions — anchored as permanent Bitcoin inscriptions.
        </SectionDescription>
        <CardGrid className="mt-10 md:grid-cols-2">
          <NarrativeCard index={1} />
          <NarrativeCard index={2} />
        </CardGrid>
      </SectionShell>
    </Section>
  );
}

function HowItWorks() {
  const steps = [
    {
      title: "Create profile",
      description: "Connect a wallet and claim your on-chain identity.",
      icon: UserCircle2,
    },
    {
      title: "Complete tasks",
      description: "Finish quests to unlock rewards and build streaks.",
      icon: ListChecks,
    },
    {
      title: "Make predictions",
      description: "Post calls and back conviction with Base stakes.",
      icon: LineChart,
    },
    {
      title: "Earn reputation",
      description: "Scores reflect real work—predictions, research, and shipping.",
      icon: Award,
    },
    {
      title: "Top achievements become Bitcoin Ordinals",
      description: "The highest-signal wins can mint as permanent inscriptions.",
      icon: Bitcoin,
    },
  ];
  return (
    <Section className="border-t border-neutral-800 bg-[radial-gradient(ellipse_80%_60%_at_50%_-40%,rgba(247,147,26,0.08),transparent)]">
      <SectionShell>
        <SectionTitle>How It Works</SectionTitle>
        <SectionDescription className="mt-3 max-w-2xl">
          Five steps from first connection to reputation you own—with Bitcoin permanence and Base speed.
        </SectionDescription>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: i * 0.06, duration: 0.35 }}
              >
                <Card
                  className={cn(
                    "relative h-full overflow-hidden border-neutral-800/90 bg-neutral-950/50",
                    "transition-all duration-300 hover:border-bitcoin/25 hover:shadow-[0_20px_48px_-28px_rgba(0,0,0,0.75)]"
                  )}
                >
                  <div
                    className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-bitcoin/[0.06] blur-2xl"
                    aria-hidden
                  />
                  <CardHeader className="relative space-y-4 pb-2">
                    <span className="inline-flex h-7 w-fit items-center justify-center rounded-full border border-border/80 bg-neutral-900/90 px-2.5 font-mono text-[11px] font-semibold tabular-nums text-muted-foreground">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div className="flex size-14 items-center justify-center rounded-2xl border border-bitcoin/20 bg-gradient-to-br from-bitcoin/15 to-bitcoin/[0.04] text-bitcoin shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
                      <Icon className="size-7" strokeWidth={1.75} aria-hidden />
                    </div>
                    <CardTitle className="text-base font-semibold leading-snug text-neutral-100">{step.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="relative pt-0">
                    <p className="text-sm leading-relaxed text-gray-500">{step.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </SectionShell>
    </Section>
  );
}

function LiveDot() {
  return (
    <span className="relative flex size-2">
      <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400/70 opacity-60" />
      <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
    </span>
  );
}

function LeaderboardPreview({
  preview,
}: {
  preview: { builders: PreviewEntry[]; predictors: PreviewEntry[]; researchers: PreviewEntry[] } | null;
}) {
  const blocks = [
    { title: "Top Builders", key: "builders" as const, data: preview?.builders },
    { title: "Top Predictors", key: "predictors" as const, data: preview?.predictors },
    { title: "Top Researchers", key: "researchers" as const, data: preview?.researchers },
  ];
  return (
    <Section className="border-t border-neutral-800 bg-neutral-950/50">
      <SectionShell>
        <SectionHeader>
          <div>
            <SectionTitle>Leaderboard preview</SectionTitle>
            <SectionDescription>Reputation, signal, and proof — surfaced live.</SectionDescription>
          </div>
          <Link href="/leaderboard" className={cn(buttonVariants({ variant: "outlineStrong" }), "shrink-0")}>
            View full leaderboard
          </Link>
        </SectionHeader>
        <CardGrid className="mt-10 lg:grid-cols-3">
          {blocks.map((b) => (
            <Card key={b.key} className="flex flex-col">
              <CardHeader className="flex flex-row items-start justify-between gap-3 space-y-0">
                <CardTitle>{b.title}</CardTitle>
                <Badge variant="live" className="gap-1.5 pr-2.5 font-medium">
                  <LiveDot />
                  Live
                </Badge>
              </CardHeader>
              <CardContent className="flex flex-1 flex-col gap-3">
                {(b.data ?? []).length === 0 && <p className="text-sm text-gray-500">Loading…</p>}
                {(b.data ?? []).map((row, i) => {
                  const jitter = (row.username.charCodeAt(0) ?? 0) % 3;
                  const up = jitter !== 1;
                  const initials = row.username.slice(0, 2).toUpperCase();
                  return (
                    <Link
                      key={row.username}
                      href={`/profile/${encodeURIComponent(row.username)}`}
                      className="flex items-center justify-between gap-3 rounded-lg border border-neutral-800 bg-neutral-950/50 px-3 py-2.5 transition-all duration-200 hover:border-orange-500/25 hover:shadow-md"
                    >
                      <span className="flex min-w-0 items-center gap-3">
                        <Avatar className="size-9 border border-neutral-700">
                          <AvatarFallback className="bg-neutral-800 text-xs font-medium text-neutral-200">
                            {initials}
                          </AvatarFallback>
                        </Avatar>
                        <span className="min-w-0">
                          <span className="flex items-center gap-1.5 text-sm font-medium text-neutral-100">
                            <span className="text-gray-500">#{i + 1}</span>@{row.username}
                            {up ? (
                              <TrendingUp className="size-3.5 shrink-0 text-emerald-400" aria-hidden />
                            ) : (
                              <TrendingDown className="size-3.5 shrink-0 text-gray-500" aria-hidden />
                            )}
                          </span>
                          <span className="mt-0.5 flex flex-wrap items-center gap-2">
                            <Badge variant="ordinal" className="text-[10px]">
                              {row.ordinalsEarned} ord
                            </Badge>
                          </span>
                        </span>
                      </span>
                      <span className="shrink-0 text-right">
                        <span className="block text-sm font-medium text-neutral-100">
                          {b.key === "predictors" ? `${row.predictionAccuracy}%` : row.reputationScore}{" "}
                          <span className="text-xs font-normal text-gray-500">rep</span>
                        </span>
                        <span className="text-[10px] text-gray-500">synced</span>
                      </span>
                    </Link>
                  );
                })}
              </CardContent>
            </Card>
          ))}
        </CardGrid>
      </SectionShell>
    </Section>
  );
}
