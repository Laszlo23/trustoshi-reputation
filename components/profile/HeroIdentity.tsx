"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { motion, useReducedMotion } from "framer-motion";
import { UserPlus, ShieldCheck, Share2 } from "lucide-react";
import type { ProfileViewModel } from "@/lib/profile/types";
import { cn } from "@/lib/utils";
import { HeroSocialIconRow } from "@/components/profile/HeroSocialIconRow";

export function HeroIdentity({
  hero,
  socialLinks,
  highScore,
  onShare,
}: {
  hero: ProfileViewModel["hero"];
  socialLinks: ProfileViewModel["social"]["links"];
  highScore: boolean;
  onShare: () => void;
}) {
  const reduce = useReducedMotion();
  const initials = hero.username.slice(0, 2).toUpperCase();

  return (
    <div className="relative overflow-hidden rounded-2xl border border-neutral-800/90 bg-gradient-to-br from-neutral-950 via-neutral-900/80 to-neutral-950 p-6 md:p-8">
      <div
        className={cn(
          "pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-bitcoin/15 blur-[80px]",
          highScore && !reduce && "animate-pulse"
        )}
      />
      <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-start">
          <motion.div
            className={cn(
              "relative rounded-full p-1",
              highScore && "shadow-[0_0_40px_-8px_rgba(247,147,26,0.55)]"
            )}
            initial={reduce ? false : { scale: 0.94 }}
            animate={reduce ? undefined : { scale: 1 }}
            transition={{ type: "spring", stiffness: 260, damping: 22 }}
          >
            <div className="rounded-full bg-gradient-to-br from-bitcoin/40 to-transparent p-0.5">
              <Avatar className="size-24 border-2 border-neutral-800 md:size-28">
                {hero.avatarUrl ? <AvatarImage src={hero.avatarUrl} alt="" /> : null}
                <AvatarFallback className="bg-neutral-800 text-2xl font-bold text-neutral-200">
                  {initials}
                </AvatarFallback>
              </Avatar>
            </div>
          </motion.div>
          <div className="min-w-0 text-center sm:text-left">
            <p className="font-mono text-sm text-muted-foreground">
              {hero.walletShort ?? "No wallet linked"}
            </p>
            <h1 className="mt-1 font-heading text-3xl font-bold tracking-tight text-neutral-50 md:text-4xl">
              @{hero.username}
            </h1>
            <div className="mt-3 flex flex-wrap items-center justify-center gap-2 sm:justify-start">
              <Badge variant="outline" className="border-bitcoin/40 text-bitcoin">
                {hero.trustLevel}
              </Badge>
              <Badge variant="outline" className="border-base/40 text-base-soft">
                Base
              </Badge>
              <Badge variant="outline" className="border-amber-500/30 text-amber-200/90">
                Bitcoin
              </Badge>
              <Badge variant="outline" className="border-violet-500/35 text-violet-200">
                Stacks
              </Badge>
            </div>
            <p className="mt-4 max-w-xl text-center text-sm leading-relaxed text-muted-foreground sm:text-left">
              {hero.intro}
            </p>
            <HeroSocialIconRow links={socialLinks} className="max-w-xl sm:mx-0" />
          </div>
        </div>

        <div className="flex flex-col items-center md:items-end">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-500">Trust score</p>
          <motion.div
            className="mt-1 flex items-baseline gap-1 font-heading text-4xl font-bold tabular-nums text-bitcoin md:text-5xl"
            animate={reduce ? undefined : highScore ? { textShadow: ["0 0 0 transparent", "0 0 28px rgba(247,147,26,0.35)", "0 0 0 transparent"] } : {}}
            transition={{ duration: 2.8, repeat: highScore ? Infinity : 0 }}
          >
            <motion.span
              key={hero.displayScore}
              initial={reduce ? false : { y: 8, opacity: 0 }}
              animate={reduce ? undefined : { y: 0, opacity: 1 }}
              transition={{ type: "spring", stiffness: 120, damping: 18 }}
            >
              {hero.displayScore}
            </motion.span>
            <span className="text-xl font-semibold text-muted-foreground md:text-2xl">/1000</span>
          </motion.div>
          <p className="mt-1 text-xs text-muted-foreground">Raw rep · {hero.rawReputation}</p>
          <div className="mt-4 flex flex-wrap justify-center gap-2 md:justify-end">
            <Button type="button" variant="outlineStrong" size="sm" className="gap-1.5" disabled title="Coming soon">
              <UserPlus className="size-4" />
              Follow
            </Button>
            <Button type="button" variant="outlineStrong" size="sm" className="gap-1.5" disabled title="Coming soon">
              <ShieldCheck className="size-4" />
              Verify
            </Button>
            <Button type="button" variant="primary" size="sm" className="gap-1.5" onClick={onShare}>
              <Share2 className="size-4" />
              Share
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
