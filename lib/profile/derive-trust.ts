import { formatEther } from "viem";
import type {
  ProfileUserPayload,
  ProfileViewModel,
  ActivityEvent,
  TrustFeedItem,
  TrustRingSegment,
  BaseMonthlyBucket,
} from "@/lib/profile/types";
import { buildCanonicalSocialLinks } from "@/lib/profile/canonical-social-links";

function clamp(n: number, lo: number, hi: number) {
  return Math.max(lo, Math.min(hi, n));
}

/** Map raw app stats to a 0–1000 “command center” score */
export function deriveDisplayScore(p: ProfileUserPayload): number {
  const rep = p.reputationScore;
  const acc = p.predictionAccuracy;
  const tasks = p.tasksCompleted;
  const ord = p.ordinalsEarned;
  const ach = p.achievements.length;
  const raw = rep * 1.2 + acc * 2.8 + clamp(tasks * 3.5, 0, 120) + ord * 22 + ach * 6;
  return Math.round(clamp(raw, 0, 1000));
}

export function deriveRingSegments(p: ProfileUserPayload): TrustRingSegment[] {
  const reliability = clamp(p.predictionAccuracy, 0, 100);
  const activity = clamp(Math.round(p.tasksCompleted * 5), 0, 100);
  const community = clamp(p.achievements.length * 12 + p.predictions.length * 4, 0, 100);
  const resolved = p.predictions.filter((x) => x.resolvedOutcome === "correct").length;
  const onchain = clamp(p.ordinalsEarned * 14 + resolved * 8, 0, 100);
  return [
    { key: "reliability", label: "Reliability", value: reliability },
    { key: "activity", label: "Activity", value: activity },
    { key: "community", label: "Community trust", value: community },
    { key: "onchain", label: "On-chain history", value: onchain },
  ];
}

export function aggregateStakeWei(predictions: ProfileUserPayload["predictions"]): bigint {
  return predictions.reduce((sum, pr) => {
    try {
      return sum + BigInt(pr.stakeTotalWei || "0");
    } catch {
      return sum;
    }
  }, BigInt(0));
}

