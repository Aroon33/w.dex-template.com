// monitor-server/src/secrets/keyPaths.ts

/**
 * ⚠️ 秘密鍵そのものは置かない
 * ここには「パス」だけを書く
 */
export const KEY_PATHS = {
  tron: {
    spender: "secrets/tron.spender.key",
  },

  solana: {
    spender: "secrets/solana.spender.key",
  },

  evm: {
    ethereum: {
      spender: "secrets/evm.spender.key",
    },
  },
} as const;
