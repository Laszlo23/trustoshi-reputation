import {
  PrismaClient,
  TaskType,
  PredictionOutcome,
  type Prisma,
} from "@prisma/client";
import { syncAllLeaderboardsFromDb } from "../lib/leaderboard-sync";

const prisma = new PrismaClient();

function fakeTxid(seed: string): string {
  const hex = "0123456789abcdef";
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  let out = "";
  let state = h >>> 0;
  for (let i = 0; i < 64; i++) {
    out += hex[state & 15];
    state = (Math.imul(state, 1103515245) + 12345 + i) >>> 0;
  }
  return out;
}

function ordinalArt(username: string, i: number): string {
  return `https://picsum.photos/seed/trustoshi-${username}-${i}/400/400`;
}

function avatarSvg(seed: string): string {
  return `https://api.dicebear.com/7.x/shapes/svg?seed=${encodeURIComponent(seed)}`;
}

async function main() {
  await prisma.bitcoinChainEvent.deleteMany();
  await prisma.ordinalAchievement.deleteMany();
  await prisma.prediction.deleteMany();
  await prisma.taskCompletion.deleteMany();
  await prisma.task.deleteMany();
  await prisma.user.deleteMany();

  const tasks = await Promise.all([
    prisma.task.create({
      data: {
        title: "Explain Bitcoin MEV",
        description: "Research note on mempool dynamics and miner extractable value.",
        type: TaskType.research,
        rewardRep: 120,
        ordinalEligible: true,
        questSlug: "protocol",
        questOrder: 1,
      },
    }),
    prisma.task.create({
      data: {
        title: "ETF flow prediction",
        description: "Will Bitcoin ETF inflows exceed $2B this week?",
        type: TaskType.prediction,
        rewardRep: 200,
        ordinalEligible: true,
        questSlug: "protocol",
        questOrder: 2,
      },
    }),
    prisma.task.create({
      data: {
        title: "Ship open source Lightning tool",
        description: "Publish a utility for node operators with README and tests.",
        type: TaskType.contribution,
        rewardRep: 350,
        ordinalEligible: true,
        questSlug: "protocol",
        questOrder: 3,
      },
    }),
    prisma.task.create({
      data: {
        title: "Lightning node guide",
        description: "Educational guide on running a reliable Lightning node.",
        type: TaskType.educational,
        rewardRep: 90,
        ordinalEligible: false,
        questSlug: "protocol",
        questOrder: 4,
      },
    }),
    prisma.task.create({
      data: {
        title: "Ordinal inscription QA",
        description: "Verify inscription pipeline and metadata integrity.",
        type: TaskType.contribution,
        rewardRep: 280,
        ordinalEligible: true,
        questSlug: "ordinals",
        questOrder: 5,
      },
    }),
    prisma.task.create({
      data: {
        title: "Halving macro thesis",
        description: "Structured prediction with resolution criteria.",
        type: TaskType.prediction,
        rewardRep: 220,
        ordinalEligible: true,
        questSlug: "macro",
        questOrder: 6,
      },
    }),
  ]);

  const userSpecs = [
    {
      username: "SatoshiBuilder",
      reputationScore: 8920,
      trustLevel: "Gold",
      predictionAccuracy: 82,
      tasksCompleted: 48,
      ordinalsEarned: 14,
      walletAddress: "bc1qsatoshibuildertrustoshi0000001",
    },
    {
      username: "MacroOracle",
      reputationScore: 7650,
      trustLevel: "Gold",
      predictionAccuracy: 79,
      tasksCompleted: 31,
      ordinalsEarned: 11,
      walletAddress: "bc1qmacrooracletrustoshi00000002",
    },
    {
      username: "LightningDev",
      reputationScore: 7120,
      trustLevel: "Silver",
      predictionAccuracy: 74,
      tasksCompleted: 58,
      ordinalsEarned: 9,
      walletAddress: "bc1qlightningdevtrustoshi0000003",
    },
    {
      username: "ResearchNode",
      reputationScore: 5980,
      trustLevel: "Silver",
      predictionAccuracy: 71,
      tasksCompleted: 64,
      ordinalsEarned: 6,
      walletAddress: "bc1qresearchnodetrustoshi00000004",
    },
    {
      username: "OrdinalSmith",
      reputationScore: 5210,
      trustLevel: "Silver",
      predictionAccuracy: 63,
      tasksCompleted: 22,
      ordinalsEarned: 18,
      walletAddress: "bc1qordinalsmithtrustoshi00000005",
    },
    {
      username: "BaseBandit",
      reputationScore: 4880,
      trustLevel: "Bronze",
      predictionAccuracy: 68,
      tasksCompleted: 36,
      ordinalsEarned: 7,
      walletAddress: "bc1qbasebandittrustoshi000000006",
    },
    {
      username: "StacksSensei",
      reputationScore: 4550,
      trustLevel: "Bronze",
      predictionAccuracy: 66,
      tasksCompleted: 29,
      ordinalsEarned: 8,
      walletAddress: "bc1qstackssenseitrustoshi00000007",
    },
    {
      username: "MempoolPoet",
      reputationScore: 4120,
      trustLevel: "Bronze",
      predictionAccuracy: 61,
      tasksCompleted: 41,
      ordinalsEarned: 5,
      walletAddress: "bc1qmempoolpoettrustoshi000000008",
    },
    {
      username: "HalvingHawk",
      reputationScore: 3890,
      trustLevel: "Bronze",
      predictionAccuracy: 72,
      tasksCompleted: 18,
      ordinalsEarned: 10,
      walletAddress: "bc1qhalvinghawktrustoshi000000009",
    },
    {
      username: "TaprootTina",
      reputationScore: 3340,
      trustLevel: "Bronze",
      predictionAccuracy: 58,
      tasksCompleted: 27,
      ordinalsEarned: 12,
      walletAddress: "bc1qtaproottinatrustoshi00000010",
    },
  ] as const;

  const users = await Promise.all(
    userSpecs.map((s) =>
      prisma.user.create({
        data: {
          ...s,
          avatarUrl: avatarSvg(s.username),
        },
      })
    )
  );

  const [u0, u1, u2, u3, u4, u5, u6, u7, u8, u9] = users;
  const [t0, t1, t2, t3, t4, t5] = tasks;

  await prisma.taskCompletion.createMany({
    data: [
      { userId: u0.id, taskId: t0.id },
      { userId: u0.id, taskId: t2.id },
      { userId: u0.id, taskId: t4.id },
      { userId: u1.id, taskId: t1.id },
      { userId: u1.id, taskId: t5.id },
      { userId: u2.id, taskId: t2.id },
      { userId: u2.id, taskId: t3.id },
      { userId: u2.id, taskId: t4.id },
      { userId: u3.id, taskId: t0.id },
      { userId: u3.id, taskId: t3.id },
      { userId: u4.id, taskId: t4.id },
      { userId: u4.id, taskId: t5.id },
      { userId: u5.id, taskId: t1.id },
      { userId: u5.id, taskId: t2.id },
      { userId: u6.id, taskId: t0.id },
      { userId: u6.id, taskId: t5.id },
      { userId: u7.id, taskId: t3.id },
      { userId: u7.id, taskId: t4.id },
      { userId: u8.id, taskId: t1.id },
      { userId: u8.id, taskId: t5.id },
      { userId: u9.id, taskId: t2.id },
      { userId: u9.id, taskId: t4.id },
    ],
  });

  const p0 = await prisma.prediction.create({
    data: {
      userId: u0.id,
      statement: "Bitcoin ETF inflows will exceed $2B this week.",
      category: "ETF",
      resolveAt: new Date(Date.now() + 86400000 * 7),
      resolvedOutcome: PredictionOutcome.correct,
      scoredAt: new Date(),
      stakeTotalWei: "4200000000000000000",
    },
  });

  await prisma.prediction.createMany({
    data: [
      {
        userId: u1.id,
        statement: "BTC closes above $100k before Q3.",
        category: "Price",
        resolvedOutcome: PredictionOutcome.pending,
        stakeTotalWei: "1800000000000000000",
      },
      {
        userId: u2.id,
        statement: "Major L2 announces unified liquidity upgrade.",
        category: "Tech",
        resolvedOutcome: PredictionOutcome.incorrect,
        scoredAt: new Date(),
        stakeTotalWei: "500000000000000000",
      },
      {
        userId: u3.id,
        statement: "Runes volume flips BRC-20 for one week.",
        category: "Ordinals",
        resolvedOutcome: PredictionOutcome.correct,
        scoredAt: new Date(),
        stakeTotalWei: "900000000000000000",
      },
      {
        userId: u4.id,
        statement: "First sovereign ETF adds self-custody option.",
        category: "Institutions",
        resolvedOutcome: PredictionOutcome.pending,
        stakeTotalWei: "1200000000000000000",
      },
      {
        userId: u5.id,
        statement: "Base sequencer revenue hits new ATH.",
        category: "L2",
        resolvedOutcome: PredictionOutcome.correct,
        scoredAt: new Date(),
        stakeTotalWei: "3000000000000000000",
      },
      {
        userId: u6.id,
        statement: "Stacks Nakamoto upgrade drives 2x active addresses.",
        category: "Stacks",
        resolvedOutcome: PredictionOutcome.pending,
        stakeTotalWei: "750000000000000000",
      },
      {
        userId: u7.id,
        statement: "Mempool clears sub-10 sat/vB for 72h.",
        category: "Mempool",
        resolvedOutcome: PredictionOutcome.incorrect,
        scoredAt: new Date(),
        stakeTotalWei: "200000000000000000",
      },
      {
        userId: u8.id,
        statement: "Post-halving hash rate dips less than 8%.",
        category: "Mining",
        resolvedOutcome: PredictionOutcome.correct,
        scoredAt: new Date(),
        stakeTotalWei: "2500000000000000000",
      },
      {
        userId: u9.id,
        statement: "Taproot spend share crosses 75%.",
        category: "Script",
        resolvedOutcome: PredictionOutcome.pending,
        stakeTotalWei: "400000000000000000",
      },
    ],
  });

  const achievementsData: Prisma.OrdinalAchievementCreateManyInput[] = [];

  const pushAch = (
    userId: string,
    username: string,
    items: Array<{
      title: string;
      description: string;
      rarity: string;
      sortOrder: number;
      inscriptionId?: string;
      satPoint?: string;
      imageIndex: number;
      sourcePredictionId?: string;
    }>
  ) => {
    for (const it of items) {
      const row: Prisma.OrdinalAchievementCreateManyInput = {
        userId,
        title: it.title,
        description: it.description,
        inscriptionId: it.inscriptionId ?? null,
        imageUrl: ordinalArt(username, it.imageIndex),
        rarity: it.rarity,
        satPoint: it.satPoint ?? null,
        commitTxid: fakeTxid(`${username}-${it.title}`),
        sortOrder: it.sortOrder,
      };
      if (it.sourcePredictionId) row.sourcePredictionId = it.sourcePredictionId;
      achievementsData.push(row);
    }
  };

  pushAch(u0.id, "SatoshiBuilder", [
    {
      title: "ETF flow oracle",
      description: "Correct major ETF flow call — inscription-ready proof hash committed on L1.",
      rarity: "legendary",
      sortOrder: 100,
      satPoint: "18,392,847:0",
      imageIndex: 1,
      sourcePredictionId: p0.id,
    },
    {
      title: "Lightning craftsman",
      description: "Shipped OSS tooling with peer review from 12+ operators.",
      rarity: "rare",
      sortOrder: 80,
      satPoint: "901,221:1",
      imageIndex: 2,
    },
    {
      title: "Protocol sage",
      description: "Completed the full protocol quest arc.",
      rarity: "uncommon",
      sortOrder: 60,
      imageIndex: 3,
    },
  ]);

  pushAch(u1.id, "MacroOracle", [
    {
      title: "Macro streak IV",
      description: "Top-decile accuracy across 24 resolved predictions.",
      rarity: "legendary",
      sortOrder: 95,
      satPoint: "420,069:0",
      imageIndex: 1,
    },
    {
      title: "Halving whisperer",
      description: "Structured thesis inscribed as commitment TX.",
      rarity: "rare",
      sortOrder: 70,
      imageIndex: 2,
    },
  ]);

  pushAch(u2.id, "LightningDev", [
    {
      title: "Channel reliability A+",
      description: "Node uptime & routing score in top 5% cohort.",
      rarity: "rare",
      sortOrder: 75,
      imageIndex: 1,
    },
    {
      title: "Educator badge",
      description: "Published guides adopted by 3+ communities.",
      rarity: "uncommon",
      sortOrder: 50,
      imageIndex: 2,
    },
  ]);

  pushAch(u3.id, "ResearchNode", [
    {
      title: "Deep research node",
      description: "Cross-domain citations across MEV, L2, and custody.",
      rarity: "rare",
      sortOrder: 72,
      imageIndex: 1,
    },
    {
      title: "Runes foresight",
      description: "Called Runes vs BRC-20 rotation early.",
      rarity: "uncommon",
      sortOrder: 55,
      imageIndex: 2,
    },
  ]);

  pushAch(u4.id, "OrdinalSmith", [
    {
      title: "Inscription artisan",
      description: "18 ordinals earned — highest collection depth in cohort.",
      rarity: "mythic",
      sortOrder: 110,
      satPoint: "1,000,001:0",
      imageIndex: 1,
    },
    {
      title: "Recursive guardian",
      description: "Verified recursive inscription bundle.",
      rarity: "legendary",
      sortOrder: 90,
      imageIndex: 2,
    },
    {
      title: "Rare sats hunter",
      description: "Documented uncommon sat classifications.",
      rarity: "rare",
      sortOrder: 65,
      imageIndex: 3,
    },
  ]);

  pushAch(u5.id, "BaseBandit", [
    {
      title: "L2 velocity",
      description: "High-signal Base activity correlated with on-time predictions.",
      rarity: "uncommon",
      sortOrder: 48,
      imageIndex: 1,
    },
  ]);

  pushAch(u6.id, "StacksSensei", [
    {
      title: "Clarity pioneer",
      description: "Stacks contract reads/writes with clean attestations.",
      rarity: "rare",
      sortOrder: 68,
      imageIndex: 1,
    },
    {
      title: "STX conviction",
      description: "Long-horizon staking narrative backed by data.",
      rarity: "uncommon",
      sortOrder: 52,
      imageIndex: 2,
    },
  ]);

  pushAch(u7.id, "MempoolPoet", [
    {
      title: "Fee market bard",
      description: "Narrated mempool drama with predictive fee bands.",
      rarity: "uncommon",
      sortOrder: 45,
      imageIndex: 1,
    },
  ]);

  pushAch(u8.id, "HalvingHawk", [
    {
      title: "Halving cycle seer",
      description: "Mining stress model validated post-halving.",
      rarity: "legendary",
      sortOrder: 88,
      satPoint: "210,000:0",
      imageIndex: 1,
    },
  ]);

  pushAch(u9.id, "TaprootTina", [
    {
      title: "Taproot maximalist",
      description: "Spend-path analysis cited by wallet teams.",
      rarity: "rare",
      sortOrder: 62,
      imageIndex: 1,
    },
    {
      title: "Script puzzle solver",
      description: "Solved timelock + multisig challenge quest.",
      rarity: "uncommon",
      sortOrder: 44,
      imageIndex: 2,
    },
  ]);

  await prisma.ordinalAchievement.createMany({ data: achievementsData });

  const chainRows: Prisma.BitcoinChainEventCreateManyInput[] = [];
  const baseBlock = 820_100;

  for (let ui = 0; ui < users.length; ui++) {
    const u = users[ui];
    const un = userSpecs[ui].username;
    for (let j = 0; j < 4; j++) {
      const k = `${un}-chain-${j}`;
      chainRows.push({
        userId: u.id,
        kind: j === 0 ? "inscription_sealed" : j === 1 ? "commitment_anchor" : j === 2 ? "reputation_root" : "attestation",
        title:
          j === 0
            ? "Ordinal inscription sealed"
            : j === 1
              ? "Reputation commitment anchored"
              : j === 2
                ? "Merkle root published"
                : "Social graph attestation",
        detail:
          j === 0
            ? `Content linked to sat range — demo inscription ${j + 1} for @${un}`
            : `Hash published in coinbase-adjacent metadata (simulated).`,
        txid: fakeTxid(k),
        blockHeight: baseBlock + ui * 12 + j * 3,
      });
    }
  }

  await prisma.bitcoinChainEvent.createMany({ data: chainRows });

  await syncAllLeaderboardsFromDb();

  console.log("Seed complete: 10 users, tasks, predictions, ordinal achievements, Bitcoin chain events.");
}

main()
  .then(() => prisma.$disconnect())
  .catch((e) => {
    console.error(e);
    process.exit(1);
  });
