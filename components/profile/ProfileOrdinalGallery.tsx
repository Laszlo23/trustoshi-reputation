"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const PIECES = [
  {
    src: "/brand/nft1.jpg",
    title: "Witness Zero",
    tagline: "The first signal burned into sats — where reputation meets permanence.",
  },
  {
    src: "/brand/nft2.jpg",
    title: "Halving Halo",
    tagline: "Scarcity as art: the four-year drumbeat, frozen in amber light.",
  },
  {
    src: "/brand/nft3.jpg",
    title: "Taproot Crown",
    tagline: "Soft forks, hard proof — script paths lit like a coronation arc.",
  },
] as const;

export function ProfileOrdinalGallery({ className }: { className?: string }) {
  const reduce = useReducedMotion();

  return (
    <Card className={cn("overflow-hidden border-bitcoin/20 bg-gradient-to-b from-[#141208]/90 to-card", className)}>
      <CardHeader className="space-y-2 pb-2">
        <div className="flex flex-wrap items-center gap-2">
          <Badge
            variant="outline"
            className="border-amber-500/40 bg-amber-500/5 text-[10px] font-semibold uppercase tracking-[0.18em] text-amber-200/90"
          >
            Ordinal lore
          </Badge>
        </div>
        <CardTitle className="font-heading text-xl tracking-tight text-foreground sm:text-2xl">
          Inscribed triptych
        </CardTitle>
        <p className="text-sm leading-relaxed text-muted-foreground">
          Three chain-bound pieces from the Trustoshi gallery — each frame nods to Bitcoin permanence and the culture
          of provable identity.
        </p>
      </CardHeader>
      <CardContent className="grid gap-5 pt-2 sm:grid-cols-3">
        {PIECES.map((piece, i) => (
          <motion.figure
            key={piece.src}
            initial={reduce ? false : { opacity: 0, y: 10 }}
            whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ delay: i * 0.08, type: "spring", stiffness: 320, damping: 26 }}
            className={cn(
              "group flex flex-col overflow-hidden rounded-xl border border-[#2a2415]/80 bg-[#0c0c0f] shadow-[0_0_0_1px_rgba(247,147,26,0.06),inset_0_1px_0_0_rgba(255,255,255,0.03)]",
              "transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:border-bitcoin/35 hover:shadow-[0_20px_50px_-28px_rgba(247,147,26,0.35)]"
            )}
          >
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-black/50">
              <Image
                src={piece.src}
                alt=""
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 33vw, 280px"
                priority={i === 0}
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-amber-500/[0.07]"
                aria-hidden
              />
              <span className="absolute left-2 top-2 rounded-md border border-white/10 bg-black/45 px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-amber-100/90 backdrop-blur-sm">
                #{i + 1}
              </span>
            </div>
            <figcaption className="space-y-1.5 p-3.5">
              <h3 className="font-heading text-base font-semibold leading-tight text-foreground">{piece.title}</h3>
              <p className="text-xs leading-relaxed text-muted-foreground">{piece.tagline}</p>
            </figcaption>
          </motion.figure>
        ))}
      </CardContent>
    </Card>
  );
}
