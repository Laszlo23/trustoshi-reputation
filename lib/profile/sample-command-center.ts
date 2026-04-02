import type { ProfileViewModel } from "@/lib/profile/types";
import { buildCanonicalSocialLinks } from "@/lib/profile/canonical-social-links";

/**
 * Prototype-only overlay. Enable with NEXT_PUBLIC_PROFILE_USE_SAMPLE_DATA=true.
 * Merges illustrative multi-chain / social / feed rows without replacing real hero stats.
 */
export function mergeSampleOverlay(vm: ProfileViewModel): ProfileViewModel {
  const sampleTimeline = [
    {
      id: "sample-1",
      at: new Date().toISOString(),
      title: "Joined Base protocol (demo)",
      detail: "Illustrative activity — not from indexer",
      kind: "sample" as const,
    },
    {
      id: "sample-2",
      at: new Date(Date.now() - 86400000 * 3).toISOString(),
      title: "NFT mint on Zora (demo)",
      detail: "Sample row for UI development",
      kind: "sample" as const,
    },
  ];

  const sampleFeed = [
    {
      id: "sf-1",
      at: new Date().toISOString(),
      message: "@basedev increased trust score +5 (sample)",
      kind: "sample" as const,
    },
    {
      id: "sf-2",
      at: new Date(Date.now() - 3600000).toISOString(),
      message: "Protocol verified this address (sample)",
      kind: "sample" as const,
    },
  ];

  const extraChains = [
    { id: "eth", label: "Ethereum (sample)", score: 92, accent: "neutral" as const },
    { id: "sol", label: "Solana (sample)", score: 74, accent: "neutral" as const },
    { id: "pol", label: "Polygon (sample)", score: 69, accent: "neutral" as const },
  ];

  const u = vm.hero.username;

  return {
    ...vm,
    flags: { useSampleData: true },
    ring: vm.ring.map((s) => {
      if (s.key === "community" && s.value < 40) return { ...s, value: Math.max(s.value, 72) };
      return s;
    }),
    chains: [...vm.chains, ...extraChains],
    social: {
      links: buildCanonicalSocialLinks(u).map((row, i) => ({
        ...row,
        verified: i === 0,
        status: i === 0 ? "Verified (sample)" : `${row.status} (sample)`,
      })),
      trustedBy: [
        { handle: "@devbuilder", mutualScore: 88 },
        { handle: "@cryptoangel", mutualScore: 76 },
        { handle: "@basedegen", mutualScore: 71 },
        { handle: "@ethresearch", mutualScore: 82 },
      ],
    },
    intel: [
      ...vm.intel,
      { label: "Rug interaction risk (sample)", value: "LOW", hint: "Illustrative" },
      { label: "Transaction consistency (sample)", value: "STRONG", hint: "Illustrative" },
      { label: "Gas efficiency (sample)", value: "A", hint: "Illustrative" },
    ],
    base: {
      ...vm.base,
      sampleDecoration: {
        activityScore: 88,
        transactions: 143,
        protocolsUsed: 12,
        gasTier: "A",
        defiLevel: "High",
        nftLevel: "Medium",
        badges: ["Base Early User", "Base DeFi Explorer", "Base NFT Collector"],
      },
    },
    timeline: [...sampleTimeline, ...vm.timeline].sort(
      (a, b) => new Date(b.at).getTime() - new Date(a.at).getTime()
    ),
    feed: [...sampleFeed, ...vm.feed].slice(0, 20),
  };
}

/** Build-time default (also used for SSR / first paint). */
export function profileUseSampleData(): boolean {
  return process.env.NEXT_PUBLIC_PROFILE_USE_SAMPLE_DATA === "true";
}

export const PROFILE_SAMPLE_LS_KEY = "trustoshi_profile_sample";

export const PROFILE_SAMPLE_CHANGED_EVENT = "trustoshi-profile-sample-changed";

/** Effective preference on the client: localStorage `0` / `1` overrides env when set. */
export function readProfileSampleEffective(): boolean {
  if (typeof window === "undefined") return profileUseSampleData();
  const ls = window.localStorage.getItem(PROFILE_SAMPLE_LS_KEY);
  if (ls === "0") return false;
  if (ls === "1") return true;
  return profileUseSampleData();
}

export function setProfileSampleEffective(enabled: boolean): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(PROFILE_SAMPLE_LS_KEY, enabled ? "1" : "0");
  window.dispatchEvent(new CustomEvent(PROFILE_SAMPLE_CHANGED_EVENT));
}
