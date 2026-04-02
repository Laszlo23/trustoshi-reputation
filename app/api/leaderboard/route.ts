import { NextResponse } from "next/server";
import { getLeaderboardEntries } from "@/lib/leaderboard-api";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const raw = searchParams.get("category") ?? "reputation";
  const limit = Math.min(50, Math.max(1, Number(searchParams.get("limit")) || 20));

  const { category, entries } = await getLeaderboardEntries(raw, limit);
  return NextResponse.json({ category, entries });
}
