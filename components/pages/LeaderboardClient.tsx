"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import { Radio, Trophy, Gem } from "lucide-react";
import { useWalletAddress } from "@/components/trustoshi/WalletConnect";

type Entry = {
  rank?: number;
  userId: string;
  username: string;
  reputationScore: number;
  predictionAccuracy: number;
  tasksCompleted: number;
  ordinalsEarned: number;
  avatarUrl: string | null;
};

const boards = [
  { id: "reputation", label: "Reputation" },
  { id: "predictors", label: "Predictors" },
  { id: "builders", label: "Builders" },
  { id: "researchers", label: "Researchers" },
] as const;

type BoardId = (typeof boards)[number]["id"];

function displayName(username: string): string {
  const s = username.replace(/_/g, " ");
  return s
    .replace(/([a-z\d])([A-Z])/g, "$1 $2")
    .split(" ")
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
    .join(" ");
}

function syntheticFollowers(e: Entry): number {
  return Math.floor(e.reputationScore * 2.2 + e.tasksCompleted * 95 + 820);
}

function pointsForBoard(board: BoardId, e: Entry): number {
  switch (board) {
    case "reputation":
      return e.reputationScore;
    case "predictors":
      return e.predictionAccuracy * 1000 + e.reputationScore * 8;
    case "builders":
      return e.tasksCompleted * 400 + e.reputationScore * 12;
    case "researchers":
      return e.tasksCompleted * 320 + e.reputationScore * 15 + e.predictionAccuracy * 40;
    default:
      return e.reputationScore;
  }
}

function rewardDiamonds(rank: number, e: Entry): number {
  if (rank === 1) return 100_000;
  if (rank === 2) return 50_000;
  if (rank === 3) return 20_000;
  return Math.max(500, Math.floor(pointsForBoard("reputation", e) * 0.45));
}

function earnTargetPoints(e: Entry): number {
  const base = Math.max(2000, Math.round(e.reputationScore * 0.35 + e.tasksCompleted * 120));
  return Math.round(base / 100) * 100;
}

function RewardGem({ className }: { className?: string }) {
  return (
    <Gem
      className={cn("shrink-0 text-bitcoin drop-shadow-[0_0_12px_rgba(247,147,26,0.45)]", className)}
      aria-hidden
      strokeWidth={1.75}
    />
  );
}

function SeasonCountdown() {
  const [end] = useState(() => {
    const t = new Date();
    t.setUTCDate(t.getUTCDate() + 11);
    t.setUTCHours(23, 59, 59, 999);
    return t.getTime();
  });
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const ms = Math.max(0, end - now);
  const d = Math.floor(ms / 86400000);
  const h = Math.floor((ms % 86400000) / 3600000);
  const m = Math.floor((ms % 3600000) / 60000);
  const s = Math.floor((ms % 60000) / 1000);

  return (
    <p className="text-center text-sm text-[#9ca3af]">
      Ends in{" "}
      <span className="font-mono font-semibold tabular-nums text-bitcoin">
        {d}d {h}h {m}m {s}s
      </span>
    </p>
  );
}

function PeriodToggle({
  value,
  onChange,
}: {
  value: "daily" | "monthly";
  onChange: (v: "daily" | "monthly") => void;
}) {
  return (
    <div
      className="mx-auto flex w-fit rounded-full border border-[#1e1e25] bg-[#121218] p-1 shadow-[0_0_32px_-12px_rgba(247,147,26,0.12)] backdrop-blur-sm"
      role="tablist"
      aria-label="Leaderboard period"
    >
      {(["daily", "monthly"] as const).map((p) => (
        <button
          key={p}
          type="button"
          role="tab"
          aria-selected={value === p}
          onClick={() => onChange(p)}
          className={cn(
            "min-w-[100px] rounded-full px-6 py-2.5 text-sm font-semibold capitalize transition-all duration-200",
            value === p
              ? "bg-bitcoin text-[#0a0a0c] shadow-[0_0_24px_-4px_rgba(247,147,26,0.45)]"
              : "text-[#9ca3af] hover:bg-[#1a1a22] hover:text-[#f5f5f5]"
          )}
        >
          {p}
        </button>
      ))}
    </div>
  );
}

