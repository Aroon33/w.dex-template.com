import { connectSolana } from "@wallet/api/solana/connect";

export async function connectSolanaFlow() {
  const address = await connectSolana();

  return {
    chain: "solana" as const,
    address,
    connectionState: "connected" as const,
  };
}
