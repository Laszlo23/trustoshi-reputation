"use client";

import { useAccount, useConnect, useDisconnect, useChainId, useSwitchChain } from "wagmi";
import { baseSepolia } from "wagmi/chains";
import { Button } from "@/components/ui/button";
import { BaseGlyph } from "@/components/trustoshi/CryptoGlyphs";
import { cn } from "@/lib/utils";

export function BaseConnectBar({
  className,
  railCollapsed,
  stacked,
  compact,
}: {
  className?: string;
  railCollapsed?: boolean;
  stacked?: boolean;
  /** Full-width row in expanded sidebar / hero columns (matches Wallet + Stacks) */
  compact?: boolean;
}) {
  const { address, isConnected } = useAccount();
  const { connect, connectors, isPending } = useConnect();
  const { disconnect } = useDisconnect();
  const chainId = useChainId();
  const { switchChain, isPending: switching } = useSwitchChain();

  const primary = connectors[0];

  if (!isConnected || !address) {
    if (railCollapsed && stacked) {
      return (
        <Button
          type="button"
          variant="outlineStrong"
          size="icon"
          disabled={isPending || !primary}
          className={cn(
            className,
            "!h-10 !w-10 shrink-0 rounded-xl border-base/50 bg-[#0d0d12] text-base-soft hover:bg-base-muted"
          )}
          aria-label="Connect Base"
          title="Base"
          onClick={() => primary && connect({ connector: primary })}
        >
          <BaseGlyph className="size-5" />
        </Button>
      );
    }
    return (
      <div
        className={cn(
          stacked ? "flex w-full min-w-0 flex-col items-stretch gap-2" : "flex flex-wrap items-center gap-2",
          className
        )}
      >
        <Button
          type="button"
          variant="outlineStrong"
          size="sm"
          disabled={isPending || !primary}
          className={cn(
            "gap-1.5 border-base/45 text-base-soft hover:border-base/60 hover:bg-base-muted",
            compact && "w-full justify-center"
          )}
          onClick={() => primary && connect({ connector: primary })}
        >
          <BaseGlyph className="size-4" />
          {isPending ? "Base…" : "Base"}
        </Button>
      </div>
    );
  }

  const short = `${address.slice(0, 4)}…${address.slice(-4)}`;
  const wrongChain = chainId !== baseSepolia.id;

  if (railCollapsed && stacked) {
    return (
      <div className={cn("flex flex-col items-center gap-1", className)}>
        {wrongChain ? (
          <Button
            type="button"
            size="icon"
            variant="outlineStrong"
            disabled={switching}
            className="!h-10 !w-10 shrink-0 rounded-xl border-amber-500/50 bg-amber-500/10 text-amber-200"
            title="Switch to Base Sepolia"
            onClick={() => switchChain({ chainId: baseSepolia.id })}
          >
            <BaseGlyph className="size-5" />
          </Button>
        ) : (
          <div
            className="relative flex !h-10 !w-10 shrink-0 items-center justify-center rounded-xl border border-base/45 bg-base-muted shadow-[0_0_0_1px_rgba(0,102,255,0.08)]"
            title={address}
          >
            <BaseGlyph className="size-5" />
            <span className="absolute right-1 top-1 h-1.5 w-1.5 rounded-full bg-base-soft ring-2 ring-[#121218]" />
          </div>
        )}
        <Button
          type="button"
          variant="ghost"
          size="sm"
          className="h-6 min-h-6 px-1 text-[10px] text-[#9ca3af] hover:text-[#f5f5f5]"
          onClick={() => disconnect()}
        >
          Out
        </Button>
      </div>
    );
  }

  return (
    <div
      className={cn(
        stacked ? "flex w-full flex-col items-stretch gap-2" : "flex flex-wrap items-center gap-2",
        className
      )}
    >
      {wrongChain && (
        <Button
          type="button"
          size="sm"
          variant="outlineStrong"
          disabled={switching}
          className={cn(
            "gap-1.5 border-base/40 text-base-soft hover:bg-base-muted",
            compact && "w-full justify-center"
          )}
          onClick={() => switchChain({ chainId: baseSepolia.id })}
        >
          <BaseGlyph className="size-4" />
          {switching ? "…" : "Base Sepolia"}
        </Button>
      )}
      <span
        className={cn(
          "inline-flex items-center gap-2 rounded-lg border border-base/35 bg-base-muted px-2.5 py-1.5 font-mono text-xs text-base-soft",
          stacked && "justify-center"
        )}
        title={address}
      >
        <BaseGlyph className="size-3.5 shrink-0" />
        {short}
      </span>
      <Button type="button" variant="outlineStrong" size="sm" onClick={() => disconnect()}>
        Disconnect
      </Button>
    </div>
  );
}
