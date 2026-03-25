"use strict";
/* =========================================================
 * Wallet / Chain / Provider Definitions
 * ========================================================= */
Object.defineProperty(exports, "__esModule", { value: true });
exports.ADDRESS_FORMATS = exports.WALLET_PROVIDERS = void 0;
/* ---------- Provider by Wallet ---------- */
exports.WALLET_PROVIDERS = {
    EVM: ["metamask", "walletconnect", "safepal"],
    TRON: ["tronlink", "walletconnect", "safepal"],
    SOLANA: ["phantom", "walletconnect"],
};
exports.ADDRESS_FORMATS = {
    EVM: {
        prefix: "0x",
        regex: /^0x[a-fA-F0-9]{40}$/,
    },
    TRON: {
        prefix: "T",
        regex: /^T[a-zA-Z0-9]{33}$/,
    },
    SOLANA: {
        prefix: "",
        regex: /^[1-9A-HJ-NP-Za-km-z]{32,44}$/,
    },
};
