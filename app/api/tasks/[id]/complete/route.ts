import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { syncAllLeaderboardsFromDb } from "@/lib/leaderboard-sync";

export async function POST(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id: taskId } = await params;
  const wallet = req.headers.get("x-wallet-address")?.trim();
  if (!wallet) {
    return NextResponse.json({ error: "Connect wallet (x-wallet-address header)" }, { status: 401 });
  }

  const user = await prisma.user.findUnique({ where: { walletAddress: wallet } });
  if (!user) {
    return NextResponse.json({ error: "Unknown wallet — call POST /api/wallet/session first" }, { status: 404 });
  }

  const task = await prisma.task.findUnique({ where: { id: taskId } });
  if (!task) {
    return NextResponse.json({ error: "Task not found" }, { status: 404 });
  }

  const existing = await prisma.taskCompletion.findUnique({
    where: { userId_taskId: { userId: user.id, taskId } },
  });
  if (existing) {
    return NextResponse.json({ ok: true, alreadyCompleted: true, user });
  }

  await prisma.$transaction(async (tx) => {
    await tx.taskCompletion.create({
      data: { userId: user.id, taskId },
    });
    await tx.user.update({
      where: { id: user.id },
      data: {
        reputationScore: { increment: task.rewardRep },
        tasksCompleted: { increment: 1 },
      },
    });
  });

  const updated = await prisma.user.findUnique({ where: { id: user.id } });
  await syncAllLeaderboardsFromDb();

  return NextResponse.json({ ok: true, user: updated });
}
