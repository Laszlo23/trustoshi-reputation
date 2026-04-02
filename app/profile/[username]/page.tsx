import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { ProfileCommandCenter } from "@/components/profile/ProfileCommandCenter";
import {
  serializeUserForProfile,
  type UserWithRelations,
} from "@/lib/profile/serialize-user";

type Props = { params: Promise<{ username: string }> | { username: string } };

/** Stale Prisma clients may reject `include.bitcoinChainEvents` on User; load separately when delegate exists. */
async function loadBitcoinChainEventsForUser(userId: string) {
  const delegate = (
    prisma as unknown as {
      bitcoinChainEvent?: {
        findMany: (args: {
          where: { userId: string };
          orderBy: { createdAt: "desc" };
          take: number;
        }) => Promise<
          Array<{
            id: string;
            userId: string;
            kind: string;
            title: string;
            detail: string | null;
            txid: string;
            blockHeight: number;
            createdAt: Date;
          }>
        >;
      };
    }
  ).bitcoinChainEvent;
  if (!delegate) return [];
  try {
    return await delegate.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
      take: 30,
    });
  } catch {
    return [];
  }
}

function slugFp(s: string): number {
  let x = 0;
  for (let i = 0; i < s.length; i++) x = (x + s.charCodeAt(i) * (i + 1)) % 100000;
  return x;
}

// #region agent log
function dbgLog(payload: {
  hypothesisId: string;
  location: string;
  message: string;
  data?: Record<string, unknown>;
}) {
  fetch("http://127.0.0.1:7455/ingest/73f03d08-da5c-4058-a62f-2cc41d8b9312", {
    method: "POST",
    headers: { "Content-Type": "application/json", "X-Debug-Session-Id": "ec6ab7" },
    body: JSON.stringify({
      sessionId: "ec6ab7",
      timestamp: Date.now(),
      ...payload,
    }),
  }).catch(() => {});
}
// #endregion

export async function generateMetadata({ params }: Props) {
  const p = await Promise.resolve(params);
  const username = decodeURIComponent(p.username).replace(/^@/, "");
  return {
    title: `@${username} — Trustoshi`,
  };
}

export default async function ProfilePage({ params }: Props) {
  const p = await Promise.resolve(params);
  const raw = decodeURIComponent(p.username).replace(/^@/, "");
  const fp = slugFp(raw);

  // #region agent log
  dbgLog({
    hypothesisId: "H2",
    location: "profile/[username]/page.tsx:entry",
    message: "ProfilePage entry",
    data: { fp, len: raw.length },
  });
  // #endregion

  let user;
  try {
    user = await prisma.user.findUnique({
      where: { username: raw },
      include: {
        achievements: { orderBy: { createdAt: "desc" } },
        predictions: { orderBy: { createdAt: "desc" }, take: 40 },
        completions: {
          orderBy: { completedAt: "desc" },
          take: 40,
          include: { task: true },
        },
      },
    });
  } catch (e) {
    // #region agent log
    const msg = e instanceof Error ? e.message : String(e);
    dbgLog({
      hypothesisId: "H1",
      location: "profile/[username]/page.tsx:prisma-catch",
      message: "prisma findUnique threw",
      data: { fp, errSlice: msg.slice(0, 280), name: e instanceof Error ? e.name : "unknown" },
    });
    // #endregion
    throw e;
  }

  if (!user) {
    // #region agent log
    dbgLog({
      hypothesisId: "H2",
      location: "profile/[username]/page.tsx:notFound",
      message: "user null calling notFound",
      data: { fp, len: raw.length },
    });
    // #endregion
    notFound();
  }

  // #region agent log
  const bitcoinChainEvents = await loadBitcoinChainEventsForUser(user.id);

  // #region agent log
  dbgLog({
    hypothesisId: "H1",
    location: "profile/[username]/page.tsx:prisma-ok",
    message: "prisma findUnique ok",
    data: {
      fp,
      ach: user.achievements.length,
      chain: bitcoinChainEvents.length,
      preds: user.predictions.length,
      comp: user.completions.length,
    },
  });
  // #endregion

  const achievementsSorted = [...user.achievements].sort((a, b) => {
    const sb = Number((b as { sortOrder?: number }).sortOrder ?? 0);
    const sa = Number((a as { sortOrder?: number }).sortOrder ?? 0);
    if (sb !== sa) return sb - sa;
    return b.createdAt.getTime() - a.createdAt.getTime();
  });

  let payload;
  try {
    payload = serializeUserForProfile({
      ...user,
      achievements: achievementsSorted,
      bitcoinChainEvents,
    } as UserWithRelations);
  } catch (e) {
    // #region agent log
    const msg = e instanceof Error ? e.message : String(e);
    dbgLog({
      hypothesisId: "H3",
      location: "profile/[username]/page.tsx:serialize-catch",
      message: "serializeUserForProfile threw",
      data: { fp, errSlice: msg.slice(0, 280) },
    });
    // #endregion
    throw e;
  }

  // #region agent log
  dbgLog({
    hypothesisId: "H3",
    location: "profile/[username]/page.tsx:serialize-ok",
    message: "serialize ok",
    data: { fp, chainEventsOut: payload.chainEvents.length },
  });
  // #endregion

  return <ProfileCommandCenter payload={payload} />;
}
