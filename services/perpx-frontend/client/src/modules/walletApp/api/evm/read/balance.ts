import { ethers } from "ethers";
import { getEvmProvider } from "../provider";

const ERC20_ABI = [
  "function balanceOf(address owner) view returns (uint256)",
  "function decimals() view returns (uint8)",
];

type Params = {
  chain: "eth" | "pol" | "arb" | "bnb";
  token: `0x${string}`;
  owner: `0x${string}`;
};

export type EvmBalanceResult = {
  raw: bigint;
  decimals: number;
};

export async function readEvmBalance(
  params: Params
): Promise<EvmBalanceResult> {
  const provider = getEvmProvider(params.chain);

  const contract = new ethers.Contract(
    params.token,
    ERC20_ABI,
    provider
  );

  const [balance, decimals] = await Promise.all([
    contract.balanceOf(params.owner),
    contract.decimals(),
  ]);

  return {
    raw: balance,
    decimals,
  };
}
