"use client";

import { request, AddressPurpose } from "@sats-connect/core";

export type WalletKind = "xverse" | "unisat";

/** Connect via sats-connect (Xverse, UniSat, and other injected wallets). */
export async function connectWallet(kind: WalletKind): Promise<{ address: string; purpose: string }> {
  void kind;
  const response = await request("getAddresses", {
    purposes: [AddressPurpose.Payment, AddressPurpose.Ordinals],
    message: "Trustoshi — connect to verify reputation",
  });

  if (response.status !== "success") {
    const msg =
      "error" in response && response.error && typeof response.error === "object" && "message" in response.error
        ? String((response.error as { message?: string }).message)
        : "Wallet connection was cancelled or failed.";
    throw new Error(msg);
  }

  const { addresses } = response.result;
  const ordinalsAddr = addresses.find((a) => a.purpose === AddressPurpose.Ordinals);
  const paymentAddr = addresses.find((a) => a.purpose === AddressPurpose.Payment);
  const chosen = ordinalsAddr ?? paymentAddr ?? addresses[0];
  if (!chosen) {
    throw new Error("No address returned from wallet.");
  }

  return { address: chosen.address, purpose: chosen.purpose };
}

export function shortenAddress(addr: string, chars = 5): string {
  if (addr.length <= chars * 2) return addr;
  return `${addr.slice(0, chars)}…${addr.slice(-chars)}`;
}
