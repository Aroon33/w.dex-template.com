// monitor-server/evm/evmClient.ts
import { ethers } from "ethers";
import { EVM } from "../../config/index";

/**
 * chain ごとの JsonRpcProvider を生成
 * 読み取り専用（balance / allowance）
 */
export function getEvmProvider(
  chain: keyof typeof EVM.chains
) {
  const rpcUrl = EVM.chains[chain].rpcUrl;
  return new ethers.JsonRpcProvider(rpcUrl);
}
