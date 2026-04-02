"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useMemo } from "react";
import { cardSurface } from "@/components/ui/card";
import { cn } from "@/lib/utils";

/** Hero visual: floating identities → Bitcoin hub with animated edges */
export function HeroNetwork() {
  const reduce = useReducedMotion();
  const nodes = useMemo(
    () => [
      { id: "a", x: 10, y: 52, label: "You", r: 3.2 },
      { id: "b", x: 28, y: 24, label: "", r: 2.6 },
      { id: "c", x: 44, y: 58, label: "", r: 2.4 },
      { id: "s", x: 40, y: 36, label: "STX", r: 2.7 },
      { id: "d", x: 72, y: 38, label: "₿", r: 5.5 },
      { id: "e", x: 88, y: 22, label: "", r: 2.5 },
      { id: "f", x: 92, y: 64, label: "", r: 2.3 },
      { id: "g", x: 56, y: 18, label: "", r: 2.2 },
    ],
    []
  );
  const edges = [
    ["a", "b"],
    ["b", "d"],
    ["b", "s"],
    ["s", "d"],
    ["g", "d"],
    ["c", "d"],
    ["a", "c"],
    ["e", "d"],
    ["f", "d"],
    ["b", "g"],
  ];
  const pos = Object.fromEntries(nodes.map((n) => [n.id, n]));

  return (
    <div
      className={cn(
        "relative mx-auto aspect-[16/10] w-full max-w-xl overflow-hidden p-6 glow-gold-border transition-all duration-200 hover:border-orange-500/30 hover:shadow-lg",
        cardSurface
      )}
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_72%_32%,rgba(247,147,26,0.18),transparent_50%)]" />
      {!reduce && (
        <>
          <motion.div
            className="pointer-events-none absolute right-5 top-5 rounded-full border border-amber-500/35 bg-black/50 px-2 py-1 text-[9px] font-bold uppercase tracking-wide text-amber-400"
            animate={{ y: [0, -8, 0], opacity: [0.75, 1, 0.75] }}
            transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
          >
            Ordinal
          </motion.div>
          <motion.div
            className="pointer-events-none absolute bottom-14 right-6 rounded-full border border-orange-500/40 bg-orange-500/10 px-2 py-1 text-[9px] font-semibold text-orange-400"
            animate={{ scale: [1, 1.06, 1], boxShadow: ["0 0 0 0 rgba(249,115,22,0)", "0 0 16px rgba(249,115,22,0.35)", "0 0 0 0 rgba(249,115,22,0)"] }}
            transition={{ duration: 2.8, repeat: Infinity }}
          >
            ₿ proof
          </motion.div>
          <motion.div
            className="pointer-events-none absolute bottom-24 left-6 rounded-full border border-violet-500/35 bg-violet-500/10 px-2 py-1 text-[9px] font-semibold text-violet-300"
            animate={{ opacity: [0.65, 1, 0.65] }}
            transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
          >
            Stacks · Clarity
          </motion.div>
        </>
      )}
      <svg viewBox="0 0 100 80" className="relative z-[1] h-full w-full" aria-hidden>
        <defs>
          <linearGradient id="edge" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0%" stopColor="#f7931a" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#fbbf24" stopOpacity="0.9" />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="0.55" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <radialGradient id="pulse" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#f7931a" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#f7931a" stopOpacity="0" />
          </radialGradient>
        </defs>
        {edges.map(([from, to], i) => (
          <motion.line
            key={`${from}-${to}-${i}`}
            x1={pos[from].x}
            y1={pos[from].y}
            x2={pos[to].x}
            y2={pos[to].y}
            stroke="url(#edge)"
            strokeWidth={0.4}
            strokeDasharray="2 1.2"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0.25, 0.85, 0.25] }}
            transition={{ duration: 3.2 + i * 0.15, repeat: Infinity, ease: "easeInOut" }}
          />
        ))}
        {!reduce && (
          <motion.circle
            cx={pos.d.x}
            cy={pos.d.y}
            r="16"
            fill="url(#pulse)"
            initial={{ opacity: 0.25 }}
            animate={{ opacity: [0.15, 0.5, 0.15], r: [13, 18, 13] }}
            transition={{ duration: 3, repeat: Infinity }}
          />
        )}
        {nodes.map((n, i) => {
          const float =
            !reduce && n.label !== "₿" && n.label !== "STX" && (i % 2 === 0 || n.id === "b");
          return (
          <motion.g
            key={n.id}
            initial={{ scale: 0, opacity: 0 }}
            animate={
              float
                ? { scale: 1, opacity: 1, y: [0, -2.2, 0] }
                : { scale: 1, opacity: 1 }
            }
            transition={{
              delay: 0.15 + i * 0.05,
              scale: { type: "spring", stiffness: 280, damping: 24 },
              opacity: { type: "spring", stiffness: 280, damping: 24 },
              ...(float
                ? { y: { duration: 3.6 + i * 0.25, repeat: Infinity, ease: "easeInOut" } }
                : {}),
            }}
          >
            <circle
              cx={n.x}
              cy={n.y}
              r={n.label === "₿" ? n.r : n.r}
              fill={
                n.label === "₿"
                  ? "#f7931a"
                  : n.label === "STX"
                    ? "#1e1538"
                    : "#171717"
              }
              stroke={n.label === "STX" ? "#a78bfa" : "#fbbf24"}
              strokeWidth={0.35}
              filter="url(#glow)"
            />
            {n.label && n.label !== "₿" && n.label !== "STX" && (
              <text x={n.x} y={n.y + 1.1} textAnchor="middle" fontSize="2.8" fill="#e5e5e5">
                {n.label}
              </text>
            )}
            {n.label === "STX" && (
              <text
                x={n.x}
                y={n.y + 1.05}
                textAnchor="middle"
                fontSize="2.2"
                fontWeight="600"
                fill="#ddd6fe"
              >
                STX
              </text>
            )}
            {n.label === "₿" && (
              <text
                x={n.x}
                y={n.y + 2.2}
                textAnchor="middle"
                fontSize="6"
                fontWeight="bold"
                fill="#0a0a0a"
              >
                ₿
              </text>
            )}
          </motion.g>
          );
        })}
      </svg>
      <p className="pointer-events-none absolute bottom-4 left-6 z-[2] max-w-[14rem] text-xs leading-snug text-gray-400">
        Identities converge — Bitcoin anchors truth, Stacks runs Clarity logic, Base routes rewards.
      </p>
    </div>
  );
}
