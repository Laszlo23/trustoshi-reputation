"use client";

import { useCallback, useEffect, useState } from "react";
import { connect, disconnect, getLocalStorage, isConnected } from "@stacks/connect";
import { Button } from "@/components/ui/button";
import { stacksNetworkName } from "@/lib/stacks/env";
import { cn } from "@/lib/utils";
import { Layers } from "lucide-react";
import { toast } from "sonner";

function pickStxAddress(): string | null {
  const data = getLocalStorage();
  const stx = data?.addresses?.stx?.[0];
  return stx?.address ?? null;
}

function shorten(addr: string, n = 5) {
  if (addr.length <= n * 2) return addr;
  return `${addr.slice(0, n)}…${addr.slice(-n)}`;
}

export function StacksConnectBar({
  compact,
  stacked,
  railCollapsed,
  className,
}: {
  compact?: boolean;
  stacked?: boolean;
  railCollapsed?: boolean;
  className?: string;
}) {
  const [stx, setStx] = useState<string | null>(null);
  const wcId = process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID;

  const refresh = useCallback(() => {
    if (isConnected()) {
      setStx(pickStxAddress());
    } else {
      setStx(null);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const onConnect = async () => {
    try {
      const res = await connect({
        network: stacksNetworkName,
        ...(wcId ? { walletConnect: { projectId: wcId } } : {}),
      });
      const fromSession =
        res.addresses.find((a) => a.symbol === "STX")?.address ??
        res.addresses.find((a) => /^S[PM]/i.test(a.address))?.address ??
        pickStxAddress();
      setStx(fromSession);
      toast.success(`Stacks connected (${stacksNetworkName})`);
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Stacks connection failed");
    }
  };

  const onDisconnect = () => {
    disconnect();
    setStx(null);
    toast.message("Stacks disconnected");
  };

  if (stx) {
    if (railCollapsed && stacked) {
      return (
        <div className={cn("flex w-full flex-col items-center gap-1", className)}>
          <div
            className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-violet-500/45 bg-violet-500/10 shadow-[0_0_0_1px_rgba(139,92,246,0.12)]"
            title={stx}
          >
            <Layers className="size-5 text-violet-200" aria-hidden />
            <span className="absolute right-1 top-1 h-1.5 w-1.5 rounded-full bg-violet-400 ring-2 ring-[#121218]" />
          </div>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="h-6 min-h-6 px-1 text-[10px] text-[#9ca3af] hover:text-[#f5f5f5]"
            onClick={onDisconnect}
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
        <span
          className={cn(
            "inline-flex items-center gap-2 rounded-lg border border-violet-500/35 bg-violet-500/10 px-2.5 py-1.5 font-mono text-xs text-violet-200",
            stacked && "justify-center"
          )}
          title="Stacks (STX) address"
        >
          <Layers className="size-3.5 shrink-0 text-violet-300" aria-hidden />
          {shorten(stx)}
        </span>
        <Button type="button" variant="outlineStrong" size="sm" onClick={onDisconnect}>
          Disconnect
        </Button>
      </div>
    );
  }

  if (railCollapsed && stacked) {
    return (
      <Button
        type="button"
        variant="outlineStrong"
        size="icon"
        onClick={onConnect}
        className={cn(
          "h-10 w-10 shrink-0 rounded-xl border-violet-500/45 bg-[#0d0d12] text-violet-200 hover:bg-violet-500/10",
          className
        )}
        aria-label={`Connect Stacks (${stacksNetworkName})`}
        title={`Stacks · ${stacksNetworkName}`}
      >
        <Layers className="size-5" aria-hidden />
      </Button>
    );
  }

  return (
    <div
      className={cn(
        stacked ? "flex w-full flex-col items-stretch gap-2" : "flex flex-wrap items-center gap-2",
        className
      )}
    >
      <Button
        type="button"
        variant="outlineStrong"
        size="sm"
        onClick={onConnect}
        className={cn(
          "gap-1.5 border-violet-500/40 text-violet-200 hover:border-violet-400/55 hover:bg-violet-500/10",
          compact && "w-full"
        )}
      >
        <Layers className="size-4" aria-hidden />
        {compact ? "Stacks" : `Stacks (${stacksNetworkName})`}
      </Button>
    </div>
  );
}
