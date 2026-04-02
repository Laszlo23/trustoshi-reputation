"use client";

import { SidebarAssistantTrigger } from "@/components/layout/SidebarAssistantTrigger";

/** Footer row control; opens the same assistant sheet as the sidebar trigger. */
export function FooterAssistantButton() {
  return (
    <SidebarAssistantTrigger
      expanded={false}
      railCollapsed={false}
      placement="footer"
    />
  );
}
