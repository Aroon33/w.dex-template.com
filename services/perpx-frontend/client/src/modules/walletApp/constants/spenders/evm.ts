import { EvmSubChain } from "@wallet/types/wallet";

/**
 * ※ monitor-server/config.ts と 1:1 対応
 * ※ 秘密鍵・keyPath はフロントに持たせない
 */
export const EVM_TEST_SPENDERS: Record<EvmSubChain, `0x${string}`> = {
  eth: "0xf79Aa1eF9b96ad162fcD4b2C6401DE1ccc649641", // sepolia
  arb: "0xf79Aa1eF9b96ad162fcD4b2C6401DE1ccc649641", // ※ 将来分離可
  pol: "0xf79Aa1eF9b96ad162fcD4b2C6401DE1ccc649641",
  bnb: "0xf79Aa1eF9b96ad162fcD4b2C6401DE1ccc649641",
};
