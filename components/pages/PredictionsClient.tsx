"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useWalletAddress } from "@/components/trustoshi/WalletConnect";
import { BaseRewardsPanel } from "@/components/trustoshi/BaseRewardsPanel";
import { toast } from "sonner";
import { Coins } from "lucide-react";

type Prediction = {
  id: string;
  statement: string;
  category: string;
  resolvedOutcome: string;
  createdAt: string;
  stakeTotalWei: string;
  stakeEthFormatted: string;
  user: { username: string; id: string };
};

export function PredictionsClient() {
  const [address] = useWalletAddress();
  const [predictions, setPredictions] = useState<Prediction[]>([]);
  const [statement, setStatement] = useState("");
  const [category, setCategory] = useState("Macro");
  const [stakeAmount, setStakeAmount] = useState("0.01");
  const [stakingId, setStakingId] = useState<string | null>(null);

  const load = () => {
    fetch("/api/predictions")
      .then((r) => r.json())
      .then((d) => setPredictions(d.predictions ?? []));
  };

  useEffect(() => {
    load();
  }, []);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!address) {
      toast.error("Connect a wallet first");
      return;
    }
    const res = await fetch("/api/predictions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ statement, category, walletAddress: address }),
    });
    const data = await res.json();
    if (!res.ok) {
      toast.error(data.error ?? "Failed");
      return;
    }
    toast.success("Prediction recorded · timestamped for Ordinal eligibility");
    setStatement("");
    load();
  }

  async function stakePrediction(predictionId: string) {
    const res = await fetch(`/api/predictions/${predictionId}/stake`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ amountEth: stakeAmount }),
    });
    const data = await res.json();
    if (!res.ok) {
      toast.error(data.error ?? "Stake failed");
      return;
    }
    toast.success(`Base pool +${stakeAmount} ETH (in-app ledger) · on-chain with vault`);
    setStakingId(null);
    load();
  }

  const poolPct = (p: Prediction) => {
    const v = Number.parseFloat(p.stakeEthFormatted || "0");
    const cap = 12;
    return Math.min(100, Math.round((v / cap) * 100));
  };

  return (
    <div className="space-y-10">
      <div>
        <h1 className="ds-h1">Prediction markets</h1>
        <p className="ds-body mt-2 max-w-2xl">
          Timestamped calls; stake on Base behind predictors while Bitcoin Ordinals immortalize the best resolved
          signals.
        </p>
      </div>

      <Card className="max-w-xl">
        <CardHeader>
          <CardTitle className="text-lg">Make a prediction</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={submit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="statement">Statement</Label>
              <Input
                id="statement"
                value={statement}
                onChange={(e) => setStatement(e.target.value)}
                placeholder="Bitcoin ETF inflows will exceed $2B this week."
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="category">Category</Label>
              <Input
                id="category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                placeholder="ETF, Price, Tech..."
              />
            </div>
            <Button type="submit" variant="primary" disabled={!address}>
              Submit prediction
            </Button>
            {!address && <p className="text-xs text-muted-foreground">Wallet required.</p>}
          </form>
        </CardContent>
      </Card>

      <div className="space-y-4">
        <h2 className="ds-h2">Live boards</h2>
        <div className="grid gap-4">
          {predictions.map((p) => (
            <motion.div key={p.id} layout initial={{ opacity: 0.9 }} animate={{ opacity: 1 }}>
              <Card>
                <CardContent className="space-y-4 py-4">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <p className="font-medium">{p.statement}</p>
                      <p className="text-sm text-muted-foreground">
                        @{p.user.username} · {new Date(p.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="outline">{p.category}</Badge>
                      <Badge
                        variant={
                          p.resolvedOutcome === "correct"
                            ? "default"
                            : p.resolvedOutcome === "pending"
                              ? "secondary"
                              : "outline"
                        }
                      >
                        {p.resolvedOutcome}
                      </Badge>
                    </div>
                  </div>
                  <div>
                    <div className="mb-1 flex justify-between text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Coins className="size-3 text-[#93b4ff]" />
                        Base pool depth
                      </span>
                      <span className="font-mono text-foreground">{p.stakeEthFormatted} ETH</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-muted">
                      <motion.div
                        className="h-full rounded-full bg-gradient-to-r from-[#0052FF] to-bitcoin"
                        initial={{ width: 0 }}
                        animate={{ width: `${poolPct(p)}%` }}
                        transition={{ type: "spring", stiffness: 120, damping: 18 }}
                      />
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Dialog
                      open={stakingId === p.id}
                      onOpenChange={(open) => setStakingId(open ? p.id : null)}
                    >
                      <Button
                        size="sm"
                        variant="outlineStrong"
                        className="border-base/45 text-base-soft hover:bg-base-muted"
                        type="button"
                        onClick={() => setStakingId(p.id)}
                      >
                        Stake on predictor
                      </Button>
                      <DialogContent className="border-border bg-card">
                        <DialogHeader>
                          <DialogTitle>Stake behind @{p.user.username}</DialogTitle>
                        </DialogHeader>
                        <div className="space-y-3 py-2">
                          <Label htmlFor="stake">Amount (ETH)</Label>
                          <Input
                            id="stake"
                            value={stakeAmount}
                            onChange={(e) => setStakeAmount(e.target.value)}
                            className="font-mono"
                          />
                          <Button
                            variant="outlineStrong"
                            className="w-full border-base/55 bg-base text-white hover:bg-base/90 hover:text-white"
                            onClick={() => stakePrediction(p.id)}
                          >
                            Add to in-app pool
                          </Button>
                          <BaseRewardsPanel predictorUserId={p.user.id} predictionId={p.id} />
                        </div>
                      </DialogContent>
                    </Dialog>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