export function monthlyCompletionBuckets(completions: ProfileUserPayload["completions"]): BaseMonthlyBucket[] {
  const map = new Map<string, number>();
  for (const c of completions) {
    const d = new Date(c.completedAt);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
    map.set(key, (map.get(key) ?? 0) + 1);
  }
  return [...map.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .slice(-6)
    .map(([month, count]) => ({ month, count }));
}

function walletShort(addr: string | null): string | null {
  if (!addr || addr.length < 10) return addr;
  return `${addr.slice(0, 6)}…${addr.slice(-4)}`;
}

function buildUserIntro(p: ProfileUserPayload): string {
  const hasSignal =
    p.tasksCompleted > 0 || p.predictions.length > 0 || p.ordinalsEarned > 0 || p.reputationScore > 0;
  if (!hasSignal) {
    return "Early on Trustoshi — link wallets and complete quests so others can verify your reputation across Bitcoin, Base, and Stacks.";
  }
  const bits: string[] = [`${p.trustLevel}-tier profile`];
  if (p.tasksCompleted > 0) bits.push(`${p.tasksCompleted} quests completed`);
  if (p.predictions.length > 0) bits.push(`${p.predictions.length} predictions logged`);
  if (p.ordinalsEarned > 0) bits.push(`${p.ordinalsEarned} ordinals earned`);
  if (p.predictionAccuracy > 0) bits.push(`${p.predictionAccuracy}% resolved accuracy`);
  return `${bits.join(" · ")}. Activity compounds into one trust graph you control.`;
}

function buildTimeline(p: ProfileUserPayload): ActivityEvent[] {
  const out: ActivityEvent[] = [];
  for (const c of p.completions) {
    out.push({
      id: `c-${c.id}`,
      at: c.completedAt,
      title: `Completed quest: ${c.task.title}`,
      detail: c.task.type,
      kind: "task",
    });
  }
  for (const a of p.achievements) {
    out.push({
      id: `a-${a.id}`,
      at: a.createdAt,
      title: `Achievement: ${a.title}`,
      detail: a.description ?? undefined,
      kind: "achievement",
    });
  }
  for (const pr of p.predictions) {
    out.push({
      id: `p-${pr.id}`,
      at: pr.createdAt,
      title: `Prediction · ${pr.category}`,
      detail: pr.statement.slice(0, 120) + (pr.statement.length > 120 ? "…" : ""),
      kind: "prediction",
    });
  }
  for (const ch of p.chainEvents ?? []) {
    out.push({
      id: `ch-${ch.id}`,
      at: ch.createdAt,
      title: ch.title,
      detail: ch.detail ?? `Block ${ch.blockHeight.toLocaleString()} · ${ch.kind.replace(/_/g, " ")}`,
      kind: "chain",
      txid: ch.txid,
      blockHeight: ch.blockHeight,
    });
  }
  out.sort((x, y) => new Date(y.at).getTime() - new Date(x.at).getTime());
  return out.slice(0, 50);
}

function buildFeed(timeline: ActivityEvent[]): TrustFeedItem[] {
  return timeline.slice(0, 12).map((e) => ({
    id: `feed-${e.id}`,
    at: e.at,
    message:
      e.kind === "task"
        ? `Completed a protocol quest — ${e.title.replace(/^Completed quest: /, "")}`
        : e.kind === "achievement"
          ? `Ordinal track update — ${e.title.replace(/^Achievement: /, "")}`
          : e.kind === "chain"
            ? `L1 anchor — ${e.title}${e.txid ? ` · ${e.txid.slice(0, 10)}…` : ""}`
            : e.kind === "sample"
              ? e.title
              : `Market call logged — ${e.detail?.slice(0, 80) ?? e.title}`,
    kind: "event" as const,
  }));
}

function walletAgeYears(createdAt: string): string {
  const ms = Date.now() - new Date(createdAt).getTime();
  const y = ms / (365.25 * 24 * 60 * 60 * 1000);
  if (y < 1 / 12) return "< 1 mo";
  if (y < 1) return `${Math.max(1, Math.round(y * 12))} mo`;
  return `${y.toFixed(1)} yr`;
}

export function deriveProfileViewModel(
  p: ProfileUserPayload,
  opts: { useSampleData: boolean }
): ProfileViewModel {
  const displayScore = deriveDisplayScore(p);
  const ring = deriveRingSegments(p);
  const stakeWei = aggregateStakeWei(p.predictions);
  let totalStakeEth = "0";
  try {
    totalStakeEth = formatEther(stakeWei);
  } catch {
    totalStakeEth = "0";
  }
  const monthlyActivity = monthlyCompletionBuckets(p.completions);

  const chains: ProfileViewModel["chains"] = [
    { id: "btc", label: "Bitcoin / Ordinals", score: clamp(p.ordinalsEarned * 20 + 20, 0, 100), accent: "bitcoin" },
    {
      id: "base",
      label: "Base (in-app stakes)",
      score: clamp(Number.parseFloat(totalStakeEth) > 0 ? 55 + p.predictions.length * 5 : 15 + p.predictions.length * 3, 0, 100),
      accent: "base",
    },
    { id: "stacks", label: "Stacks (Clarity)", score: p.walletAddress ? 40 : 10, accent: "stacks" },
  ];

  const chainLedger = [...(p.chainEvents ?? [])].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
  const timeline = buildTimeline(p);
  const feed = buildFeed(timeline);

  const nextTarget = Math.min(1000, Math.ceil((displayScore + 50) / 100) * 100);
  const milestone = {
    nextTarget: nextTarget > displayScore ? nextTarget : Math.min(1000, displayScore + 100),
    label: "Next milestone",
    perks: ["Base OG badge", "Reputation aura", "Profile glow"],
  };

  const intel: ProfileViewModel["intel"] = [
    { label: "Wallet age (Trustoshi)", value: walletAgeYears(p.createdAt) },
    {
      label: "Protocol diversity",
      value: p.predictions.length >= 5 ? "HIGH" : p.predictions.length >= 2 ? "MEDIUM" : "BUILDING",
    },
    {
      label: "Task consistency",
      value: p.tasksCompleted >= 10 ? "STRONG" : p.tasksCompleted >= 3 ? "STEADY" : "EARLY",
    },
  ];

  return {
    hero: {
      username: p.username,
      walletShort: walletShort(p.walletAddress),
      avatarUrl: p.avatarUrl,
      trustLevel: p.trustLevel,
      displayScore,
      rawReputation: p.reputationScore,
      intro: buildUserIntro(p),
    },
    ring,
    base: {
      totalStakeEth,
      predictionCount: p.predictions.length,
      taskCompletionCount: p.completions.length,
      monthlyActivity,
    },
    chains,
    social: { links: buildCanonicalSocialLinks(p.username), trustedBy: [] },
    intel,
    achievements: p.achievements,
    chainLedger,
    predictions: p.predictions,
    completions: p.completions,
    timeline,
    feed,
    milestone,
    flags: { useSampleData: opts.useSampleData },
  };
}
