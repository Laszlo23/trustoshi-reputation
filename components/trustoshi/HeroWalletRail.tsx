"use client";

import { WalletConnectBar } from "@/components/trustoshi/WalletConnect";
import { BaseConnectBar } from "@/components/trustoshi/BaseConnectBar";
import { StacksConnectBar } from "@/components/trustoshi/StacksConnectBar";
import { stakeContractAddress } from "@/lib/wagmi-config";
import {
  hasStacksReputationContract,
  hasStacksVaultContract,
  stacksNetworkName,
} from "@/lib/stacks/env";
import { cn } from "@/lib/utils";
import { Bitcoin, Layers } from "lucide-react";
import { BaseGlyph } from "@/components/trustoshi/CryptoGlyphs";

/** Hero / landing: Bitcoin (Ordinals) + Stacks (Clarity) + Base (EVM) in one rail */
export function HeroWalletRail({ className }: { className?: string }) {
  const baseStake = Boolean(stakeContractAddress);
  const stacksRep = hasStacksReputationContract();
  const stacksV = hasStacksVaultContract();

  return (
    <div
      className={cn(
        "rounded-2xl border border-neutral-800/90 bg-neutral-950/70 p-4 shadow-[0_20px_60px_-40px_rgba(0,0,0,0.9)] backdrop-blur-sm md:p-5",
        className
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/60 pb-3">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gray-500">
          Connect the stack
        </p>
        <span className="text-[10px] text-muted-foreground">
          Bitcoin · Stacks ({stacksNetworkName}) · Base
        </span>
      </div>
      <div className="mt-4 grid gap-4 sm:grid-cols-3">
        <div className="space-y-2 rounded-xl border border-border/50 bg-neutral-900/40 p-3">
          <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-bitcoin">
            <Bitcoin className="size-3.5" aria-hidden />
            Bitcoin
          </p>
          <p className="text-[11px] text-muted-foreground">Ordinals & payment addresses</p>
          <WalletConnectBar stacked />
        </div>
        <div className="space-y-2 rounded-xl border border-border/50 bg-neutral-900/40 p-3">
          <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-violet-300">
            <Layers className="size-3.5" aria-hidden />
            Stacks
          </p>
          <p className="text-[11px] text-muted-foreground">STX & Clarity contracts</p>
          <StacksConnectBar stacked />
        </div>
        <div className="space-y-2 rounded-xl border border-border/50 bg-neutral-900/40 p-3">
          <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-base-soft">
            <span className="flex size-3.5 shrink-0 items-center justify-center rounded-full bg-[#0052FF]/20 ring-1 ring-[#0052FF]/35">
              <BaseGlyph className="size-2.5" />
            </span>
            Base
          </p>
          <p className="text-[11px] text-muted-foreground">Rewards & stake vault (EVM)</p>
          <BaseConnectBar stacked className="w-full min-w-0" />
        </div>
      </div>
      <p className="mt-4 text-center text-[10px] leading-relaxed text-muted-foreground">
        Contracts: Base stake{" "}
        <span className={baseStake ? "text-emerald-400/90" : "text-amber-400/90"}>
          {baseStake ? "configured" : "set NEXT_PUBLIC_TRUST_STAKE_CONTRACT"}
        </span>
        {" · "}
        Stacks reputation{" "}
        <span className={stacksRep ? "text-emerald-400/90" : "text-muted-foreground"}>
          {stacksRep ? "configured" : "optional env"}
        </span>
        {" · "}
        Stacks vault{" "}
        <span className={stacksV ? "text-emerald-400/90" : "text-muted-foreground"}>
          {stacksV ? "configured" : "optional env"}
        </span>
      </p>
    </div>
  );
}
