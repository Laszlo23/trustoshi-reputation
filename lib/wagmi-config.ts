import { createConfig, http } from "wagmi";
import { base, baseSepolia } from "wagmi/chains";
import { coinbaseWallet, injected } from "wagmi/connectors";

const connectors = [injected(), coinbaseWallet({ appName: "Trustoshi" })];

export const wagmiConfig = createConfig({
  chains: [baseSepolia, base],
  connectors,
  transports: {
    [baseSepolia.id]: http(),
    [base.id]: http(),
  },
  ssr: true,
});

export const stakeContractAddress = (process.env.NEXT_PUBLIC_TRUST_STAKE_CONTRACT as `0x${string}` | undefined) ?? undefined;
