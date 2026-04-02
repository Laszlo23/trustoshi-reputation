const KEY = "trustoshi_streak_v1";

type StreakData = { count: number; lastDay: string };

function dayKey(d = new Date()) {
  return d.toISOString().slice(0, 10);
}

export function readStreak(): StreakData {
  if (typeof window === "undefined") return { count: 0, lastDay: "" };
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return { count: 0, lastDay: "" };
    return JSON.parse(raw) as StreakData;
  } catch {
    return { count: 0, lastDay: "" };
  }
}

/** Call on meaningful action (task complete, visit dashboard). */
export function bumpStreak(): StreakData {
  if (typeof window === "undefined") return { count: 0, lastDay: "" };
  const today = dayKey();
  const prev = readStreak();
  if (prev.lastDay === today) return prev;
  const yesterday = dayKey(new Date(Date.now() - 86400000));
  const count = prev.lastDay === yesterday ? prev.count + 1 : 1;
  const next = { count, lastDay: today };
  localStorage.setItem(KEY, JSON.stringify(next));
  return next;
}
