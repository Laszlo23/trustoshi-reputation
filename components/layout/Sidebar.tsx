"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Trophy,
  CheckSquare,
  BarChart3,
  PanelLeftClose,
  PanelLeft,
  Flame,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { WalletConnectBar } from "@/components/trustoshi/WalletConnect";
import { StacksConnectBar } from "@/components/trustoshi/StacksConnectBar";
import { BaseConnectBar } from "@/components/trustoshi/BaseConnectBar";
import { SidebarProfileLink } from "@/components/layout/SidebarProfileLink";
import { SidebarAssistantTrigger } from "@/components/layout/SidebarAssistantTrigger";

export const SIDEBAR_NAV = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/leaderboard", label: "Leaderboard", icon: Trophy },
  { href: "/tasks", label: "Tasks", icon: CheckSquare },
  { href: "/trust-builder", label: "Trust Builder", icon: Flame },
  { href: "/predictions", label: "Predictions", icon: BarChart3 },
] as const;

export function SidebarNavLinks({
  expanded,
  onNavigate,
  mode,
}: {
  expanded: boolean;
  onNavigate?: () => void;
  mode: "rail" | "drawer";
}) {
  const pathname = usePathname();
  const showLabels = mode === "drawer" || expanded;

  return (
    <nav className="flex flex-col gap-1.5" aria-label="Main">
      {SIDEBAR_NAV.map((item) => {
        const Icon = item.icon;
        const active =
          pathname === item.href || pathname.startsWith(`${item.href}/`);
        return (
          <Link
            key={item.href}
            href={item.href}
            title={showLabels ? undefined : item.label}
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
            <Icon className="size-5 shrink-0" aria-hidden />
            {showLabels ? <span>{item.label}</span> : null}
          </Link>
        );
      })}
    </nav>
  );
}

function SidebarWalletBlock({
  expanded,
  mode,
  onNavigate,
}: {
  expanded: boolean;
  mode: "rail" | "drawer";
  onNavigate?: () => void;
}) {
  const railCollapsed = mode === "rail" && !expanded;
  const showFullCopy = mode === "drawer" || expanded;

  return (
    <div
      className={cn(
        "shrink-0 border-t border-[#1e1e25]",
        railCollapsed ? "bg-[#0d0d12]/50 px-1.5 py-3" : "bg-transparent px-2 py-3 md:px-3",
        mode === "drawer" && "px-3 py-4"
      )}
    >
      {showFullCopy ? (
        <p className="mb-2 px-1 text-[10px] font-semibold uppercase tracking-wider text-[#6b7280]">
          Wallets
        </p>
      ) : null}
      <div
        className={cn(
          "flex flex-col gap-3",
          railCollapsed && "items-center gap-3.5"
        )}
      >
        <WalletConnectBar compact stacked railCollapsed={railCollapsed} />
        <StacksConnectBar compact stacked railCollapsed={railCollapsed} />
        <BaseConnectBar
          compact
          stacked
          railCollapsed={railCollapsed}
          className={cn(
            !railCollapsed && "w-full justify-stretch",
            showFullCopy && !railCollapsed && "justify-start"
          )}
        />
        <div
          className={cn(
            "pt-1",
            railCollapsed ? "flex w-full justify-center" : "w-full"
          )}
        >
          <SidebarAssistantTrigger
            expanded={showFullCopy}
            railCollapsed={railCollapsed}
            placement="walletStack"
            onBeforeOpen={onNavigate}
          />
        </div>
      </div>
    </div>
  );
}

function SidebarCollapseControl({
  expanded,
  onToggleExpanded,
}: {
  expanded: boolean;
  onToggleExpanded: () => void;
}) {
  return (
    <div className="flex shrink-0 border-t border-[#1e1e25] p-2">
      <Button
        type="button"
        variant="ghost"
        className={cn(
          "h-10 w-full gap-2 rounded-lg text-[#9ca3af] hover:bg-[#1a1a22] hover:text-[#f5f5f5]",
          expanded ? "justify-start px-3" : "justify-center px-0"
        )}
        aria-label={expanded ? "Collapse sidebar" : "Expand sidebar"}
        onClick={onToggleExpanded}
      >
        {expanded ? (
          <>
            <PanelLeftClose className="size-5 shrink-0" aria-hidden />
            <span className="text-xs font-medium">Close</span>
          </>
        ) : (
          <PanelLeft className="size-5 shrink-0" aria-hidden />
        )}
      </Button>
    </div>
  );
}

export function Sidebar({
  expanded,
  onToggleExpanded,
}: {
  expanded: boolean;
  onToggleExpanded: () => void;
}) {
  return (
    <aside
      className={cn(
        "fixed inset-y-0 left-0 z-30 hidden flex-col border-r border-[#1e1e25] bg-[#121218] transition-[width] duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] md:flex",
        expanded ? "w-[240px]" : "w-[72px]"
      )}
    >
      <div
        className={cn(
          "flex shrink-0 items-center gap-2 border-b border-[#1e1e25] py-3",
          expanded ? "px-3" : "justify-center px-1"
        )}
      >
        <Link href="/" className="flex min-w-0 items-center gap-2">
          <Image
            src="/trustoshiLogo.png"
            alt=""
            width={36}
            height={36}
            className="size-9 shrink-0 object-contain"
          />
          {expanded ? (
            <span className="truncate font-heading text-sm font-semibold tracking-tight text-[#f5f5f5]">
              Trustoshi
            </span>
          ) : null}
        </Link>
      </div>

      <div className="flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto overflow-x-hidden px-2 py-3">
        <SidebarNavLinks expanded={expanded} mode="rail" />
        <SidebarProfileLink expanded={expanded} mode="rail" />
      </div>

      <SidebarWalletBlock expanded={expanded} mode="rail" />

      <SidebarCollapseControl expanded={expanded} onToggleExpanded={onToggleExpanded} />
    </aside>
  );
}

export function SidebarDrawerBody({ onNavigate }: { onNavigate: () => void }) {
  return (
    <div className="flex h-full min-h-0 flex-col bg-[#121218]">
      <div className="flex shrink-0 items-center gap-2 border-b border-[#1e1e25] p-4">
        <Image
          src="/trustoshiLogo.png"
          alt=""
          width={40}
          height={40}
          className="size-10 object-contain"
        />
        <span className="font-heading text-base font-semibold tracking-tight text-[#f5f5f5]">
          Trustoshi
        </span>
      </div>
      <div className="flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto p-3">
        <SidebarNavLinks expanded mode="drawer" onNavigate={onNavigate} />
        <SidebarProfileLink expanded mode="drawer" onNavigate={onNavigate} />
      </div>
      <SidebarWalletBlock expanded mode="drawer" onNavigate={onNavigate} />
    </div>
  );
}
