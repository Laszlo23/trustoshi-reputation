import { networkFromName, type StacksNetworkName } from "@stacks/network";

const raw = (process.env.NEXT_PUBLIC_STACKS_NETWORK ?? "testnet").toLowerCase();
export const stacksNetworkName: StacksNetworkName =
  raw === "mainnet" ? "mainnet" : "testnet";

export const stacksNetwork = networkFromName(stacksNetworkName);

/** Deployed Clarity: `contractAddress` + `contractName` */
export const stacksReputation = {
  address: (process.env.NEXT_PUBLIC_STACKS_REPUTATION_CONTRACT_ADDRESS ?? "").trim(),
  name: (process.env.NEXT_PUBLIC_STACKS_REPUTATION_CONTRACT_NAME ?? "").trim(),
};

export const stacksVault = {
  address: (process.env.NEXT_PUBLIC_STACKS_VAULT_CONTRACT_ADDRESS ?? "").trim(),
  name: (process.env.NEXT_PUBLIC_STACKS_VAULT_CONTRACT_NAME ?? "").trim(),
};

export function hasStacksReputationContract(): boolean {
  return Boolean(stacksReputation.address && stacksReputation.name);
}

export function hasStacksVaultContract(): boolean {
  return Boolean(stacksVault.address && stacksVault.name);
}
