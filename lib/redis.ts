import Redis from "ioredis";

export type LeaderboardCategory =
  | "reputation"
  | "predictors"
  | "builders"
  | "researchers";

const KEY_PREFIX = "trustoshi:lb:";

function key(cat: LeaderboardCategory): string {
  return `${KEY_PREFIX}${cat}`;
}

/** In-memory ZSET simulation for dev without Redis */
class MemoryZSet {
  private scores = new Map<string, number>();

  zadd(member: string, score: number): void {
    this.scores.set(member, score);
  }

  zrem(member: string): void {
    this.scores.delete(member);
  }

  zrevrangeWithScores(limit: number): { member: string; score: number }[] {
    return Array.from(this.scores.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, limit)
      .map(([member, score]) => ({ member, score }));
  }

  clear(): void {
    this.scores.clear();
  }
}

const memoryStores = new Map<LeaderboardCategory, MemoryZSet>();

function getMemory(cat: LeaderboardCategory): MemoryZSet {
  let s = memoryStores.get(cat);
  if (!s) {
    s = new MemoryZSet();
    memoryStores.set(cat, s);
  }
  return s;
}

let redisClient: Redis | null = null;

function getRedis(): Redis | null {
  const url = process.env.REDIS_URL;
  if (!url) return null;
  if (!redisClient) {
    redisClient = new Redis(url, { maxRetriesPerRequest: 2, lazyConnect: true });
  }
  return redisClient;
}

export async function leaderboardZadd(
  category: LeaderboardCategory,
  memberId: string,
  score: number
): Promise<void> {
  const r = getRedis();
  if (r) {
    await r.zadd(key(category), score, memberId);
    return;
  }
  getMemory(category).zadd(memberId, score);
}

export async function leaderboardZrem(category: LeaderboardCategory, memberId: string): Promise<void> {
  const r = getRedis();
  if (r) {
    await r.zrem(key(category), memberId);
    return;
  }
  getMemory(category).zrem(memberId);
}

export async function leaderboardTop(
  category: LeaderboardCategory,
  limit: number
): Promise<{ member: string; score: number }[]> {
  const r = getRedis();
  if (r) {
    const rows = await r.zrevrange(key(category), 0, limit - 1, "WITHSCORES");
    const out: { member: string; score: number }[] = [];
    for (let i = 0; i < rows.length; i += 2) {
      out.push({ member: rows[i], score: parseFloat(rows[i + 1]) });
    }
    return out;
  }
  return getMemory(category).zrevrangeWithScores(limit);
}

export async function disconnectRedis(): Promise<void> {
  if (redisClient) {
    await redisClient.quit();
    redisClient = null;
  }
}
