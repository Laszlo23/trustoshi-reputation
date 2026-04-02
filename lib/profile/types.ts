/** JSON-serializable payload from server (Prisma → plain objects) */
export type ProfileAchievement = {
  id: string;
  title: string;
  description: string | null;
  inscriptionId: string | null;
  imageUrl: string | null;
  rarity: string;
  satPoint: string | null;
  commitTxid: string | null;
  createdAt: string;
};

export type ProfileChainEvent = {
  id: string;
  kind: string;
  title: string;
  detail: string | null;
  txid: string;
  blockHeight: number;
  createdAt: string;
};

export type ProfilePrediction = {
  id: string;
  statement: string;
  category: string;
  createdAt: string;
  resolvedOutcome: string;
  stakeTotalWei: string;
};

export type ProfileCompletion = {
  id: string;
  completedAt: string;
  task: { id: string; title: string; type: string };
};

export type ProfileUserPayload = {
  id: string;
  username: string;
  walletAddress: string | null;
  reputationScore: number;
  trustLevel: string;
  predictionAccuracy: number;
  tasksCompleted: number;
  ordinalsEarned: number;
  avatarUrl: string | null;
  createdAt: string;
  achievements: ProfileAchievement[];
  chainEvents: ProfileChainEvent[];
  predictions: ProfilePrediction[];
  completions: ProfileCompletion[];
};

export type TrustRingSegment = {
  key: "reliability" | "activity" | "community" | "onchain";
  label: string;
  value: number;
};

export type ChainLane = {
  id: string;
  label: string;
  score: number;
  accent: "bitcoin" | "base" | "stacks" | "neutral";
};

export type SocialLinkRow = {
  platform: string;
  status: string;
  verified?: boolean;
  /** When set, the row is a clickable outbound profile link */
  url?: string;
};

export type TrustedByRow = {
  handle: string;
  mutualScore?: number;
};

export type IntelMetric = {
  label: string;
  value: string;
  hint?: string;
};

export type ActivityEvent = {
  id: string;
  at: string;
  title: string;
  detail?: string;
  kind: "task" | "achievement" | "prediction" | "sample" | "chain";
  txid?: string;
  blockHeight?: number;
};

export type TrustFeedItem = {
  id: string;
  at: string;
  message: string;
  kind: "event" | "sample";
};

export type BaseMonthlyBucket = {
  month: string;
  count: number;
};

export type ProfileViewModel = {
  hero: {
    username: string;
    walletShort: string | null;
    avatarUrl: string | null;
    trustLevel: string;
    displayScore: number;
    rawReputation: number;
    /** Short intro line derived from profile stats (or placeholder for new users) */
    intro: string;
  };
  ring: TrustRingSegment[];
  base: {
    totalStakeEth: string;
    predictionCount: number;
    taskCompletionCount: number;
    monthlyActivity: BaseMonthlyBucket[];
    /** Filled only when sample overlay is on — labeled in UI */
    sampleDecoration?: {
      activityScore: number;
      transactions: number;
      protocolsUsed: number;
      gasTier: string;
      defiLevel: string;
      nftLevel: string;
      badges: string[];
    };
  };
  chains: ChainLane[];
  social: { links: SocialLinkRow[]; trustedBy: TrustedByRow[] };
  intel: IntelMetric[];
  achievements: ProfileAchievement[];
  /** Bitcoin-style anchors (demo / seeded). */
  chainLedger: ProfileChainEvent[];
  predictions: ProfilePrediction[];
  completions: ProfileCompletion[];
  timeline: ActivityEvent[];
  feed: TrustFeedItem[];
  milestone: { nextTarget: number; label: string; perks: string[] };
  flags: { useSampleData: boolean };
};
