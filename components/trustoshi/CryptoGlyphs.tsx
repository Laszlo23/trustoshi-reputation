import { Bitcoin } from "lucide-react";
import { cn } from "@/lib/utils";

/** Lucide Bitcoin icon — use beside Ordinals / BTC copy */
export function BitcoinGlyph({ className }: { className?: string }) {
  return <Bitcoin className={cn("size-4 shrink-0 text-bitcoin", className)} aria-hidden />;
}

/** Base chain mark (simplified brand circle) — use beside rewards / staking */
export function BaseGlyph({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={cn("size-4 shrink-0 text-[#0052FF]", className)}
      aria-hidden
    >
      <circle cx="12" cy="12" r="10" fill="#0052FF" />
      <circle cx="12" cy="12" r="5.5" fill="#fff" opacity={0.95} />
    </svg>
  );
}
