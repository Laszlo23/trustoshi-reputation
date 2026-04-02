/** Minimal ABI for a hypothetical Trustoshi stake vault on Base (deploy separately). */
export const trustStakeAbi = [
  {
    type: "function",
    name: "stakeOnPredictor",
    inputs: [
      { name: "predictorHash", type: "bytes32" },
      { name: "predictionId", type: "bytes32" },
    ],
    outputs: [],
    stateMutability: "payable",
  },
] as const;
