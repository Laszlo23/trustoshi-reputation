"use client";

import { useCallback, useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Sheet, SheetContent } from "@/components/ui/sheet";
import { Sidebar, SidebarDrawerBody } from "@/components/layout/Sidebar";
import { TopBar } from "@/components/layout/TopBar";
import { ProfileSampleFooterToggle } from "@/components/layout/ProfileSampleFooter";
import { FooterAssistantButton } from "@/components/layout/FooterAssistantButton";
import { AssistantProvider } from "@/components/assistant/AssistantContext";
import { AssistantSheet } from "@/components/assistant/AssistantSheet";

export function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isHome = pathname === "/";

  const [expanded, setExpanded] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const w = typeof window !== "undefined" ? window.innerWidth : 1024;
    if (w >= 768 && w < 1024) {
      setExpanded(false);
    }
  }, []);

  const toggleExpanded = useCallback(() => {
    setExpanded((e) => !e);
  }, []);

  const sidebarVar = expanded ? "240px" : "72px";

  return (
    <AssistantProvider>
    <div
      className="min-h-screen"
      style={{ ["--sidebar-w" as string]: sidebarVar }}
    >
      <Sidebar expanded={expanded} onToggleExpanded={toggleExpanded} />

      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetContent
          side="left"
          showCloseButton
          className="w-[280px] max-w-[85vw] border-[#1e1e25] bg-[#121218] p-0"
        >
          <SidebarDrawerBody onNavigate={() => setMobileOpen(false)} />
        </SheetContent>
      </Sheet>

      <div
        className={cn(
          "flex min-h-screen flex-col transition-[margin] duration-200 ease-out md:ml-[var(--sidebar-w)]"
        )}
      >
        <TopBar onOpenSidebar={() => setMobileOpen(true)} />
        <main
          className={cn(
            "w-full flex-1",
            isHome
              ? "max-w-none"
              : "mx-auto max-w-7xl px-8 py-6 md:py-8"
          )}
        >
          {children}
        </main>
        <footer
          className={cn(
            "shrink-0 border-t border-[#1e1e25] bg-[#0b0b0f]/90 backdrop-blur-md",
            isHome ? "px-4 py-3 sm:px-6" : "px-4 py-3 sm:px-6 md:px-8"
          )}
        >
          <div
            className={cn(
              "flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between",
              !isHome && "mx-auto max-w-7xl"
            )}
          >
            <FooterAssistantButton />
            <ProfileSampleFooterToggle />
          </div>
        </footer>
      </div>
    </div>
    <AssistantSheet />
    </AssistantProvider>
  );
}
