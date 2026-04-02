import type { SocialLinkRow } from "@/lib/profile/types";

/**
 * Best-effort outbound links from @username for profile UI.
 * Users can replace with verified links when account linking ships.
 */
export function buildCanonicalSocialLinks(username: string): SocialLinkRow[] {
  const u = encodeURIComponent(username);
  return [
    { platform: "X", status: "Public profile", url: `https://x.com/${u}` },
    { platform: "Farcaster", status: "Warpcast lookup", url: `https://warpcast.com/${u}` },
    { platform: "TikTok", status: "Public profile", url: `https://www.tiktok.com/@${u}` },
    { platform: "Instagram", status: "Public profile", url: `https://www.instagram.com/${u}/` },
    { platform: "Facebook", status: "Public profile", url: `https://www.facebook.com/${u}` },
    { platform: "LinkedIn", status: "Public profile", url: `https://www.linkedin.com/in/${u}/` },
    { platform: "YouTube", status: "Channel lookup", url: `https://www.youtube.com/@${u}` },
    { platform: "GitHub", status: "Public profile", url: `https://github.com/${u}` },
    { platform: "Lens", status: "Hey.xyz lookup", url: `https://hey.xyz/u/lens/${u}` },
    { platform: "Discord", status: "App · add friend in-client", url: "https://discord.com/channels/@me" },
  ];
}
