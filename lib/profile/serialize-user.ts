import type { ProfileUserPayload } from "@/lib/profile/types";
import type { Prisma } from "@prisma/client";

export type UserWithRelations = Prisma.UserGetPayload<{
  include: {
    achievements: true;
    bitcoinChainEvents: true;
    predictions: true;
    completions: { include: { task: true } };
  };
}>;

export function serializeUserForProfile(user: UserWithRelations): ProfileUserPayload {
  return {
    id: user.id,
    username: user.username,
    walletAddress: user.walletAddress,
    reputationScore: user.reputationScore,
    trustLevel: user.trustLevel,
    predictionAccuracy: user.predictionAccuracy,
    tasksCompleted: user.tasksCompleted,
    ordinalsEarned: user.ordinalsEarned,
    avatarUrl: user.avatarUrl,
    createdAt: user.createdAt.toISOString(),
    achievements: user.achievements.map((a) => ({
      id: a.id,
      title: a.title,
      description: a.description,
      inscriptionId: a.inscriptionId,
      imageUrl: a.imageUrl,
      rarity: a.rarity,
      satPoint: a.satPoint,
      commitTxid: a.commitTxid,
      createdAt: a.createdAt.toISOString(),
    })),
    chainEvents: user.bitcoinChainEvents.map((ev) => ({
      id: ev.id,
      kind: ev.kind,
      title: ev.title,
      detail: ev.detail,
      txid: ev.txid,
      blockHeight: ev.blockHeight,
      createdAt: ev.createdAt.toISOString(),
    })),
    predictions: user.predictions.map((p) => ({
      id: p.id,
      statement: p.statement,
      category: p.category,
      createdAt: p.createdAt.toISOString(),
      resolvedOutcome: p.resolvedOutcome,
      stakeTotalWei: p.stakeTotalWei,
    })),
    completions: user.completions.map((c) => ({
      id: c.id,
      completedAt: c.completedAt.toISOString(),
      task: { id: c.task.id, title: c.task.title, type: c.task.type },
    })),
  };
}
