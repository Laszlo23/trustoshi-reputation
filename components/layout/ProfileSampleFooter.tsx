"use client";

import { FlaskConical } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useProfileSampleEffective } from "@/components/profile/useProfileSampleEffective";
import { setProfileSampleEffective } from "@/lib/profile/sample-command-center";
import { cn } from "@/lib/utils";

/** Dev / demo toggle — kept out of the sidebar (footer strip). */
export function ProfileSampleFooterToggle() {
  const on = useProfileSampleEffective();

  return (
    <div className="flex flex-wrap items-center gap-2 sm:gap-3">
      <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-[#6b7280]">
        <FlaskConical className="size-3.5 text-amber-200/70" aria-hidden />
        Sample profile
      </span>
      <div className="inline-flex rounded-lg border border-[#2a2a33] bg-[#0d0d12] p-0.5">
        <Button
          type="button"
          variant="ghost"
          size="sm"
          className={cn(
            "h-7 rounded-md px-3 text-xs",
            on
              ? "bg-amber-500/15 text-amber-100 hover:bg-amber-500/20 hover:text-amber-50"
              : "text-[#9ca3af] hover:bg-[#1a1a22] hover:text-[#f5f5f5]"
          )}
          aria-pressed={on}
          onClick={() => setProfileSampleEffective(!on)}
        >
          {on ? "On" : "Off"}
        </Button>
      </div>
    </div>
  );
}
