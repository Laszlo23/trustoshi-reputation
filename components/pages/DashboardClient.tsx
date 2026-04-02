"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { RepGlow } from "@/components/trustoshi/RepGlow";
import { NarrativeCard } from "@/components/trustoshi/NarrativeCard";
import { useWalletAddress } from "@/components/trustoshi/WalletConnect";
import { ReputationTierBar } from "@/components/trustoshi/ReputationTierBar";
import { BaseRewardsPanel } from "@/components/trustoshi/BaseRewardsPanel";
import { StacksContractsCard } from "@/components/trustoshi/StacksContractsCard";
import { InfluenceMiniGraph } from "@/components/trustoshi/InfluenceMiniGraph";
import { toast } from "sonner";
import { Flame, Network, Sparkles } from "lucide-react";
import { ordinalHint } from "@/lib/gamification";
import { bumpStreak, readStreak } from "@/lib/streak";

type User = {
  id: string;
  username: string;
  reputationScore: number;
  trustLevel: string;
  predictionAccuracy: number;
  tasksCompleted: number;
  ordinalsEarned: number;
};

export function DashboardClient() {
  const router = useRouter();
  const [address] = useWalletAddress();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [streak, setStreak] = useState(0);

  useEffect(() => {
    setStreak(readStreak().count);
  }, []);

  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    if (q.get("profile") !== "missing") return;
    toast.message("Create your profile first", {
      description: "Register this Bitcoin wallet on the dashboard, then open Profile again.",
    });
    router.replace("/dashboard", { scroll: false });
  }, [router]);

  useEffect(() => {
    if (!address) {
      setUser(null);
      setLoading(false);
      return;
    }
    let cancelled = false;
    (async () => {
      setLoading(true);
      const res = await fetch(`/api/users/by-wallet?address=${encodeURIComponent(address)}`);
      if (!res.ok) {
        if (!cancelled) {
          setUser(null);
          setLoading(false);
        }
        return;
      }
      const data = await res.json();
      if (!cancelled) {
        setUser(data.user);
        setLoading(false);
        bumpStreak();
        setStreak(readStreak().count);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [address]);

  const onInscribe = () => {
    toast.message("Ordinal inscription", {
      description: "Mainnet inscription is coming soon. Your achievement will queue here first.",
    });
  };

  if (!address) {
    return (
      <div className="space-y-6">
        <h1 className="ds-h1">Dashboard</h1>
        <NarrativeCard index={3} />
        <p className="text-gray-300">Connect a wallet from the sidebar to load your reputation.</p>
      </div>
    );
  }

  if (loading) {
    return <p className="text-muted-foreground">Loading profile…</p>;
  }

  if (!user) {
    return (
      <div className="space-y-4">
        <h1 className="ds-h1">Dashboard</h1>
        <p className="text-gray-300">
          No Trustoshi profile for this wallet yet. Use Connect — we&apos;ll create one automatically.
        </p>
        <Button
          variant="primary"
          onClick={async () => {
            const res = await fetch("/api/wallet/session", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ address }),
            });
            if (res.ok) {
              const data = await res.json();
              setUser(data.user);
              toast.success("Profile ready");
            }
          }}
        >
          Create profile
        </Button>
      </div>
    );
  }

  const hint = ordinalHint(user.reputationScore, user.tasksCompleted, user.ordinalsEarned);

  return (
    <div className="space-y-10">
      <div>
        <h1 className="ds-h1">Dashboard</h1>
        <p className="mt-2 text-gray-300">
          Welcome back, <span className="text-[#f5f5f5]">@{user.username}</span>
        </p>
        <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-bitcoin/30 bg-bitcoin/5 px-3 py-1 text-xs text-bitcoin">
          <Flame className="size-3.5" />
          <span>{streak} day streak</span>
        </div>
      </div>

      {hint && (
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-lg border border-bitcoin/25 bg-bitcoin/5 px-4 py-3 text-sm text-muted-foreground"
        >
          <span className="flex items-center gap-2 font-medium text-bitcoin">
            <Sparkles className="size-4" />
            Hint
          </span>
          <p className="mt-1">{hint}</p>
        </motion.div>
      )}

      <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
          <Card className="glow-gold-border">
            <CardHeader>
              <CardTitle className="text-sm font-medium text-[#9ca3af]">Reputation</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col items-center gap-4">
              <RepGlow score={user.reputationScore} />
              <ReputationTierBar score={user.reputationScore} />
              <div className="text-center text-sm text-gray-300">
                Trust level: <span className="text-bitcoin">{user.trustLevel}</span>
              </div>
              <Button
                variant="primary"
                className="w-full bg-gradient-to-r from-[#ffd700] to-[#b8860b] text-black shadow-none hover:scale-[1.01] hover:opacity-95 hover:shadow-[0_0_24px_rgba(255,215,0,0.35)]"
                onClick={onInscribe}
              >
                Inscribe as Ordinal
              </Button>
              <p className="text-xs text-muted-foreground">Estimated fee: varies by network (demo)</p>
            </CardContent>
          </Card>
        </motion.div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Stat label="Predictions" value={`${user.predictionAccuracy}%`} sub="accuracy" />
          <Stat label="Tasks" value={String(user.tasksCompleted)} sub="completed" />
          <Stat label="Ordinals" value={String(user.ordinalsEarned)} sub="achievements" />
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2 text-sm font-medium text-[#9ca3af]">
                <Network className="size-4 text-bitcoin" />
                Influence graph
              </CardTitle>
            </CardHeader>
            <CardContent>
              <InfluenceMiniGraph />
            </CardContent>
          </Card>
        </div>
      </div>

      <div id="base-stake" className="scroll-mt-24 grid gap-4 lg:grid-cols-2 lg:items-start">
        <BaseRewardsPanel
          predictorUserId={user.id}
          predictionId={`dashboard-boost-${user.id}`}
          label="Boost your vault (Base)"
        />
        <StacksContractsCard />
      </div>

      <NarrativeCard index={2} />

      <div className="flex flex-wrap gap-3">
        <Link href={`/profile/${user.username}`} className={cn(buttonVariants({ variant: "outlineStrong" }))}>
          View public profile
        </Link>
        <Link href="/tasks" className={cn(buttonVariants({ variant: "outlineStrong" }))}>
          Tasks
        </Link>
        <Link href="/predictions" className={cn(buttonVariants({ variant: "outlineStrong" }))}>
          Predictions
        </Link>
        <Link href="/leaderboard" className={cn(buttonVariants({ variant: "outlineStrong" }))}>
          Leaderboard
        </Link>
      </div>
    </div>
  );
}

function Stat({ label, value, sub }: { label: string; value: string; sub: string }) {
  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-medium text-[#9ca3af]">{label}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="font-heading text-3xl font-bold text-gradient-btc">{value}</p>
        <p className="text-xs text-gray-300">{sub}</p>
      </CardContent>
    </Card>
  );
}
