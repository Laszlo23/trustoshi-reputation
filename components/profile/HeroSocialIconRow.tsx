"use client";

import type { SocialLinkRow } from "@/lib/profile/types";
import { SocialGlyph } from "@/components/profile/social-glyphs";
import { cn } from "@/lib/utils";

export function HeroSocialIconRow({
  links,
  className,
}: {
  links: SocialLinkRow[];
  className?: string;
}) {
  const withUrl = links.filter((l): l is SocialLinkRow & { url: string } => Boolean(l.url));
  if (withUrl.length === 0) return null;

  return (
    <div className={cn("mt-4", className)}>
      <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-gray-500">
        Social
      </p>
      <div className="flex flex-wrap justify-center gap-2 sm:justify-start">
        {withUrl.map((l) => (
          <a
            key={l.platform}
            href={l.url}
            target="_blank"
            rel="noopener noreferrer"
            title={`${l.platform} — ${l.status}`}
            aria-label={`Open ${l.platform}`}
            className={cn(
              "flex size-10 shrink-0 items-center justify-center rounded-xl border border-neutral-700/80 bg-neutral-900/60",
              "text-neutral-300 transition-colors hover:border-bitcoin/40 hover:bg-neutral-800/80 hover:text-bitcoin"
            )}
          >
            <SocialGlyph platform={l.platform} className="text-current" />
          </a>
        ))}
      </div>
    </div>
  );
}
