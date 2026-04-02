"use client";

import Link from "next/link";
import Image from "next/image";
import { Menu, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAssistant } from "@/components/assistant/AssistantContext";

export function TopBar({ onOpenSidebar }: { onOpenSidebar: () => void }) {
  const { openAssistant } = useAssistant();

  return (
    <header className="sticky top-0 z-20 flex h-14 shrink-0 items-center gap-2 border-b border-[#1e1e25] bg-[#0b0b0f]/90 px-3 backdrop-blur-md md:hidden">
      <Button
        type="button"
        variant="ghost"
        size="icon-sm"
        className="text-[#f5f5f5]"
        aria-label="Open navigation"
        onClick={onOpenSidebar}
      >
        <Menu className="size-5" />
      </Button>
      <Link href="/" className="flex min-w-0 flex-1 items-center gap-2">
        <Image
          src="/trustoshiLogo.png"
          alt=""
          width={32}
          height={32}
          className="size-8 shrink-0 object-contain"
        />
        <span className="truncate font-heading text-sm font-semibold tracking-tight text-[#f5f5f5]">
          Trustoshi
        </span>
      </Link>
      <Button
        type="button"
        variant="ghost"
        size="icon-sm"
        className="shrink-0 text-bitcoin"
        aria-label="Open Trustoshi Assistant"
        title="Assistant"
        onClick={openAssistant}
      >
        <Sparkles className="size-5" />
      </Button>
    </header>
  );
}
