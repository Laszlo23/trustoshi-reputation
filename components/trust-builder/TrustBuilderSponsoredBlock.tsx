"use client";

import Link from "next/link";
import type { SponsoredTrustTask } from "@/lib/trust-builder/types";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { Megaphone } from "lucide-react";

export function TrustBuilderSponsoredBlock({ tasks }: { tasks: SponsoredTrustTask[] }) {
  if (tasks.length === 0) return null;

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <Megaphone className="size-4 text-base-soft" aria-hidden />
        <h2 className="font-heading text-lg font-semibold text-neutral-100">Sponsored trust tasks</h2>
        <Badge variant="outline" className="border-base/35 text-[10px] text-base-soft">
          Partners
        </Badge>
      </div>
      <p className="text-sm text-gray-500">
        Extra rep from partner-funded missions. Rules and payouts are disclosed per task; Trustoshi validates completion
        criteria.
      </p>
      <div className="grid gap-4 md:grid-cols-2">
        {tasks.map((t) => (
          <Card
            key={t.id}
            className="border-base/20 bg-gradient-to-b from-neutral-950/90 to-neutral-950/50"
          >
            <CardHeader className="space-y-2 pb-2">
              <div className="flex flex-wrap items-center gap-2">
                <CardTitle className="text-base text-neutral-100">{t.title}</CardTitle>
                <Badge variant="outline" className="text-[10px] text-amber-200/80">
                  +{t.bonusRep} rep
                </Badge>
              </div>
              <Link
                href={t.sponsorUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-fit text-xs font-medium text-base-soft hover:underline"
              >
                {t.sponsorName}
              </Link>
            </CardHeader>
            <CardContent className="space-y-3 text-sm text-gray-400">
              <p>{t.description}</p>
              <p className="text-[11px] text-gray-500">{t.disclosure}</p>
              <Link
                href={t.ctaUrl}
                target={t.ctaUrl.startsWith("http") ? "_blank" : undefined}
                rel={t.ctaUrl.startsWith("http") ? "noopener noreferrer" : undefined}
                className={cn(buttonVariants({ variant: "outlineStrong", size: "sm" }), "w-full justify-center")}
              >
                {t.ctaLabel}
              </Link>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
