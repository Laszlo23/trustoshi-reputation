"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export function RepGlow({
  score,
  className,
  size = "lg",
}: {
  score: number;
  className?: string;
  size?: "sm" | "md" | "lg";
}) {
  const dims = size === "lg" ? "h-28 w-28" : size === "md" ? "h-20 w-20" : "h-14 w-14";
  const textSize = size === "lg" ? "text-2xl" : size === "md" ? "text-xl" : "text-base";
  return (
    <div className={cn("relative flex items-center justify-center", dims, className)}>
      <motion.div
        className="absolute inset-0 rounded-full border-2 border-bitcoin/50"
        style={{
          background:
            "conic-gradient(from 0deg, rgba(247,147,26,0.15), rgba(247,147,26,0.85), rgba(255,215,0,0.2), rgba(247,147,26,0.15))",
        }}
        animate={{ rotate: 360 }}
        transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
      />
      <div
        className={cn(
          "relative z-10 flex h-[78%] w-[78%] items-center justify-center rounded-full bg-background/90 font-heading font-bold text-foreground glow-orange",
          textSize
        )}
      >
        {score.toLocaleString()}
      </div>
    </div>
  );
}
