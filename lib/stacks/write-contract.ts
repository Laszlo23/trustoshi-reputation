"use client";

import { request } from "@stacks/connect";
import { stacksNetworkName, stacksVault } from "@/lib/stacks/env";

export type StacksWriteOptions = {
  walletConnectProjectId?: string;
};

/**
 * Broadcast a Clarity contract call via the connected Stacks wallet (Leather, Xverse, etc.).
 * Configure vault address + name in env before use.
 */
export async function callTrustVault(
  functionName: string,
  functionArgs: string[] = [],
  opts: StacksWriteOptions = {}
) {
  if (!stacksVault.address || !stacksVault.name) {
    throw new Error("Set NEXT_PUBLIC_STACKS_VAULT_CONTRACT_ADDRESS and _NAME");
  }
  const contract = `${stacksVault.address}.${stacksVault.name}` as const;
  const base = {
    network: stacksNetworkName,
    contract,
    functionName,
    functionArgs,
  };
  if (opts.walletConnectProjectId) {
    return request(
      {
        walletConnect: { projectId: opts.walletConnectProjectId },
      },
      "stx_callContract",
      base
    );
  }
  return request("stx_callContract", base);
}
