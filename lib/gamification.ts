export const TIERS = [
  { name: "Bronze", min: 0, color: "text-amber-600" },
  { name: "Silver", min: 3000, color: "text-slate-300" },
  { name: "Gold", min: 6000, color: "text-yellow-400" },
  { name: "Platinum", min: 10000, color: "text-cyan-200" },
] as const;

export function tierForScore(score: number) {
  let idx = 0;
  for (let i = TIERS.length - 1; i >= 0; i--) {
    if (score >= TIERS[i].min) {
      idx = i;
      break;
    }
  }
  const current = TIERS[idx];
  const next = TIERS[Math.min(idx + 1, TIERS.length - 1)];
  return { current, next, idx };
}

/** Progress 0–100 toward next tier */
export function tierProgress(score: number): number {
  const { current, next, idx } = tierForScore(score);
  if (idx >= TIERS.length - 1) return 100;
  if (next.min <= current.min) return 100;
  const span = next.min - current.min;
  const p = ((score - current.min) / span) * 100;
  return Math.min(100, Math.max(0, Math.round(p)));
}

export function ordinalHint(score: number, tasksCompleted: number, ordinalsEarned: number): string | null {
  if (ordinalsEarned >= 5 && score < 8000) {
    return "You're stacking Ordinals — push reputation to unlock Platinum visibility.";
  }
  if (tasksCompleted > 0 && tasksCompleted < 5) {
    return "You're close to a new Ordinal achievement — finish one more high-signal quest.";
  }
  if (score > 5000 && score < 6000) {
    return "One strong prediction resolution could tip you into Gold.";
  }
  return null;
}
