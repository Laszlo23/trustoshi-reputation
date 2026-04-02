import type { Metadata } from "next";
import { DM_Sans, Sora } from "next/font/google";
import "@once-ui-system/core/css/tokens.css";
import "@once-ui-system/core/css/styles.css";
import "./globals.css";
import { cn } from "@/lib/utils";
import { Providers } from "@/components/providers";
import { AppLayout } from "@/components/layout/AppLayout";

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-heading",
  weight: ["400", "600", "700", "800"],
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Trustoshi — Reputation anchored to Bitcoin",
  description:
    "The first reputation layer anchored to Bitcoin. Proof-of-Reputation, leaderboards, predictions, and Ordinals.",
  icons: {
    icon: "/trustoshiLogo.png",
    apple: "/trustoshiLogo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className={cn(sora.variable, dmSans.variable, "min-h-screen font-sans")}>
        <Providers>
          <div className="grain" aria-hidden />
          <AppLayout>{children}</AppLayout>
        </Providers>
      </body>
    </html>
  );
}