function PodiumBlock({ entry, rank }: { entry: Entry; rank: 1 | 2 | 3 }) {
  const trophyClass =
    rank === 1
      ? "text-amber-300 drop-shadow-[0_0_12px_rgba(251,191,36,0.5)]"
      : rank === 2
        ? "text-slate-300 drop-shadow-[0_0_10px_rgba(226,232,240,0.35)]"
        : "text-amber-700/90 drop-shadow-[0_0_8px_rgba(180,83,9,0.4)]";

  const prize = rewardDiamonds(rank, entry);

  return (
    <Link
      href={`/profile/${encodeURIComponent(entry.username)}`}
      className={cn(
        "group flex flex-col items-center rounded-2xl border border-[#1e1e25] bg-gradient-to-b from-[#16161c] to-[#121218] p-4 shadow-[0_20px_50px_-28px_rgba(0,0,0,0.75),inset_0_1px_0_0_rgba(247,147,26,0.06)] transition-all duration-300 hover:border-bitcoin/35 hover:shadow-[0_24px_50px_-28px_rgba(247,147,26,0.12)]",
        rank === 1 && "z-10 border-bitcoin/40 shadow-[0_0_40px_-14px_rgba(247,147,26,0.22)] md:scale-[1.06]"
      )}
    >
      <p className="mb-3 text-center font-semibold text-[#f5f5f5]">{displayName(entry.username)}</p>
      <Avatar
        className={cn(
          "mb-4 rounded-2xl border-2 border-[#2a2a33] shadow-lg transition-transform duration-300 group-hover:scale-[1.03] group-hover:border-bitcoin/30",
          rank === 1 ? "size-24 md:size-28" : "size-20 md:size-24"
        )}
      >
        {entry.avatarUrl ? (
          <AvatarImage src={entry.avatarUrl} alt="" className="rounded-2xl object-cover" />
        ) : null}
        <AvatarFallback className="rounded-2xl bg-gradient-to-br from-bitcoin/25 to-[#1a1a22] font-heading text-lg font-bold text-bitcoin">
          {entry.username.slice(0, 2).toUpperCase()}
        </AvatarFallback>
      </Avatar>

      <div className="mb-2 flex items-center gap-1.5 text-xs font-medium text-[#9ca3af]">
        <Trophy className={cn("size-4", trophyClass)} aria-hidden />
        <span>Earn {earnTargetPoints(entry).toLocaleString()} points</span>
      </div>

      <div className="flex items-center gap-2 text-sm font-semibold text-[#f5f5f5]">
        <RewardGem className="size-5" />
        <span>{prize.toLocaleString()} Prize</span>
      </div>
      <p className="mt-1 text-[10px] text-[#6b7280]">@{entry.username}</p>
    </Link>
  );
}

function Podium({ top3 }: { top3: [Entry, Entry, Entry] }) {
  const [second, first, third] = top3;
  return (
    <div className="relative px-2">
      <div className="mx-auto flex max-w-4xl items-end justify-center gap-2 sm:gap-4 md:gap-6">
        <div className="w-[30%] min-w-0 max-w-[200px] pt-10 md:pt-14">
          <PodiumBlock entry={second} rank={2} />
        </div>
        <div className="w-[38%] min-w-0 max-w-[260px] pt-0">
          <PodiumBlock entry={first} rank={1} />
        </div>
        <div className="w-[30%] min-w-0 max-w-[200px] pt-14 md:pt-[4.5rem]">
          <PodiumBlock entry={third} rank={3} />
        </div>
      </div>
      <div className="mt-6">
        <SeasonCountdown />
      </div>
    </div>
  );
}

