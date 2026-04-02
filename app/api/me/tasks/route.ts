import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const wallet = searchParams.get("address")?.trim();
  if (!wallet) {
    return NextResponse.json({ error: "address required" }, { status: 400 });
  }

  const user = await prisma.user.findUnique({
    where: { walletAddress: wallet },
    include: { completions: { select: { taskId: true } } },
  });

  if (!user) {
    return NextResponse.json({ completedTaskIds: [] as string[] });
  }

  return NextResponse.json({
    completedTaskIds: user.completions.map((c) => c.taskId),
  });
}
