"use client";

import {
  DialogProvider,
  LayoutProvider,
  ThemeProvider,
  IconProvider,
} from "@once-ui-system/core";
import {
  HiOutlineSquares2X2,
  HiOutlineChartBar,
  HiOutlineClipboardDocumentList,
  HiOutlinePresentationChartBar,
} from "react-icons/hi2";

const navIcons = {
  dashboard: HiOutlineSquares2X2,
  leaderboard: HiOutlineChartBar,
  tasks: HiOutlineClipboardDocumentList,
  predictions: HiOutlinePresentationChartBar,
};

export function OnceProviders({ children }: { children: React.ReactNode }) {
  return (
    <DialogProvider>
      <LayoutProvider>
        <IconProvider icons={navIcons}>
          <ThemeProvider
            theme="dark"
            neutral="slate"
            brand="orange"
            accent="yellow"
            border="playful"
            surface="translucent"
            solid="color"
            solidStyle="plastic"
            transition="all"
          >
            {children}
          </ThemeProvider>
        </IconProvider>
      </LayoutProvider>
    </DialogProvider>
  );
}
