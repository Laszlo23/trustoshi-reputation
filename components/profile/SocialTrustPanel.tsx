"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { ProfileViewModel } from "@/lib/profile/types";
import { Check, ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";
import { SocialGlyph } from "@/components/profile/social-glyphs";

export function SocialTrustPanel({
  social,
  useSample,
}: {
  social: ProfileViewModel["social"];
  useSample: boolean;
}) {
  const empty = social.links.length === 0 && social.trustedBy.length === 0;

  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-base">Social trust graph</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4 text-sm">
        {empty && !useSample && (
          <div className="rounded-lg border border-dashed border-border bg-muted/20 p-4 text-center text-muted-foreground">
            <p>Link Web3 socials — coming soon.</p>
            <Button type="button" variant="outlineStrong" size="sm" className="mt-3" disabled>
              Link accounts
            </Button>
          </div>
        )}

        {(social.links.length > 0 || useSample) && (
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-gray-500">Identities</p>
            <ul className="space-y-2">
              {(social.links.length > 0 ? social.links : []).map((l) => {
                const content = (
                  <>
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-border/60 bg-muted/30">
                      <SocialGlyph platform={l.platform} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="font-medium text-foreground">{l.platform}</span>
                      <span className="mt-0.5 flex items-center gap-2 text-xs text-muted-foreground">
                        {l.verified && <Check className="size-3.5 shrink-0 text-emerald-400" aria-hidden />}
                        {l.status}
                      </span>
                    </span>
                    {l.url ? (
                      <ExternalLink className="size-4 shrink-0 text-muted-foreground opacity-70" aria-hidden />
                    ) : null}
                  </>
                );

                if (l.url) {
                  return (
                    <li key={l.platform}>
                      <a
                        href={l.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={cn(
                          "flex items-center gap-3 rounded-md border border-border/50 px-3 py-2 transition-colors",
                          "hover:border-border hover:bg-muted/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        )}
                      >
                        {content}
                      </a>
                    </li>
                  );
                }

                return (
                  <li
                    key={l.platform}
                    className="flex items-center gap-3 rounded-md border border-border/50 px-3 py-2"
                  >
                    {content}
                  </li>
                );
              })}
            </ul>
          </div>
        )}

        {social.trustedBy.length > 0 && (
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-gray-500">Trusted by</p>
            <div className="flex flex-wrap gap-2">
              {social.trustedBy.map((t) => (
                <Badge
                  key={t.handle}
                  variant="outline"
                  className="border-bitcoin/30 font-normal"
                >
                  {t.handle}
                  {t.mutualScore != null && (
                    <span className="ml-1 text-[10px] text-muted-foreground">· {t.mutualScore} mutual</span>
                  )}
                </Badge>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
