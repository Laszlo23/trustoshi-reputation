"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { toast } from "sonner";
import {
  Section,
  SectionShell,
  SectionTitle,
  SectionDescription,
  SectionEyebrow,
} from "@/components/ui/Section";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { Bitcoin, Gift, Heart, Sparkles, Ticket, Zap } from "lucide-react";

/** Stable on server + browser (default locale would use 2.340 vs 2,340 and break hydration) */
function formatUsdAmount(n: number): string {
  return n.toLocaleString("en-US", { maximumFractionDigits: 0 });
}

const POT_GOAL_USD = 2500;
const POT_CURRENT_USD = 2340;
const TICKET_TARGET = 500;
const TICKETS_FILLED = 491;
const SUPER_POT_ACTIVE = true;

const RECENT_DONORS = [
  { user: "Laszlo", amount: 2 },
  { user: "LightningDev", amount: 5 },
  { user: "TaprootTina", amount: 1 },
  { user: "MacroOracle", amount: 10 },
  { user: "DevZero", amount: 3 },
] as const;

const ROULETTE_NAMES = ["@MacroOracle", "@TaprootTina", "@LightningDev", "@YOU", "@DevZero", "@SatoshiBuilder"];

export function SignalPotSection() {
  const reduceMotion = useReducedMotion();
  const pct = Math.min(100, Math.round((POT_CURRENT_USD / POT_GOAL_USD) * 100));
  const ticketsLeft = Math.max(0, TICKET_TARGET - TICKETS_FILLED);
  const nearFull = pct >= 90 || ticketsLeft <= 12;

  return (
    <Section className="border-t border-neutral-800 bg-[radial-gradient(ellipse_80%_60%_at_50%_-30%,rgba(139,92,246,0.12),transparent)] py-20 md:py-24">
      <SectionShell>
        <SectionEyebrow className="text-violet-300">Community funding + game</SectionEyebrow>
        <SectionTitle as="h2" className="mt-2">
          Signal Pot
        </SectionTitle>
        <SectionDescription className="mt-3 max-w-2xl">
          Push the pot to a draw with every contribution — progress you can feel, urgency when it&apos;s close, and a
          fair roulette for the winner. Winners can mint a rare{" "}
          <strong className="font-medium text-orange-400">Ordinal badge</strong> worth sharing on X and Farcaster.
        </SectionDescription>

        <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_320px]">
          <div className="space-y-6">
            {SUPER_POT_ACTIVE && (
              <div className="flex flex-wrap items-center gap-2 rounded-xl border border-amber-500/35 bg-amber-500/10 px-4 py-3 text-sm text-amber-100/90">
                <Sparkles className="size-4 shrink-0 text-amber-300" aria-hidden />
                <span className="font-semibold">Super Signal Pot</span>
                <span className="text-amber-200/80">2× payout this round · demo UI</span>
              </div>
            )}

            <Card className="overflow-hidden border-violet-500/25 bg-neutral-950/70">
              <CardHeader className="flex flex-row flex-wrap items-start justify-between gap-3 border-b border-neutral-800/80 pb-4">
                <div>
                  <CardTitle className="flex items-center gap-2 text-lg text-neutral-100">
                    <Zap className="size-5 text-violet-300" aria-hidden />
                    Signal Pot
                  </CardTitle>
                  <p className="mt-1 font-mono text-sm text-gray-400">
                    ${formatUsdAmount(POT_CURRENT_USD)} / ${formatUsdAmount(POT_GOAL_USD)}
                  </p>
                </div>
                <Badge variant="live" className="shrink-0">
                  Demo
                </Badge>
              </CardHeader>
              <CardContent className="space-y-4 pt-6">
                <div className="relative h-4 overflow-hidden rounded-full bg-neutral-900 ring-1 ring-neutral-800">
                  <motion.div
                    className="h-full rounded-full bg-gradient-to-r from-violet-600 via-fuchsia-500 to-bitcoin"
                    initial={reduceMotion ? false : { width: 0 }}
                    whileInView={reduceMotion ? undefined : { width: `${pct}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, ease: "easeOut" }}
                    style={{ width: reduceMotion ? `${pct}%` : undefined }}
                  />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                  <span className="text-gray-500">
                    {pct}% filled
                    {nearFull ? " · Next draw soon" : ""}
                  </span>
                  <span className="font-mono text-xs text-violet-200/80">
                    {TICKETS_FILLED}/{TICKET_TARGET} tickets
                  </span>
                </div>

                <div className="rounded-xl border border-violet-500/20 bg-violet-500/[0.06] p-4">
                  <p className="mb-3 text-xs font-medium uppercase tracking-wide text-violet-200/80">
                    Add tickets · fund the draw
                  </p>
                  <Button
                    type="button"
                    variant="primary"
                    size="lg"
                    className="mb-3 w-full gap-2"
                    onClick={() => toast.message("Thanks — donation flow will use Base when live (demo)")}
                  >
                    <Heart className="size-4 shrink-0" aria-hidden />
                    Donate to Signal Pot
                  </Button>
                  <div className="flex flex-wrap gap-2">
                    {([1, 5, 25] as const).map((amt) => (
                      <Button
                        key={amt}
                        type="button"
                        variant="outlineStrong"
                        size="sm"
                        className="min-w-[4.5rem] flex-1 font-mono"
                        onClick={() =>
                          toast.success(`+$${amt} toward the pot — ${amt} ticket(s) (demo)`)
                        }
                      >
                        ${amt}
                      </Button>
                    ))}
                  </div>
                </div>

                {nearFull && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="rounded-lg border border-orange-500/30 bg-orange-500/10 px-3 py-2 text-sm text-orange-100/95"
                  >
                    {ticketsLeft <= 10 ? (
                      <>
                        <span className="font-semibold">Only {ticketsLeft} tickets left until draw</span>
                        <p className="mt-1 text-xs text-orange-200/75">
                          Next contribution could trigger the round — FOMO by design, funding by community.
                        </p>
                      </>
                    ) : (
                      <>
                        <span className="font-semibold">Pot almost full</span>
                        <p className="mt-1 text-xs text-orange-200/75">
                          Every ticket nudges the bar — you might be the one who trips the draw.
                        </p>
                      </>
                    )}
                  </motion.div>
                )}

                <SignalPotDrawDemo />
                <p className="text-[11px] text-gray-600">
                  Illustrative mechanics only — on-chain tickets, payouts, and Ordinal mints ship with product.
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card className="border-neutral-800 bg-neutral-950/60">
              <CardHeader className="pb-2">
                <CardTitle className="flex items-center gap-2 text-base">
                  <Gift className="size-4 text-bitcoin" aria-hidden />
                  Daily booster
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm text-gray-400">
                <p className="flex items-center gap-2 text-neutral-200">
                  <Ticket className="size-4 text-violet-300" aria-hidden />
                  <span>
                    <strong className="text-bitcoin">+1</strong> free ticket once per day
                  </span>
                </p>
                <Button
                  type="button"
                  variant="outlineStrong"
                  size="sm"
                  className="w-full"
                  onClick={() => toast.success("Claimed +1 daily ticket (demo)")}
                >
                  Claim daily ticket
                </Button>
                <Button
                  type="button"
                  variant="primary"
                  size="sm"
                  className="w-full"
                  onClick={() => toast.message("Boost: +3 tickets for $1 (demo — no charge)")}
                >
                  Boost for $1 → +3 tickets
                </Button>
              </CardContent>
            </Card>

            <Card className="border-neutral-800 bg-neutral-950/60">
              <CardHeader className="pb-2">
                <CardTitle className="text-base text-neutral-100">Recent donors</CardTitle>
                <p className="text-xs text-gray-500">Social proof — people follow people</p>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2.5 text-sm">
                  {RECENT_DONORS.map((d) => (
                    <li
                      key={d.user}
                      className="flex items-center justify-between rounded-md border border-neutral-800/80 bg-neutral-900/40 px-3 py-2"
                    >
                      <span className="text-neutral-200">@{d.user}</span>
                      <span className="font-mono text-xs text-emerald-400/90">+${d.amount}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  type="button"
                  variant="outlineStrong"
                  size="sm"
                  className="mt-3 w-full gap-2"
                  onClick={() => toast.message("+$5 ticket queued — Base checkout when live (demo)")}
                >
                  <Heart className="size-3.5 shrink-0 text-bitcoin" aria-hidden />
                  Quick donate $5
                </Button>
              </CardContent>
            </Card>

            <div className="rounded-xl border border-bitcoin/25 bg-gradient-to-br from-bitcoin/10 to-transparent p-4">
              <div className="flex items-start gap-2">
                <Bitcoin className="size-5 shrink-0 text-bitcoin" aria-hidden />
                <div>
                  <p className="text-sm font-medium text-neutral-100">Winner: Ordinal badge</p>
                  <p className="mt-1 text-xs text-gray-500">
                    e.g. &quot;Signal Pot Winner #3&quot; — shareable proof on Bitcoin that doubles as marketing.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </SectionShell>
    </Section>
  );
}

function SignalPotDrawDemo() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button type="button" variant="outlineStrong" className="w-full sm:w-auto" onClick={() => setOpen(true)}>
        Run demo draw (roulette)
      </Button>
      <SignalPotRouletteDialog open={open} onOpenChange={setOpen} />
    </>
  );
}

function SignalPotRouletteDialog({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
}) {
  const [phase, setPhase] = useState<"idle" | "spin" | "done">("idle");
  const [highlight, setHighlight] = useState(0);
  const [winner, setWinner] = useState<string | null>(null);
  const [nearMiss, setNearMiss] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const reduceMotion = useReducedMotion();

  const reset = useCallback(() => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = null;
    setPhase("idle");
    setHighlight(0);
    setWinner(null);
    setNearMiss(false);
  }, []);

  useEffect(() => {
    if (!open) {
      reset();
      return;
    }
    reset();
  }, [open, reset]);

  const startSpin = useCallback(() => {
    if (reduceMotion) {
      const w = ROULETTE_NAMES[Math.floor(Math.random() * ROULETTE_NAMES.length)]!;
      setWinner(w);
      const youI = ROULETTE_NAMES.indexOf("@YOU");
      const winI = ROULETTE_NAMES.indexOf(w);
      setNearMiss(w !== "@YOU" && (winI === youI - 1 || winI === youI + 1));
      setPhase("done");
      return;
    }
    setPhase("spin");
    setWinner(null);
    setNearMiss(false);
    const finalIndex = 2;
    const maxTicks = 32;
    let i = 0;
    let delay = 55;

    const step = () => {
      i += 1;
      setHighlight((h) => (h + 1) % ROULETTE_NAMES.length);
      if (i >= maxTicks) {
        setHighlight(finalIndex);
        const w = ROULETTE_NAMES[finalIndex]!;
        const youI = ROULETTE_NAMES.indexOf("@YOU");
        setWinner(w);
        setNearMiss(w !== "@YOU" && (finalIndex === youI - 1 || finalIndex === youI + 1));
        setPhase("done");
        timeoutRef.current = null;
        return;
      }
      if (i > maxTicks - 10) delay += 35;
      timeoutRef.current = setTimeout(step, delay);
    };
    timeoutRef.current = setTimeout(step, delay);
  }, [reduceMotion]);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md border-neutral-800 bg-neutral-950">
        <DialogHeader>
          <DialogTitle className="text-neutral-100">Signal Pot draw</DialogTitle>
          <DialogDescription className="text-gray-500">
            Near-miss psychology, done ethically: community pot, transparent odds, Ordinal for the winner.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-2">
          <div className="relative overflow-hidden rounded-xl border border-neutral-800 bg-neutral-900/80 p-4">
            <ul className="space-y-2 font-mono text-sm">
              {ROULETTE_NAMES.map((name, idx) => (
                <li
                  key={name}
                  className={cn(
                    "rounded-md px-2 py-1.5 transition-colors duration-150",
                    idx === highlight && phase === "spin"
                      ? "bg-violet-500/25 text-violet-100 ring-1 ring-violet-400/40"
                      : "text-gray-500",
                    winner === name && phase === "done" && "bg-bitcoin/20 text-bitcoin ring-1 ring-bitcoin/40"
                  )}
                >
                  {name}
                </li>
              ))}
            </ul>
          </div>

          {phase === "done" && winner && (
            <div className="rounded-lg border border-neutral-800 bg-neutral-900/50 px-3 py-3 text-center text-sm">
              <p className="font-medium text-neutral-100">Winner: {winner}</p>
              {nearMiss && winner !== "@YOU" && (
                <p className="mt-2 text-amber-200/90">So close — @YOU was in the spin. Try again next round.</p>
              )}
              {winner === "@YOU" && (
                <p className="mt-2 text-emerald-300/90">You won this demo — Ordinal badge preview in your profile.</p>
              )}
            </div>
          )}

          <div className="flex gap-2">
            {phase === "idle" && (
              <Button type="button" variant="primary" className="flex-1" onClick={startSpin}>
                Spin
              </Button>
            )}
            {phase === "spin" && (
              <Button type="button" variant="outlineStrong" className="flex-1" disabled>
                Spinning…
              </Button>
            )}
            {phase === "done" && (
              <Button
                type="button"
                variant="outlineStrong"
                className="flex-1"
                onClick={() => {
                  reset();
                  startSpin();
                }}
              >
                Spin again
              </Button>
            )}
            <Button type="button" variant="ghost" onClick={() => onOpenChange(false)}>
              Close
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
