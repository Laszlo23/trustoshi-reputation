import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ username: string }> }
) {
  const { username } = await params;
  const decoded = decodeURIComponent(username).replace(/^@/, "");

  const user = await prisma.user.findUnique({
    where: { username: decoded },
    include: {
      achievements: { orderBy: { createdAt: "desc" }, take: 20 },
      predictions: { orderBy: { createdAt: "desc" }, take: 20 },
      completions: {
        orderBy: { completedAt: "desc" },
        take: 20,
        include: { task: true },
      },
    },
  });

  if (!user) {
    return NextResponse.json({ error: "User not found" }, { status: 404 });
  }

  return NextResponse.json({ user });
}
