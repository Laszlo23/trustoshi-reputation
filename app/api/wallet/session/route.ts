import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { syncAllLeaderboardsFromDb } from "@/lib/leaderboard-sync";

export async function POST(req: Request) {
  let body: { address?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const address = body.address?.trim();
  if (!address) {
    return NextResponse.json({ error: "address required" }, { status: 400 });
  }

  const existing = await prisma.user.findUnique({ where: { walletAddress: address } });
  if (existing) {
    return NextResponse.json({ user: existing });
  }

  const username = `anon_${crypto.randomUUID().replace(/-/g, "").slice(0, 10)}`;

  const user = await prisma.user.create({
    data: {
      username,
      walletAddress: address,
      reputationScore: 0,
      trustLevel: "Bronze",
    },
  });

  await syncAllLeaderboardsFromDb();

  return NextResponse.json({ user });
}
