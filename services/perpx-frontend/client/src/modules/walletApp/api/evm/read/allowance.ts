import { ethers } from "ethers";
import { getEvmProvider } from "../provider";

/* =====================
 * ERC20 ABI (read only)
 * ===================== */
const ERC20_ABI = [
  "function allowance(address owner, address spender) view returns (uint256)",
  "function decimals() view returns (uint8)",
];

/* =====================
 * Params
 * ===================== */
type Params = {
  chain: "eth" | "pol" | "arb" | "bnb"; // ★ 追加
  token: `0x${string}`;     // ERC20 token address
  owner: `0x${string}`;     // wallet address
  spender: `0x${string}`;   // spender address
};

/* =====================
 * Result
 * ===================== */
export type EvmAllowanceResult = {
  raw: bigint;
  decimals: number;
};

/* =====================
 * Read Allowance (read-only)
 * ===================== */
export async function readEvmAllowance(
  params: Params
): Promise<EvmAllowanceResult> {
  // ✅ chain ごとの read-only RPC
  const provider = getEvmProvider(params.chain);

  const contract = new ethers.Contract(
    params.token,
    ERC20_ABI,
    provider
  );

  const [allowance, decimals] = await Promise.all([
    contract.allowance(params.owner, params.spender),
    contract.decimals(),
  ]);

  return {
    raw: allowance,
    decimals,
  };
}
