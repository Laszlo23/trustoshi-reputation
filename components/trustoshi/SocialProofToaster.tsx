"use client";

import { useEffect, useRef } from "react";
import { toast } from "sonner";

const MESSAGES = [
  () => toast.message("Trustoshi", { description: "@SatoshiBuilder inscribed a Trustoshi Ordinal." }),
  () => toast.message("Trustoshi", { description: "3 builders staked on @MacroOracle on Base." }),
  () => toast.message("Trustoshi", { description: "@LightningDev completed a Lightning quest — +350 rep." }),
  () => toast.message("Trustoshi", { description: "Limited Ordinal slot: 2 high-signal missions left today." }),
  () => toast.message("Trustoshi", { description: "@ResearchNode hit a 7-day streak. Proof compounds." }),
];

/** Staggered social-proof toasts for stickiness (demo stream). */
export function SocialProofToaster() {
  const mounted = useRef(false);

  useEffect(() => {
    if (mounted.current) return;
    mounted.current = true;

    const tick = () => {
      if (Math.random() > 0.55) return;
      const pick = MESSAGES[Math.floor(Math.random() * MESSAGES.length)];
      pick();
    };

    const id = window.setInterval(tick, 28000);
    const first = window.setTimeout(tick, 12000);
    return () => {
      window.clearInterval(id);
      window.clearTimeout(first);
    };
  }, []);

  return null;
}
