"use client";

import { Fragment } from "react";
import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button";
import {
  Section,
  SectionShell,
  SectionTitle,
  SectionDescription,
  SectionEyebrow,
  CardGrid,
} from "@/components/ui/Section";
import { cn } from "@/lib/utils";
import { BaseGlyph } from "@/components/trustoshi/CryptoGlyphs";
import {
  Cpu,
  Zap,
  Landmark,
  ArrowRight,
  ClipboardList,
  Bitcoin,
  Sparkles,
  ChevronRight,
} from "lucide-react";

export function SurpriseDropBanner() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      className="mx-auto max-w-7xl px-8 pt-6"
    >
      <div className="flex flex-col items-start justify-between gap-3 rounded-xl border border-orange-500/35 bg-gradient-to-r from-orange-500/15 to-transparent px-5 py-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">Surprise drop</p>
          <p className="mt-1 text-sm text-neutral-100">
            Limited Ordinal achievement window — high-signal quests refresh in 6h.
          </p>
        </div>
        <Link
          href="/tasks"
          className={cn(
            buttonVariants({ size: "sm", variant: "primary" }),
            "inline-flex shrink-0 gap-1.5"
          )}
        >
          <ClipboardList className="size-4" aria-hidden />
          Claim quest
        </Link>
      </div>
    </motion.div>
  );
}

export function BotsVsTruthSection() {
  const reduce = useReducedMotion();
  return (
    <Section className="border-t border-neutral-800">
      <SectionShell>
        <SectionTitle className="max-w-3xl">Bots fade. Proof compounds.</SectionTitle>
        <SectionDescription>
          The internet forgot how to trust. Truth became engagement. Trustoshi restores proof — with Bitcoin permanence
          and Base speed for rewards.
        </SectionDescription>
        <CardGrid className="mt-10 md:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <Card className="relative h-full overflow-hidden">
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(120,120,120,0.14),transparent_55%)]" />
              <CardContent className="relative space-y-3">
                <Cpu className="size-10 text-gray-500" />
                <p className="text-lg font-semibold text-neutral-200">Profit-driven noise</p>
                <p className="text-sm text-gray-400">
                  Fake engagement, bot swarms, and rented narratives collapse when reputation must be earned.
                </p>
                <motion.div
                  className="mt-4 h-24 rounded-lg bg-neutral-950/80"
                  animate={reduce ? undefined : { opacity: [0.45, 0.12, 0.45] }}
                  transition={{ duration: 5, repeat: Infinity }}
                />
              </CardContent>
            </Card>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <Card className="relative h-full overflow-hidden border-orange-500/20 glow-gold-border">
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_70%_40%,rgba(247,147,26,0.14),transparent_50%)]" />
              <CardContent className="relative space-y-3">
                <Zap className="size-10 text-orange-400" />
                <p className="text-lg font-semibold text-neutral-100">Verifiable reputation</p>
                <p className="text-sm text-gray-400">
                  <span className="inline-flex items-center gap-1 font-medium text-amber-400/95">
                    <Bitcoin className="size-3.5 shrink-0" aria-hidden />
                    Ordinals
                  </span>{" "}
                  freeze the signal. Base routes liquidity, stakes, and micro-rewards in seconds.
                </p>
                <motion.div className="mt-4 flex h-24 items-end gap-1" initial={false}>
                  {[40, 55, 48, 72, 65, 88].map((h, i) => (
                    <motion.div
                      key={i}
                      className="flex-1 rounded-t bg-gradient-to-t from-orange-500/50 to-orange-400"
                      initial={{ height: 0 }}
                      whileInView={{ height: `${h}%` }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.06, duration: 0.5 }}
                    />
                  ))}
                </motion.div>
              </CardContent>
            </Card>
          </motion.div>
        </CardGrid>
      </SectionShell>
    </Section>
  );
}

