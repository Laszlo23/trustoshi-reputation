"use client";

import { Button } from "@/components/ui/button";
import { useAssistant } from "@/components/assistant/AssistantContext";
import { Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

export function SidebarAssistantTrigger({
  expanded,
  railCollapsed = false,
  placement = "walletStack",
  className,
  onBeforeOpen,
}: {
  expanded: boolean;
  /** When true, match collapsed rail wallet buttons (h-10 w-10, centered). */
  railCollapsed?: boolean;
  /** `walletStack` matches wallet row styling; `footer` is compact for app footer. */
  placement?: "walletStack" | "footer";
  className?: string;
  onBeforeOpen?: () => void;
}) {
  const { openAssistant } = useAssistant();

  const isFooter = placement === "footer";
  const showLabel = expanded && !isFooter;

  return (
    <Button
      type="button"
      variant="ghost"
      title="Trustoshi Assistant"
      aria-label="Open Trustoshi Assistant"
      onClick={() => {
        onBeforeOpen?.();
        openAssistant();
      }}
      className={cn(
        "gap-2 border border-transparent text-fuchsia-200/95 transition-[box-shadow,transform] duration-200 hover:text-[#f5f5f5]",
        isFooter &&
          "h-9 shrink-0 gap-2 rounded-lg border-fuchsia-500/25 bg-[#0d0d12] px-3 hover:border-fuchsia-500/40 hover:bg-fuchsia-500/10 motion-safe:animate-trustoshiAssistantRing",
        !isFooter &&
          railCollapsed &&
          "size-10 shrink-0 justify-center rounded-xl border-fuchsia-500/40 bg-[#0d0d12] px-0 shadow-[0_0_0_1px_rgba(217,70,239,0.1)] hover:bg-fuchsia-500/10 motion-safe:animate-trustoshiAssistantRing",
        !isFooter &&
          !railCollapsed &&
          "h-10 w-full justify-start rounded-xl border-[#1e1e25] bg-[#0d0d12]/80 px-3 hover:border-fuchsia-500/30 hover:bg-fuchsia-500/5 motion-safe:animate-trustoshiAssistantRing",
        className
      )}
    >
      <Sparkles className="size-5 shrink-0 text-bitcoin" aria-hidden />
      {showLabel ? (
        <span className="text-sm font-medium">AI Chat</span>
      ) : null}
      {isFooter ? (
        <span className="hidden text-xs font-medium sm:inline">AI Chat</span>
      ) : null}
    </Button>
  );
}
