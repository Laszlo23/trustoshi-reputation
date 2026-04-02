"use client";

import type { ActivityEvent } from "@/lib/profile/types";
import { Badge } from "@/components/ui/badge";

function fmt(d: string) {
  try {
    return new Intl.DateTimeFormat("en", { month: "short", day: "numeric", year: "numeric" }).format(
      new Date(d)
    );
  } catch {
    return d;
  }
}

export function ActivityTimeline({ events }: { events: ActivityEvent[] }) {
  if (events.length === 0) {
    return <p className="text-sm text-muted-foreground">No activity yet.</p>;
  }

  return (
    <ul className="space-y-0">
      {events.slice(0, 25).map((e) => (
        <li key={e.id} className="flex gap-4 border-l-2 border-bitcoin/30 py-3 pl-4 first:pt-0">
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <time className="text-xs text-muted-foreground">
                {fmt(e.at)}
              </time>
              {e.kind === "sample" && (
                <Badge variant="outline" className="text-[10px] text-amber-200/80">
                  Sample
                </Badge>
              )}
              {e.kind === "chain" && (
                <Badge variant="outline" className="border-bitcoin/40 text-[10px] text-bitcoin/90">
                  Bitcoin L1
                </Badge>
              )}
            </div>
            <p className="mt-1 font-medium text-foreground">{e.title}</p>
            {e.detail && <p className="mt-0.5 text-sm text-muted-foreground">{e.detail}</p>}
            {e.kind === "chain" && e.txid && (
              <p className="mt-2 break-all font-mono text-[11px] text-bitcoin/80">{e.txid}</p>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}
