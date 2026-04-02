"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { IntelMetric } from "@/lib/profile/types";

export function BehaviorIntelPanel({ intel, useSample }: { intel: IntelMetric[]; useSample: boolean }) {
  return (
    <Card className="border-violet-500/20">
      <CardHeader className="pb-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <CardTitle className="text-base text-violet-200/95">Behavioral intelligence</CardTitle>
          <Badge variant="outline" className="border-violet-500/30 text-violet-200/80">
            Deterministic signals
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <p className="mb-3 text-xs text-muted-foreground">
          Derived from Trustoshi activity{useSample ? " + labeled demo rows" : ""} — not a black-box ML model.
        </p>
        <ul className="grid gap-2 sm:grid-cols-2">
          {intel.map((m) => (
            <li
              key={m.label}
              className="rounded-lg border border-border/60 bg-neutral-950/40 px-3 py-2.5 text-sm"
            >
              <p className="text-xs text-muted-foreground">{m.label}</p>
              <p className="mt-0.5 font-semibold text-foreground">{m.value}</p>
              {m.hint && <p className="mt-1 text-[10px] text-amber-200/70">{m.hint}</p>}
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