export function BaseWhySection() {
  const items = [
    {
      icon: Landmark,
      title: "Stake behind predictors",
      body: "Back the wallets that consistently resolve markets — collateral moves on Base, reputation accrues to Bitcoin-linked profiles.",
    },
    {
      icon: Zap,
      title: "Instant quest rewards",
      body: "Task vaults pay out fast on L2 while Ordinal eligibility is reserved for the highest-signal work.",
    },
    {
      icon: ArrowRight,
      title: "Pools & DAO budgets",
      body: "Creators and DAOs deposit on Base; missions pull from transparent vaults with on-chain receipts.",
    },
  ];
  return (
    <Section className="border-t border-neutral-800 bg-[#0052FF]/[0.04]">
      <SectionShell>
        <SectionEyebrow className="text-[#93b4ff]">Base acceleration</SectionEyebrow>
        <SectionTitle className="mt-2">Why Base + Bitcoin?</SectionTitle>
        <SectionDescription>
          <strong className="text-orange-400">Ordinals</strong> are the permanent trust anchor.{" "}
          <strong className="text-[#93b4ff]">Base</strong> is where stakes, rewards, and prediction liquidity feel
          instant.
        </SectionDescription>
        <CardGrid className="mt-10 md:grid-cols-3">
          {items.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
            >
              <Card className="h-full border-[#0052ff]/30">
                <CardHeader className="space-y-3">
                  <item.icon className="size-8 text-[#93b4ff]" />
                  <CardTitle className="text-base">{item.title}</CardTitle>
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

const pipelineSteps = [
  { label: "Task", description: "Task / prediction", icon: ClipboardList },
  { label: "Base vault", description: "Liquidity & stakes", icon: Landmark },
  { label: "Reputation", description: "Rep + streaks", icon: Sparkles },
  { label: "Ordinal", description: "Eligible truth", icon: Bitcoin },
] as const;

export function BaseFlowPipeline() {
  return (
    <Section>
      <SectionShell>
        <SectionTitle>Signal pipeline</SectionTitle>
        <SectionDescription>
          How high-signal work flows from missions to permanent Bitcoin proof — with Base in the middle.
        </SectionDescription>
        <Card className="mt-10">
          <CardContent>
            <div className="flex flex-col items-center gap-2 md:flex-row md:flex-wrap md:items-center md:justify-between md:gap-3">
              {pipelineSteps.map((step, i) => (
                <Fragment key={step.label}>
                  <motion.div
                    className="flex w-full max-w-xs flex-col items-center gap-3 text-center md:w-auto md:max-w-none md:flex-1"
                    initial={{ opacity: 0, y: 8 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 }}
                  >
                    <motion.div
                      className="flex size-14 shrink-0 items-center justify-center rounded-full border-2 border-orange-500/35 bg-orange-500/10 text-orange-400 shadow-[0_0_24px_rgba(249,115,22,0.15)] transition-transform duration-200 hover:scale-105"
                      whileInView={{ scale: [0.88, 1] }}
                      viewport={{ once: true }}
                      transition={{ type: "spring", stiffness: 320, damping: 20 }}
                    >
                      <step.icon className="size-6" aria-hidden />
                    </motion.div>
                    <div>
                      <p className="text-sm font-semibold text-neutral-100">{step.label}</p>
                      <p className="text-xs text-gray-500">{step.description}</p>
                    </div>
                  </motion.div>
                  {i < pipelineSteps.length - 1 && (
                    <>
                      <div className="hidden text-orange-500/35 md:block" aria-hidden>
                        <ChevronRight className="size-7" />
                      </div>
                      <div className="text-orange-500/40 md:hidden" aria-hidden>
                        ↓
                      </div>
                    </>
                  )}
                </Fragment>
              ))}
            </div>
          </CardContent>
        </Card>
      </SectionShell>
    </Section>
  );
}

export function TopStakersStrip() {
  return (
    <div className="border-y border-neutral-800 bg-neutral-950/80 py-3 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-2 px-8 text-center text-xs text-gray-400">
        <span className="inline-flex items-center gap-1.5 font-semibold text-base-soft">
          <BaseGlyph className="size-3.5" />
          Top Base stakers this week
        </span>
        <span>@MacroOracle</span>
        <span className="text-neutral-700">·</span>
        <span>@SatoshiBuilder</span>
        <span className="text-neutral-700">·</span>
        <span>@LightningDev</span>
      </div>
    </div>
  );
}
