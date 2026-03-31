// monitor-server/evm/balanceWatcher.ts
import { ethers } from "ethers";
import { EVM } from "../../../config";

import { getEvmProvider } from "./evmClient.js";

/**
 * ERC20 ABI（最低限）
 */
const ERC20_ABI = [
  "function balanceOf(address owner) view returns (uint256)",
];

/**
 * ERC20 balance 取得
 * @returns number（decimals 換算前の raw）
 */
export async function getBalanceEvm(
  chain: keyof typeof EVM.chains,
  owner: string
): Promise<number> {
  const provider = getEvmProvider(chain);
  const token = EVM.chains[chain].token.address;

  const contract = new ethers.Contract(
    token,
    ERC20_ABI,
    provider
  );

  const raw = await contract.balanceOf(owner);
  return Number(raw.toString());
}
