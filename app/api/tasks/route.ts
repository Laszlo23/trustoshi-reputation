import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  const tasks = await prisma.task.findMany({
    orderBy: [{ questOrder: "asc" }, { title: "asc" }],
  });
  return NextResponse.json({ tasks });
}
