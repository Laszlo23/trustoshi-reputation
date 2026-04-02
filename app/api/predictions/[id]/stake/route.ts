import { NextResponse } from "next/server";
import { parseEther } from "viem";
import { prisma } from "@/lib/db";

export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  let body: { amountEth?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const raw = body.amountEth?.trim();
  if (!raw) {
    return NextResponse.json({ error: "amountEth required" }, { status: 400 });
  }

  let add: bigint;
  try {
    add = parseEther(raw);
  } catch {
    return NextResponse.json({ error: "invalid amount" }, { status: 400 });
  }

  if (add <= BigInt(0)) {
    return NextResponse.json({ error: "amount must be positive" }, { status: 400 });
  }

  const pred = await prisma.prediction.findUnique({ where: { id } });
  if (!pred) {
    return NextResponse.json({ error: "not found" }, { status: 404 });
  }

  const current = BigInt(pred.stakeTotalWei || "0");
  const updated = await prisma.prediction.update({
    where: { id },
    data: { stakeTotalWei: (current + add).toString() },
    include: { user: { select: { username: true, id: true } } },
  });

  return NextResponse.json({ prediction: updated });
}
