"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { UserRound } from "lucide-react";
import { cn } from "@/lib/utils";
import { useWalletAddress } from "@/components/trustoshi/WalletConnect";

export function SidebarProfileLink({
  expanded,
  onNavigate,
  mode,
}: {
  expanded: boolean;
  onNavigate?: () => void;
  mode: "rail" | "drawer";
}) {
  const pathname = usePathname();
  const [address] = useWalletAddress();

  const href = address ? "/profile/me" : "/dashboard";
  const showLabels = mode === "drawer" || expanded;
  const active = pathname.startsWith("/profile/");

  return (
    <Link
      href={href}
      title={showLabels ? undefined : "Profile"}
      onClick={onNavigate}
      className={cn(
        "flex items-center gap-3 rounded-lg py-2.5 text-sm font-medium transition-all duration-200 hover:scale-[1.02]",
        mode === "rail" && expanded && "px-3",
        mode === "rail" && !expanded && "justify-center px-0",
        mode === "drawer" && "px-3",
        active &&
          (showLabels
            ? "border-l-[3px] border-bitcoin bg-bitcoin/10 text-bitcoin shadow-[0_0_20px_rgba(247,147,26,0.18)]"
            : "text-bitcoin shadow-[0_0_18px_rgba(247,147,26,0.28)]"),
        !active &&
          "border-l-[3px] border-transparent text-[#9ca3af] hover:bg-[#1a1a22] hover:text-[#f5f5f5]",
        active && !showLabels && "bg-bitcoin/15"
      )}
    >
      <UserRound className="size-5 shrink-0" aria-hidden />
      {showLabels ? <span className="truncate">Profile</span> : null}
    </Link>
  );
}
