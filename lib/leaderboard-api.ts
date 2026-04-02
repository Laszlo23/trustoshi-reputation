import { prisma } from "@/lib/db";
import { leaderboardTop, type LeaderboardCategory } from "@/lib/redis";
import { categoryToKey } from "@/lib/leaderboard-sync";

export type LeaderboardEntry = {
  rank: number;
  userId: string;
  username: string;
  avatarUrl: string | null;
  reputationScore: number;
  predictionAccuracy: number;
  tasksCompleted: number;
  ordinalsEarned: number;
  rankScore: number;
};

export async function getLeaderboardEntries(
  rawCategory: string,
  limit: number
): Promise<{ category: string; entries: LeaderboardEntry[] }> {
  const key = categoryToKey(rawCategory) ?? "reputation";
  const top = await leaderboardTop(key as LeaderboardCategory, limit);
  const ids = top.map((t) => t.member);

  if (ids.length === 0) {
    const fallback = await prisma.user.findMany({
      orderBy: { reputationScore: "desc" },
      take: limit,
    });
    return {
      category: rawCategory,
      entries: fallback.map((u, i) => ({
        rank: i + 1,
        userId: u.id,
        username: u.username,
        avatarUrl: u.avatarUrl,
        reputationScore: u.reputationScore,
        predictionAccuracy: u.predictionAccuracy,
        tasksCompleted: u.tasksCompleted,
        ordinalsEarned: u.ordinalsEarned,
        rankScore: u.reputationScore,
      })),
    };
  }

  const users = await prisma.user.findMany({
    where: { id: { in: ids } },
  });
  const byId = Object.fromEntries(users.map((u) => [u.id, u]));

  const entries: LeaderboardEntry[] = [];
  top.forEach((row, i) => {
    const u = byId[row.member];
    if (!u) return;
    entries.push({
      rank: i + 1,
      userId: u.id,
      username: u.username,
      avatarUrl: u.avatarUrl,
      reputationScore: u.reputationScore,
      predictionAccuracy: u.predictionAccuracy,
      tasksCompleted: u.tasksCompleted,
      ordinalsEarned: u.ordinalsEarned,
      rankScore: row.score,
    });
  });

  return { category: rawCategory, entries };
}
