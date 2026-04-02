import { NextResponse } from "next/server";
import { formatEther } from "viem";
import { prisma } from "@/lib/db";
import { syncAllLeaderboardsFromDb } from "@/lib/leaderboard-sync";

export const dynamic = "force-dynamic";

export async function GET() {
  const predictions = await prisma.prediction.findMany({
    orderBy: { createdAt: "desc" },
    include: { user: { select: { username: true, avatarUrl: true, id: true } } },
    take: 50,
  });
  const enriched = predictions.map((p) => ({
    ...p,
    stakeEthFormatted: formatEther(BigInt(p.stakeTotalWei || "0")),
  }));
  return NextResponse.json({ predictions: enriched });
}

export async function POST(req: Request) {
  let body: { statement?: string; category?: string; walletAddress?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const wallet = body.walletAddress?.trim();
  if (!body.statement?.trim() || !wallet) {
    return NextResponse.json({ error: "statement and walletAddress required" }, { status: 400 });
  }

  const user = await prisma.user.findUnique({ where: { walletAddress: wallet } });
  if (!user) {
    return NextResponse.json({ error: "Unknown wallet" }, { status: 404 });
  }

  const prediction = await prisma.prediction.create({
    data: {
      userId: user.id,
      statement: body.statement.trim(),
      category: body.category?.trim() || "General",
      resolveAt: new Date(Date.now() + 86400000 * 14),
    },
    include: { user: { select: { username: true, id: true, avatarUrl: true } } },
  });

  await syncAllLeaderboardsFromDb();

  return NextResponse.json({ prediction });
}
