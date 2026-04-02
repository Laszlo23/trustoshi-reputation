"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Cta = { href: string; label: string; variant?: "primary" | "outlineStrong" };

type ParallaxVideoCtaBandProps = {
  src: string;
  /** When true, background drifts the opposite way for variety between the two clips */
  invertParallax: boolean;
  eyebrow: string;
  title: string;
  description: string;
  primary: Cta;
  secondary: Cta;
  className?: string;
};

/**
 * Full-bleed looping video with scroll parallax + overlay CTAs.
 * Add `video1.mp4` and `video2.mp4` to `/public`.
 */
function ParallaxVideoCtaBand({
  src,
  invertParallax,
  eyebrow,
  title,
  description,
  primary,
  secondary,
  className,
}: ParallaxVideoCtaBandProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const reduceMotion = useReducedMotion();
  const inView = useInView(sectionRef, { amount: 0.25, margin: "0px 0px -10% 0px" });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const yFrom = invertParallax ? "14%" : "-18%";
  const yTo = invertParallax ? "-14%" : "18%";
  const bgY = useTransform(scrollYProgress, [0, 1], [yFrom, yTo]);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    if (inView) {
      void v.play().catch(() => {
        /* autoplay policies */
      });
    } else {
      v.pause();
    }
  }, [inView]);

  return (
    <section
      ref={sectionRef}
      className={cn(
        "relative min-h-[min(520px,82svh)] overflow-hidden border-y border-neutral-800/90",
        className
      )}
      aria-label={title}
    >
      {/* Parallax video layer — larger than viewport so translation never shows edges */}
      <motion.div
        className="pointer-events-none absolute inset-0 scale-[1.22] will-change-transform"
        style={{ y: reduceMotion ? 0 : bgY }}
        aria-hidden
      >
        <video
          ref={videoRef}
          className="h-full w-full object-cover object-center"
          src={src}
          muted
          playsInline
          loop
          preload="metadata"
          aria-hidden
        />
      </motion.div>

      {/* Readability + brand tint */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0b0b0f]/88 via-[#0b0b0f]/55 to-[#0b0b0f]/90"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_90%_70%_at_50%_40%,rgba(247,147,26,0.12),transparent_55%)]"
        aria-hidden
      />
      <div className="pointer-events-none absolute inset-0 bg-[#0052ff]/[0.04]" aria-hidden />

      {/* Foreground CTA — no parallax so it feels “in front” of the moving plate */}
      <div className="relative z-10 mx-auto flex min-h-[min(520px,82svh)] max-w-3xl flex-col items-center justify-center px-8 py-16 text-center md:py-20">
        <motion.p
          className="text-xs font-semibold uppercase tracking-[0.22em] text-bitcoin/90"
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.4 }}
        >
          {eyebrow}
        </motion.p>
        <motion.h2
          className="mt-4 font-heading text-3xl font-semibold tracking-tight text-neutral-50 md:text-4xl"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.45, delay: 0.05 }}
        >
          {title}
        </motion.h2>
        <motion.p
          className="mt-4 max-w-xl text-base leading-relaxed text-gray-300 md:text-lg"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.45, delay: 0.1 }}
        >
          {description}
        </motion.p>
        <motion.div
          className="mt-10 flex flex-wrap items-center justify-center gap-3"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.45, delay: 0.15 }}
        >
          <Link
            href={primary.href}
            className={cn(
              buttonVariants({
                variant: primary.variant ?? "primary",
                size: "lg",
              })
            )}
          >
            {primary.label}
          </Link>
          <Link
            href={secondary.href}
            className={cn(
              buttonVariants({
                variant: secondary.variant ?? "outlineStrong",
                size: "lg",
              }),
              secondary.href.startsWith("/dashboard#") &&
                "border-base/45 text-base-soft hover:border-base/60 hover:bg-base-muted"
            )}
          >
            {secondary.label}
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

type ParallaxVideoShowcaseProps = {
  className?: string;
};

export function ParallaxVideoShowcase({ className }: ParallaxVideoShowcaseProps) {
  return (
    <div className={className}>
      <ParallaxVideoCtaBand
        src="/video1.mp4"
        invertParallax={false}
        eyebrow="Proof in motion"
        title="Reputation that doesn’t reset when a platform pivots"
        description="Your quests, predictions, and research compound into a profile anchored to Bitcoin—with Base for fast rewards and stakes."
        primary={{ href: "/leaderboard", label: "Explore leaderboard" }}
        secondary={{ href: "/tasks", label: "Claim quests" }}
      />
      <ParallaxVideoCtaBand
        src="/video2.mp4"
        invertParallax
        eyebrow="Rewards on Base"
        title="Earn for high-signal work—not for noise"
        description="Back predictors, complete missions, and grow a streak. The more you prove, the more the protocol can recognize you."
        primary={{ href: "/dashboard#base-stake", label: "Stake your trust" }}
        secondary={{ href: "/predictions", label: "Make predictions" }}
      />
    </div>
  );
}
