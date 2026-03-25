"use strict";
// monitor-server/src/secrets/keyPaths.ts
Object.defineProperty(exports, "__esModule", { value: true });
exports.KEY_PATHS = void 0;
/**
 * ⚠️ 秘密鍵そのものは置かない
 * ここには「パス」だけを書く
 */
exports.KEY_PATHS = {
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
};