function UserStatusBar({
  totalUsers,
  entries,
  board,
}: {
  totalUsers: number;
  entries: Entry[];
  board: BoardId;
}) {
  const [addr] = useWalletAddress();
  const [myUser, setMyUser] = useState<{ username: string; reputationScore: number } | null>(null);

  useEffect(() => {
    if (!addr) {
      setMyUser(null);
      return;
    }
    let cancelled = false;
    fetch(`/api/users/by-wallet?address=${encodeURIComponent(addr)}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (!cancelled && d?.user)
          setMyUser({ username: d.user.username, reputationScore: d.user.reputationScore ?? 0 });
      })
      .catch(() => {
        if (!cancelled) setMyUser(null);
      });
    return () => {
      cancelled = true;
    };
  }, [addr]);

  const myRank = useMemo(() => {
    if (!myUser) return null;
    const idx = entries.findIndex((e) => e.username === myUser.username);
    if (idx < 0) return null;
    return entries[idx].rank ?? idx + 1;
  }, [entries, myUser]);

  const todaySparkle = myUser ? Math.min(9999, Math.floor((myUser.reputationScore % 997) + 3)) : 0;

  return (
    <div className="mx-auto max-w-4xl rounded-xl border border-[#1e1e25] bg-[#121218]/95 px-4 py-3 text-center text-sm text-[#d4d4d4] backdrop-blur-sm">
      {myUser ? (
        <p className="flex flex-wrap items-center justify-center gap-1.5">
          <span className="text-[#9ca3af]">You earned</span>
          <RewardGem className="size-4" />
          <span className="font-semibold text-[#f5f5f5]">{todaySparkle.toLocaleString()}</span>
          <span className="text-[#9ca3af]">today · ranked</span>
          <span className="font-mono font-bold text-bitcoin">{myRank ?? "—"}</span>
          <span className="text-[#9ca3af]">out of</span>
          <span className="font-semibold text-[#f5f5f5]">{totalUsers.toLocaleString()}</span>
          <span className="text-[#6b7280]">users · {boards.find((b) => b.id === board)?.label}</span>
        </p>
      ) : (
        <p className="text-[#9ca3af]">
          Connect your Bitcoin wallet from the sidebar to see your rank ·{" "}
          <span className="text-[#d4d4d4]">{totalUsers.toLocaleString()} users on file</span>
        </p>
      )}
    </div>
  );
}

export function LeaderboardClient() {
  const [period, setPeriod] = useState<"daily" | "monthly">("daily");
  const [board, setBoard] = useState<BoardId>("reputation");
  const [entries, setEntries] = useState<Entry[]>([]);
  const [totalUsers, setTotalUsers] = useState(23_141);
  const [pulse, setPulse] = useState(false);
  const [live, setLive] = useState(false);
  const prevRankRef = useRef<Map<string, number>>(new Map());

  const load = useCallback(async (category: string) => {
    setEntries([]);
    const res = await fetch(`/api/leaderboard?category=${category}&limit=25`);
    const data = await res.json();
    setEntries(data.entries ?? []);
    setPulse(true);
    setTimeout(() => setPulse(false), 500);
  }, []);

  useEffect(() => {
    fetch("/api/leaderboard/count")
      .then((r) => r.json())
      .then((d) => {
        if (typeof d.totalUsers === "number") setTotalUsers(d.totalUsers);
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    prevRankRef.current = new Map();
    load(board);
  }, [board, load]);

  useEffect(() => {
    const es = new EventSource(`/api/leaderboard/stream?category=${encodeURIComponent(board)}`);
    es.onmessage = (ev) => {
      try {
        const data = JSON.parse(ev.data) as { entries?: Entry[] };
        if (data.entries) {
          setEntries(data.entries);
          setLive(true);
          setPulse(true);
          setTimeout(() => setPulse(false), 500);
        }
      } catch {
        /* ignore */
      }
    };
    es.onerror = () => setLive(false);
    return () => es.close();
  }, [board]);

  useEffect(() => {
    const id = setInterval(() => load(board), 25000);
    return () => clearInterval(id);
  }, [board, load]);

  useEffect(() => {
    const m = new Map<string, number>();
    entries.forEach((e, i) => m.set(e.userId, e.rank ?? i + 1));
    prevRankRef.current = m;
  }, [entries]);

  const top3 = entries.slice(0, 3);
  const rest = entries.slice(3);

  return (
    <div className="relative min-h-[80vh] pb-16 pt-4">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_85%_55%_at_50%_-15%,rgba(247,147,26,0.09),transparent_52%),radial-gradient(ellipse_60%_40%_at_100%_50%,rgba(247,147,26,0.04),transparent_45%)]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg viewBox=%220 0 256 256%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22n%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.8%22 numOctaves=%224%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23n)%22 opacity=%220.035%22/%3E%3C/svg%3E')] opacity-40"
        aria-hidden
      />

      <div className="relative mx-auto max-w-5xl space-y-10 px-4">
        <div className="space-y-3 text-center">
          <PeriodToggle value={period} onChange={setPeriod} />
          <p className="text-xs text-[#6b7280]">
            {period === "daily" ? "Daily snapshot · same protocol boards below" : "Monthly view · board tabs set the ranking mix"}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2">
          {boards.map((b) => (
            <button
              key={b.id}
              type="button"
              onClick={() => setBoard(b.id)}
              className={cn(
                "rounded-full border px-4 py-1.5 text-xs font-semibold transition-all",
                board === b.id
                  ? "border-bitcoin/45 bg-bitcoin/15 text-bitcoin shadow-[0_0_20px_-6px_rgba(247,147,26,0.25)]"
                  : "border-[#2a2a33] bg-[#16161c] text-[#9ca3af] hover:border-[#3f3f46] hover:text-[#f5f5f5]"
              )}
            >
              {b.label}
            </button>
          ))}
          {live && (
            <span className="ml-2 inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-1 text-[10px] font-medium text-emerald-300">
              <Radio className="size-2.5 animate-pulse" aria-hidden />
              Live
            </span>
          )}
          <span className={cn("text-[10px] text-[#6b7280]", pulse && "text-bitcoin")}>
            {pulse ? " · syncing" : ""}
          </span>
        </div>

        {top3.length >= 3 ? (
          <Podium top3={[top3[1], top3[0], top3[2]]} />
        ) : (
          <p className="py-16 text-center text-[#9ca3af]">Need at least 3 players on this board for the podium.</p>
        )}

        <UserStatusBar totalUsers={totalUsers} entries={entries} board={board} />

        <div className="overflow-hidden rounded-2xl border border-[#1e1e25] bg-[#121218] shadow-[0_24px_60px_-40px_rgba(0,0,0,0.85)]">
          <div className="hidden border-b border-[#1e1e25] bg-[#16161c] px-4 py-3 text-left text-[11px] font-bold uppercase tracking-wider text-[#9ca3af] sm:grid sm:grid-cols-[56px_minmax(0,1.4fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)] sm:gap-3">
            <span>Rank</span>
            <span>User name</span>
            <span>Followers</span>
            <span>Point</span>
            <span>Reward</span>
          </div>

          <ul>
            <AnimatePresence initial={false} mode="popLayout">
              {rest.map((e, i) => {
                const rank = e.rank ?? i + 4;
                const followers = syntheticFollowers(e);
                const pts = pointsForBoard(board, e);
                const reward = rewardDiamonds(rank, e);
                return (
                  <motion.li
                    key={e.userId}
                    layout
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    className="border-b border-[#1e1e25]/80 last:border-0"
                  >
                    <Link
                      href={`/profile/${encodeURIComponent(e.username)}`}
                      className="flex flex-col gap-3 px-4 py-4 transition-colors hover:bg-[#1a1a22] sm:grid sm:grid-cols-[56px_minmax(0,1.4fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)] sm:items-center sm:gap-3"
                    >
                      <div className="flex items-center justify-between gap-3 sm:contents">
                        <span className="font-mono text-lg font-bold text-bitcoin/90 tabular-nums sm:text-sm">
                          {rank}
                        </span>
                        <div className="flex min-w-0 flex-1 items-center gap-3 sm:contents">
                          <div className="flex min-w-0 flex-1 items-center gap-3 sm:col-start-2 sm:flex-none">
                            <Avatar className="size-11 shrink-0 border border-[#2a2a33] sm:size-10">
                              {e.avatarUrl ? <AvatarImage src={e.avatarUrl} alt="" /> : null}
                              <AvatarFallback className="bg-[#1e1e25] text-xs font-semibold text-[#d4d4d4]">
                                {e.username.slice(0, 2).toUpperCase()}
                              </AvatarFallback>
                            </Avatar>
                            <div className="min-w-0">
                              <p className="truncate font-medium text-[#f5f5f5]">{displayName(e.username)}</p>
                              <p className="truncate text-xs text-[#9ca3af]">@{e.username}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="grid grid-cols-3 gap-2 border-t border-[#1e1e25] pt-3 text-xs sm:contents sm:border-0 sm:pt-0 sm:text-sm">
                        <div className="sm:contents">
                          <span className="text-[#6b7280] sm:hidden">Followers</span>
                          <span className="font-medium tabular-nums text-[#d4d4d4] sm:text-left">
                            {followers.toLocaleString()}
                          </span>
                        </div>
                        <div className="sm:contents">
                          <span className="text-[#6b7280] sm:hidden">Points</span>
                          <span className="font-semibold tabular-nums text-[#f5f5f5] sm:text-left">
                            {pts.toLocaleString()}
                          </span>
                        </div>
                        <div className="flex items-center gap-1 sm:contents">
                          <span className="text-[#6b7280] sm:hidden">Reward</span>
                          <span className="flex items-center gap-1 font-medium text-[#e5e5e5]">
                            <RewardGem className="size-4 shrink-0" />
                            {reward.toLocaleString()}
                          </span>
                        </div>
                      </div>
                    </Link>
                  </motion.li>
                );
              })}
            </AnimatePresence>
          </ul>

          {entries.length === 0 && (
            <p className="px-6 py-14 text-center text-sm text-[#9ca3af]">No entries on this board yet.</p>
          )}
          {entries.length > 0 && entries.length <= 3 && (
            <p className="border-t border-[#1e1e25] px-6 py-6 text-center text-sm text-[#6b7280]">
              More ranks appear once there are four or more users on this leaderboard.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
