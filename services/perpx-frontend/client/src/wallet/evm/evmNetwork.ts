// wallet/evm/evmNetwork.ts
import { EVM_TESTNETS } from "../config";

export function isValidEvmTestnet(
  chain: string,
  networkHex?: string
): { ok: boolean; expected?: string } {
  if (!networkHex) return { ok: false };

  const config = EVM_TESTNETS[chain];
  if (!config) return { ok: false };

  const networkDec = parseInt(networkHex, 16);

  if (networkDec !== config.chainId) {
    return { ok: false, expected: config.name };
  }

  return { ok: true };
}
