"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import { NarrativeCard } from "@/components/trustoshi/NarrativeCard";
import type { ProfileUserPayload, ProfileViewModel } from "@/lib/profile/types";
import { deriveProfileViewModel } from "@/lib/profile/derive-trust";
import { mergeSampleOverlay } from "@/lib/profile/sample-command-center";
import { useProfileSampleEffective } from "@/components/profile/useProfileSampleEffective";
import { HeroIdentity } from "@/components/profile/HeroIdentity";
import { TrustScoreRing } from "@/components/profile/TrustScoreRing";
import { BaseReputationPanel } from "@/components/profile/BaseReputationPanel";
import { MultiChainReputation } from "@/components/profile/MultiChainReputation";
import { SocialTrustPanel } from "@/components/profile/SocialTrustPanel";
import { BehaviorIntelPanel } from "@/components/profile/BehaviorIntelPanel";
import { AchievementGrid } from "@/components/profile/AchievementGrid";
import { BitcoinChainLedger } from "@/components/profile/BitcoinChainLedger";
import { ActivityTimeline } from "@/components/profile/ActivityTimeline";
import { TrustFeed } from "@/components/profile/TrustFeed";
import { MilestoneCard } from "@/components/profile/MilestoneCard";
import { TrustShareCard } from "@/components/profile/TrustShareCard";
import { ProfileOrdinalGallery } from "@/components/profile/ProfileOrdinalGallery";

function buildViewModel(payload: ProfileUserPayload, useSample: boolean): ProfileViewModel {
  const base = deriveProfileViewModel(payload, { useSampleData: useSample });
  return useSample ? mergeSampleOverlay(base) : base;
}

