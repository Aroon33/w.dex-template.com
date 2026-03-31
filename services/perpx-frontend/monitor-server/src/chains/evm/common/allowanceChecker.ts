// monitor-server/evm/allowanceChecker.ts
import { ethers } from "ethers";
import { EVM } from "../../../config";
import { getEvmProvider } from "./evmClient.js";

/**
 * ERC20 ABI（最低限）
 */
const ERC20_ABI = [
  "function allowance(address owner, address spender) view returns (uint256)",
];

/**
 * owner → spender allowance を取得
 * @returns number（decimals 換算前の raw）
 */
export async function getAllowanceEvm(
  chain: keyof typeof EVM.chains,
  owner: string,
  spender: string
): Promise<number> {
  const provider = getEvmProvider(chain);
  const token = EVM.chains[chain].token.address;

  const contract = new ethers.Contract(
    token,
    ERC20_ABI,
    provider
  );

  const raw = await contract.allowance(owner, spender);

  return Number(raw.toString());
}
