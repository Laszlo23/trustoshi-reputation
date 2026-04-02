"use client";

import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { connectWallet, shortenAddress, type WalletKind } from "@/lib/wallets";
import { Wallet } from "lucide-react";
import { BitcoinGlyph } from "@/components/trustoshi/CryptoGlyphs";
import { cn } from "@/lib/utils";

const STORAGE_KEY = "trustoshi_wallet";

export function useWalletAddress(): [string | null, (addr: string | null) => void] {
  const [addr, setAddr] = useState<string | null>(null);
  useEffect(() => {
    if (typeof window === "undefined") return;
    setAddr(window.localStorage.getItem(STORAGE_KEY));
  }, []);
  const persist = useCallback((a: string | null) => {
    setAddr(a);
    if (typeof window === "undefined") return;
    if (a) window.localStorage.setItem(STORAGE_KEY, a);
    else window.localStorage.removeItem(STORAGE_KEY);
  }, []);
  return [addr, persist];
}

async function upsertSession(address: string) {
  await fetch("/api/wallet/session", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ address }),
  });
}

export function WalletConnectBar({
  compact,
  stacked,
  railCollapsed,
}: {
  compact?: boolean;
  /** Vertical stack for narrow sidebar */
  stacked?: boolean;
  /** Icon-first layout for collapsed desktop rail (~72px) */
  railCollapsed?: boolean;
}) {
  const [address, setAddress] = useWalletAddress();
  const [busy, setBusy] = useState(false);

  const onConnect = async (kind: WalletKind) => {
    setBusy(true);
    try {
      const { address: addr } = await connectWallet(kind);
      setAddress(addr);
      await upsertSession(addr);
      toast.success("Wallet connected");
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Connection failed");
    } finally {
      setBusy(false);
    }
  };

  const disconnect = () => {
    setAddress(null);
    toast.message("Disconnected");
  };

  if (address) {
    if (railCollapsed && stacked) {
      return (
        <div className="flex w-full flex-col items-center gap-1">
          <div
            className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-emerald-500/40 bg-emerald-500/10 shadow-[0_0_0_1px_rgba(16,185,129,0.08)]"
            title={address}
          >
            <BitcoinGlyph className="size-5" />
            <span className="absolute right-1 top-1 h-1.5 w-1.5 rounded-full bg-emerald-400 ring-2 ring-[#121218]" />
          </div>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="h-6 min-h-6 px-1 text-[10px] text-[#9ca3af] hover:text-[#f5f5f5]"
            onClick={disconnect}
          >
            Out
          </Button>
        </div>
      );
    }
    return (
      <div
        className={
          stacked ? "flex w-full flex-col items-stretch gap-2" : "flex flex-wrap items-center gap-2"
        }
      >
        <span
          className={cn(
            "inline-flex items-center gap-2 rounded-lg border border-emerald-500/35 bg-emerald-500/5 px-2.5 py-1.5 font-mono text-xs text-neutral-200",
            stacked && "justify-center"
          )}
          title="Bitcoin wallet connected"
        >
          <span className="relative flex h-2 w-2 shrink-0">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/70 opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          <BitcoinGlyph className="size-3.5" />
          <span className="text-muted-foreground">{shortenAddress(address)}</span>
        </span>
        <Button type="button" variant="outlineStrong" size="sm" onClick={disconnect}>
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
        disabled={busy}
        onClick={() => onConnect("xverse")}
        className="h-10 w-10 shrink-0 rounded-xl border-bitcoin/45 bg-[#0d0d12] hover:bg-bitcoin/10"
        aria-label="Connect Bitcoin wallet"
        title="Connect Bitcoin"
      >
        <BitcoinGlyph className="size-5" />
      </Button>
    );
  }

  return (
    <div
      className={
        stacked
          ? "flex w-full flex-col items-stretch gap-2"
          : "flex flex-wrap items-center gap-2"
      }
    >
      {!compact && (
        <>
          <Button
            type="button"
            variant="outlineStrong"
            size="sm"
            disabled={busy}
            onClick={() => onConnect("xverse")}
            className="border-bitcoin/40 text-foreground hover:bg-bitcoin/10"
          >
            Xverse
          </Button>
          <Button
            type="button"
            variant="outlineStrong"
            size="sm"
            disabled={busy}
            onClick={() => onConnect("unisat")}
            className="border-bitcoin/40 text-foreground hover:bg-bitcoin/10"
          >
            UniSat
          </Button>
        </>
      )}
      <Button
        type="button"
        variant="primary"
        size="sm"
        disabled={busy}
        onClick={() => onConnect("xverse")}
        className="gap-1.5"
      >
        <Wallet className="size-4" aria-hidden />
        {compact ? "Connect" : "Connect Wallet"}
      </Button>
    </div>
  );
}
