"use client";

import { useCallback, useRef, useState } from "react";
import { toPng } from "html-to-image";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { toast } from "sonner";
import { Download } from "lucide-react";

export function TrustShareCard({
  open,
  onOpenChange,
  username,
  displayScore,
  chainsLabel,
  rankLabel,
}: {
  open: boolean;
  onOpenChange: (o: boolean) => void;
  username: string;
  displayScore: number;
  chainsLabel: string;
  rankLabel: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [busy, setBusy] = useState(false);

  const download = useCallback(async () => {
    if (!ref.current) return;
    setBusy(true);
    try {
      const dataUrl = await toPng(ref.current, { pixelRatio: 2, cacheBust: true });
      const a = document.createElement("a");
      a.href = dataUrl;
      a.download = `trustoshi-${username}.png`;
      a.click();
      toast.success("Card saved");
    } catch {
      toast.error("Could not render image");
    } finally {
      setBusy(false);
    }
  }, [username]);

  const share = useCallback(async () => {
    const text = `Trustoshi · @${username} — Trust score ${displayScore}/1000 · ${chainsLabel} · ${rankLabel}`;
    try {
      if (navigator.share) {
        await navigator.share({ title: "Trustoshi reputation", text });
        toast.success("Shared");
      } else {
        await navigator.clipboard.writeText(text);
        toast.success("Copied to clipboard");
      }
    } catch {
      toast.message("Share cancelled");
    }
  }, [username, displayScore, chainsLabel, rankLabel]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="border-neutral-800 bg-neutral-950 sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Trust share card</DialogTitle>
          <DialogDescription>Export or share your reputation snapshot.</DialogDescription>
        </DialogHeader>
        <div className="flex flex-col items-center gap-4 py-2">
          <div
            ref={ref}
            className="w-full max-w-[320px] rounded-2xl border border-bitcoin/40 bg-gradient-to-br from-neutral-900 via-neutral-950 to-black p-6 text-center shadow-[0_0_48px_-12px_rgba(247,147,26,0.35)]"
          >
            <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-bitcoin">Trustoshi</p>
            <p className="mt-2 font-heading text-2xl font-bold text-white">@{username}</p>
            <p className="mt-4 text-xs text-gray-500">Trust score</p>
            <p className="font-heading text-4xl font-bold text-bitcoin">{displayScore}</p>
            <p className="text-sm text-gray-400">/ 1000</p>
            <p className="mt-4 text-xs text-gray-500">Chains</p>
            <p className="text-sm font-medium text-gray-200">{chainsLabel}</p>
            <p className="mt-3 text-xs text-base-soft">{rankLabel}</p>
          </div>
          <div className="flex w-full flex-wrap justify-center gap-2">
            <Button type="button" variant="primary" size="sm" onClick={share}>
              Share / copy
            </Button>
            <Button type="button" variant="outlineStrong" size="sm" disabled={busy} onClick={download}>
              <Download className="mr-1.5 size-4" />
              Download PNG
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
