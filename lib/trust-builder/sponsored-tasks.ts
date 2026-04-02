import type { SponsoredTrustTask } from "@/lib/trust-builder/types";

/** Static v1 — swap for DB-backed list when sponsor tooling ships */
export const SPONSORED_TRUST_TASKS: SponsoredTrustTask[] = [
  {
    id: "sponsor-base-defi-review",
    sponsorName: "Base DeFi Collective",
    sponsorUrl: "https://base.org",
    title: "Protocol stress-test write-up",
    description:
      "Pick one new Base lending or DEX venue, summarize architecture, and list two concrete risk vectors. Submissions reviewed by sponsors.",
    bonusRep: 120,
    ctaLabel: "View brief",
    ctaUrl: "https://base.org",
    disclosure: "Sponsored — reward pool funded by partner; Trustoshi verifies completion rules.",
  },
  {
    id: "sponsor-ordinal-signal",
    sponsorName: "Ordinal Signal Labs",
    sponsorUrl: "https://bitcoin.org",
    title: "Inscribe a one-line conviction",
    description:
      "Mint a short thesis as an Ordinal-linked proof-of-conviction (demo flow). Bonus rep when the linked prediction resolves.",
    bonusRep: 80,
    ctaLabel: "Learn more",
    ctaUrl: "/tasks",
    disclosure: "Sponsored — promotional placement; fees may apply at mint.",
  },
];
