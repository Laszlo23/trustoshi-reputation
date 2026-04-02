import type { TrustBuilderDailyTask } from "@/lib/trust-builder/types";

export const TRUST_BUILDER_DAILY_TASKS: TrustBuilderDailyTask[] = [
  { id: "verify-prediction", label: "Verify a prediction", rep: 20, done: true },
  { id: "review-research", label: "Review another user’s research", rep: 15, done: true },
  { id: "stake-prediction", label: "Stake on a prediction", rep: 30, done: false },
  { id: "fake-signal", label: "Find a fake signal", rep: 40, done: false },
  { id: "market-insight", label: "Submit a market insight", rep: 25, done: false },
  { id: "reputation-puzzle", label: "Solve a reputation puzzle", rep: 35, done: false },
];

export function trustBuilderDoneCount(tasks: TrustBuilderDailyTask[] = TRUST_BUILDER_DAILY_TASKS): number {
  return tasks.filter((t) => t.done).length;
}
