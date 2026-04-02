"use client";

import type { ProfileChainEvent } from "@/lib/profile/types";
import { Badge } from "@/components/ui/badge";
import { BitcoinGlyph } from "@/components/trustoshi/CryptoGlyphs";
import { ExternalLink } from "lucide-react";

function fmt(d: string) {
  try {
    return new Intl.DateTimeFormat("en", {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(d));
  } catch {
    return d;
  }
}

export function BitcoinChainLedger({ events }: { events: ProfileChainEvent[] }) {
  if (events.length === 0) {
    return (
      <p className="text-sm text-muted-foreground">
        No L1 anchors recorded yet — achievements and predictions can create inscription-ready proofs here.
      </p>
    );
  }

  return (
    <ul className="space-y-4">
      {events.map((ev) => (
        <li
          key={ev.id}
          className="rounded-xl border border-bitcoin/20 bg-gradient-to-br from-[#1a1408]/80 to-[#0d0e12] p-4 shadow-[inset_0_1px_0_0_rgba(247,147,26,0.06)]"
        >
          <div className="flex flex-wrap items-center gap-2">
            <BitcoinGlyph className="size-4 text-bitcoin" />
            <Badge variant="outline" className="border-bitcoin/35 font-mono text-[10px] uppercase text-bitcoin/90">
              {ev.kind.replace(/_/g, " ")}
            </Badge>
            <span className="text-xs text-muted-foreground">{fmt(ev.createdAt)}</span>
          </div>
          <p className="mt-2 font-medium text-foreground">{ev.title}</p>
          {ev.detail ? <p className="mt-1 text-sm text-muted-foreground">{ev.detail}</p> : null}
          <div className="mt-3 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
            <div className="min-w-0">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                Tx id (mainnet-style demo)
              </p>
              <a
                href={`https://mempool.space/tx/${ev.txid}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-0.5 inline-flex max-w-full items-center gap-1 break-all font-mono text-xs text-bitcoin/90 underline-offset-2 hover:text-bitcoin hover:underline"
              >
                {ev.txid}
                <ExternalLink className="size-3 shrink-0 opacity-70" aria-hidden />
              </a>
            </div>
            <p className="shrink-0 font-mono text-xs text-muted-foreground">
              Block {ev.blockHeight.toLocaleString()}
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
}
