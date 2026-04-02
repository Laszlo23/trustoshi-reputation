import { prisma } from "@/lib/db";
import { leaderboardZadd, type LeaderboardCategory } from "@/lib/redis";

/** Recompute Redis sorted sets from PostgreSQL (used after seed and on demand). */
export async function syncAllLeaderboardsFromDb(): Promise<void> {
  const users = await prisma.user.findMany({
    include: {
      completions: { include: { task: true } },
      predictions: true,
    },
  });

  for (const u of users) {
    await leaderboardZadd("reputation", u.id, u.reputationScore);

    const preds = u.predictions.filter((p) => p.resolvedOutcome !== "pending");
    const predictorScore =
      preds.length > 0 ? u.predictionAccuracy * 100 + u.reputationScore * 0.01 : u.predictionAccuracy;
    await leaderboardZadd("predictors", u.id, predictorScore);

    const buildTasks = u.completions.filter((c) => c.task.type === "contribution").length;
    await leaderboardZadd("builders", u.id, buildTasks * 1000 + u.tasksCompleted);

    const researchTasks = u.completions.filter((c) => c.task.type === "research").length;
    await leaderboardZadd("researchers", u.id, researchTasks * 500 + u.reputationScore * 0.5);
  }
}

export function categoryToKey(cat: string): LeaderboardCategory | null {
  const map: Record<string, LeaderboardCategory> = {
    reputation: "reputation",
    predictors: "predictors",
    builders: "builders",
    researchers: "researchers",
  };
  return map[cat] ?? null;
}
