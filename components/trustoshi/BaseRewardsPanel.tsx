"use client";

import { useEffect, useState } from "react";
import { useAccount, useBalance, useChainId, useWriteContract, useWaitForTransactionReceipt } from "wagmi";
import { parseEther, keccak256, toBytes } from "viem";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { stakeContractAddress, trustStakeAbi } from "@/lib/contracts";
import { BaseConnectBar } from "@/components/trustoshi/BaseConnectBar";

type Props = {
  predictorUserId: string;
  predictionId: string;
  label?: string;
};

export function BaseRewardsPanel({
  predictorUserId,
  predictionId,
  label = "Stake behind predictor (Base)",
}: Props) {
  const { address, isConnected } = useAccount();
  const chainId = useChainId();
  const { data: bal } = useBalance({ address });
  const [amount, setAmount] = useState("0.001");
  const { writeContract, data: hash, isPending } = useWriteContract();
  const { isLoading: confirming, isSuccess } = useWaitForTransactionReceipt({ hash });

  const hasContract = Boolean(stakeContractAddress);

  useEffect(() => {
    if (isSuccess) toast.success("On-chain stake confirmed on Base");
  }, [isSuccess]);

  const onStake = () => {
    if (!hasContract || !stakeContractAddress) {
      toast.message("Demo mode", {
        description: "Deploy the stake vault and set NEXT_PUBLIC_TRUST_STAKE_CONTRACT. Use Predictions page to record stake in-app.",
      });
      return;
    }
    try {
      const v = parseEther(amount || "0");
      if (v <= BigInt(0)) {
        toast.error("Enter a positive ETH amount");
        return;
      }
      const ph = keccak256(toBytes(predictorUserId));
      const pid = keccak256(toBytes(predictionId));
      writeContract({
        address: stakeContractAddress,
        abi: trustStakeAbi,
        functionName: "stakeOnPredictor",
        args: [ph, pid],
        value: v,
        chainId,
      });
    } catch {
      toast.error("Invalid amount");
    }
  };

  return (
    <Card className="border-[#0052ff]/30">
      <CardHeader className="pb-2">
        <CardTitle className="flex flex-wrap items-center justify-between gap-2 text-sm font-medium">
          <span className="text-[#93b4ff]">{label}</span>
          <BaseConnectBar />
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3 text-xs text-muted-foreground">
        <p>
          Reputation proofs anchor to <strong className="text-bitcoin">Bitcoin Ordinals</strong>. Rewards and stakes
          settle fast on <strong className="text-[#93b4ff]">Base</strong>.
        </p>
        {isConnected && bal && (
          <p>
            Balance: <span className="font-mono text-foreground">{bal.formatted.slice(0, 12)}</span> {bal.symbol}
          </p>
        )}
        <div className="space-y-1">
          <Label htmlFor="stake-amt" className="text-xs">
            Amount (ETH)
          </Label>
          <Input
            id="stake-amt"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="h-8 font-mono text-xs"
          />
        </div>
        <Button
          type="button"
          size="sm"
          disabled={!isConnected || isPending || confirming}
          className="w-full bg-[#0052FF] text-white hover:bg-[#0052FF]/90"
          onClick={onStake}
        >
          {isPending || confirming ? "Confirming…" : hasContract ? "Stake on-chain" : "Stake (configure contract)"}
        </Button>
      </CardContent>
    </Card>
  );
}
