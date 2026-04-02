"use client";

import type { TrustFeedItem } from "@/lib/profile/types";
import { Badge } from "@/components/ui/badge";

function fmt(d: string) {
  try {
    return new Intl.DateTimeFormat("en", { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" }).format(
      new Date(d)
    );
  } catch {
    return d;
  }
}

export function TrustFeed({ items }: { items: TrustFeedItem[] }) {
  if (items.length === 0) {
    return <p className="text-sm text-muted-foreground">No trust pulses yet.</p>;
  }

  return (
    <ul className="space-y-3">
      {items.slice(0, 15).map((item) => (
        <li
          key={item.id}
          className="rounded-lg border border-border/60 bg-neutral-950/40 px-3 py-2.5 text-sm"
        >
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[10px] text-muted-foreground">{fmt(item.at)}</span>
            {item.kind === "sample" && (
              <Badge variant="outline" className="h-5 text-[9px] text-amber-200/80">
                Sample
              </Badge>
            )}
          </div>
          <p className="mt-1 text-foreground">{item.message}</p>
        </li>
      ))}
    </ul>
  );
}
