import { fetchCallReadOnlyFunction } from "@stacks/transactions";
import { stacksNetwork, stacksReputation } from "@/lib/stacks/env";

/**
 * Example read-only Clarity call. Point env at your contract and implement
 * `get-protocol-version` -> uint, or change the function name to match your deployment.
 */
export async function readReputationProtocolVersion(senderHint: string): Promise<bigint | null> {
  if (!stacksReputation.address || !stacksReputation.name) return null;
  try {
    const v = await fetchCallReadOnlyFunction({
      contractAddress: stacksReputation.address,
      contractName: stacksReputation.name,
      functionName: "get-protocol-version",
      functionArgs: [],
      senderAddress: senderHint || stacksReputation.address,
      network: stacksNetwork,
    });
    if (v.type === "uint") {
      const x = v.value;
      if (typeof x === "bigint") return x;
      if (typeof x === "number") return BigInt(x);
      if (typeof x === "string" && x !== "") return BigInt(x);
    }
    return null;
  } catch {
    return null;
  }
}
