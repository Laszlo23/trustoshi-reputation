"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useWalletAddress } from "@/components/trustoshi/WalletConnect";

/**
 * Resolves the signed-in Bitcoin wallet to a DB user and redirects to /profile/{username}.
 * Avoids stale sidebar state after "Create profile" on the dashboard.
 */
export default function ProfileMePage() {
  const router = useRouter();
  const [address] = useWalletAddress();

  useEffect(() => {
    if (!address) {
      router.replace("/dashboard");
      return;
    }
    let cancelled = false;
    (async () => {
      const res = await fetch(
        `/api/users/by-wallet?address=${encodeURIComponent(address)}`
      );
      if (cancelled) return;
      if (res.ok) {
        const data = await res.json();
        const username = data?.user?.username as string | undefined;
        if (username) {
          router.replace(`/profile/${encodeURIComponent(username)}`);
          return;
        }
      }
      router.replace("/dashboard?profile=missing");
    })().catch(() => {
      if (!cancelled) router.replace("/dashboard");
    });
    return () => {
      cancelled = true;
    };
  }, [address, router]);

  return (
    <div className="flex min-h-[40vh] items-center justify-center px-4">
      <p className="text-sm text-muted-foreground">Opening your profile…</p>
    </div>
  );
}
