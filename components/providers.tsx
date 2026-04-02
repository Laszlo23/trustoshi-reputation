"use client";

import { Toaster } from "@/components/ui/sonner";
import { Web3Providers } from "@/components/Web3Providers";
import { SocialProofToaster } from "@/components/trustoshi/SocialProofToaster";
import { OnceProviders } from "@/components/once/OnceProviders";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <OnceProviders>
      <Web3Providers>
        <SocialProofToaster />
        {children}
        <Toaster position="top-center" richColors theme="dark" />
      </Web3Providers>
    </OnceProviders>
  );
}
