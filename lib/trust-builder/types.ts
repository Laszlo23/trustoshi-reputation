export type TrustBuilderDailyTask = {
  id: string;
  label: string;
  rep: number;
  /** Demo UI only until completions are persisted */
  done: boolean;
};

export type SponsoredTrustTask = {
  id: string;
  sponsorName: string;
  sponsorUrl: string;
  logoUrl?: string;
  title: string;
  description: string;
  bonusRep: number;
  ctaLabel: string;
  ctaUrl: string;
  disclosure: string;
};
