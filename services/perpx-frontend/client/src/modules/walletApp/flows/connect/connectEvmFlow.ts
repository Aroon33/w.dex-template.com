import { connectEvm } from "@wallet/api/evm/connect";
import { EvmSubChain } from "@wallet/types/wallet";

export async function connectEvmFlow(
  chain: EvmSubChain
): Promise<{
  walletType: "EVM";
  chain: EvmSubChain;
  address: `0x${string}`;
  connectionState: "connected";
  userId?: string;
  email?: string | null;
}> {
  const result = await connectEvm(chain);

  return {
    walletType: "EVM",
    chain,
    address: result.address as `0x${string}`,
    connectionState: "connected",
    userId: result.userId,
    email: result.email,
  };
}