function PredictionsColumn({ vm }: { vm: ProfileViewModel }) {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Predictions</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm">
          {vm.predictions.length === 0 && <p className="text-muted-foreground">No predictions yet.</p>}
          {vm.predictions.map((p) => (
            <div key={p.id} className="rounded-md border border-border/50 p-3">
              <p>{p.statement}</p>
              <div className="mt-2 flex flex-wrap gap-2">
                <Badge variant="outline">{p.category}</Badge>
                <Badge
                  variant={
                    p.resolvedOutcome === "correct"
                      ? "default"
                      : p.resolvedOutcome === "pending"
                        ? "secondary"
                        : "destructive"
                  }
                >
                  {p.resolvedOutcome}
                </Badge>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Recent quests</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm">
          {vm.completions.length === 0 && <p className="text-muted-foreground">No completions yet.</p>}
          {vm.completions.map((c) => (
            <div key={c.id}>
              <p className="font-medium">{c.task.title}</p>
              <p className="text-xs text-muted-foreground">{c.task.type}</p>
              <Separator className="my-2" />
            </div>
          ))}
        </CardContent>
      </Card>

      <Link
        href="/leaderboard"
        className={cn(buttonVariants({ variant: "outlineStrong" }), "inline-flex w-full justify-center")}
      >
        View leaderboard
      </Link>
    </div>
  );
}

export function ProfileCommandCenter({ payload }: { payload: ProfileUserPayload }) {
  const useSample = useProfileSampleEffective();
  const vm = useMemo(() => {
    try {
      return buildViewModel(payload, useSample);
    } catch (e) {
      // #region agent log
      const msg = e instanceof Error ? e.message : String(e);
      fetch("http://127.0.0.1:7455/ingest/73f03d08-da5c-4058-a62f-2cc41d8b9312", {
        method: "POST",
        headers: { "Content-Type": "application/json", "X-Debug-Session-Id": "ec6ab7" },
        body: JSON.stringify({
          sessionId: "ec6ab7",
          timestamp: Date.now(),
          hypothesisId: "H4",
          location: "ProfileCommandCenter.tsx:buildViewModel",
          message: "buildViewModel threw",
          data: { errSlice: msg.slice(0, 280), ach: payload.achievements.length },
        }),
      }).catch(() => {});
      // #endregion
      throw e;
    }
  }, [payload, useSample]);
  const [shareOpen, setShareOpen] = useState(false);

  // #region agent log
  useEffect(() => {
    fetch("http://127.0.0.1:7455/ingest/73f03d08-da5c-4058-a62f-2cc41d8b9312", {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-Debug-Session-Id": "ec6ab7" },
      body: JSON.stringify({
        sessionId: "ec6ab7",
        timestamp: Date.now(),
        hypothesisId: "H4",
        location: "ProfileCommandCenter.tsx:mount",
        message: "client mounted",
        data: { ach: payload.achievements.length, chain: payload.chainEvents?.length ?? -1 },
      }),
    }).catch(() => {});
  }, [payload]);
  // #endregion

  const ringAvg = vm.ring.reduce((a, s) => a + s.value, 0) / vm.ring.length;
  const highScore = vm.hero.displayScore >= 750;

  const chainsLabel = vm.chains
    .slice(0, 4)
    .map((c) => c.label.split(" ")[0])
    .join(" · ");

  const rankLabel =
    vm.hero.displayScore >= 900
      ? "Top 2% signal (illustrative)"
      : vm.hero.displayScore >= 700
        ? "Strong on-chain profile"
        : "Building verifiable proof";

  return (
    <>
      <div className="flex flex-col gap-8 lg:flex-row lg:items-start">
        <div className="flex-1 space-y-8">
          <HeroIdentity
            hero={vm.hero}
            socialLinks={vm.social.links}
            highScore={highScore}
            onShare={() => setShareOpen(true)}
          />

          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="outline" className="text-[10px] uppercase tracking-wide">
              Reputation command center
            </Badge>
            {useSample && (
              <Badge variant="outline" className="border-amber-500/40 text-amber-200/90">
                Sample profile UI (footer toggle or env)
              </Badge>
            )}
          </div>

          <ProfileOrdinalGallery />

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Trust score visualization</CardTitle>
            </CardHeader>
            <CardContent>
              <TrustScoreRing segments={vm.ring} average={ringAvg} />
            </CardContent>
          </Card>

          <div className="grid gap-6 lg:grid-cols-2">
            <BaseReputationPanel base={vm.base} useSample={useSample} />
            <MilestoneCard displayScore={vm.hero.displayScore} milestone={vm.milestone} />
          </div>

          <MultiChainReputation chains={vm.chains} useSample={useSample} />

          <div className="grid gap-6 lg:grid-cols-2">
            <SocialTrustPanel social={vm.social} useSample={useSample} />
            <BehaviorIntelPanel intel={vm.intel} useSample={useSample} />
          </div>

          <NarrativeCard index={1} />

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Achievement timeline</CardTitle>
            </CardHeader>
            <CardContent>
              <ActivityTimeline events={vm.timeline} />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Ordinal badges</CardTitle>
              <p className="text-sm text-muted-foreground">
                Inscription-style collectibles tied to your reputation — each card mirrors how Ordinals sit on sats.
              </p>
            </CardHeader>
            <CardContent>
              <AchievementGrid achievements={vm.achievements} />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Bitcoin chain ledger</CardTitle>
              <p className="text-sm text-muted-foreground">
                Demo anchors with realistic txids and block heights — links open in mempool.space (may not exist on
                mainnet).
              </p>
            </CardHeader>
            <CardContent>
              <BitcoinChainLedger events={vm.chainLedger} />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Trust feed</CardTitle>
            </CardHeader>
            <CardContent>
              <TrustFeed items={vm.feed} />
            </CardContent>
          </Card>
        </div>

        <aside className="w-full shrink-0 lg:sticky lg:top-24 lg:max-w-sm">
          <PredictionsColumn vm={vm} />
        </aside>
      </div>

      <TrustShareCard
        open={shareOpen}
        onOpenChange={setShareOpen}
        username={vm.hero.username}
        displayScore={vm.hero.displayScore}
        chainsLabel={chainsLabel}
        rankLabel={rankLabel}
      />
    </>
  );
}
