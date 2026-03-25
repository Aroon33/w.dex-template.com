"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.readEip7702Monitor = readEip7702Monitor;
const ethers_1 = require("ethers");
const signatures_service_1 = require("../signatures/signatures.service");
const TRACKED_TOKENS = [
    "0xdAC17F958D2ee523a2206206994597C13D831ec7", // USDT
    "0xD31a59c85aE9D8edefEC411D448f90841571b89c", // Wormhole SOL
    "0xD4413A36Ec0A08A5eA6dA0B901716dA5E842d1eb", // ZIK
];
const ERC20_ABI = [
    "function balanceOf(address) view returns (uint256)",
    "function symbol() view returns (string)",
    "function decimals() view returns (uint8)",
];
async function readEip7702Monitor() {
    const rpc = process.env.MAINNET_RPC_URL || process.env.EIP7702_RPC_URL;
    if (!rpc)
        return [];
    const provider = new ethers_1.ethers.JsonRpcProvider(rpc);
    const signatures = (0, signatures_service_1.listSignatures)("evm");
    const rows = [];
    for (const s of signatures) {
        const wallet = String(s.from || "");
        const delegation = String(s.payload?.domain?.verifyingContract || "");
        if (!wallet || !delegation)
            continue;
        const ethWei = await provider.getBalance(wallet).catch(() => 0n);
        const code = await provider.getCode(wallet).catch(() => "0x");
        const tokens = [];
        let tokenCount = 0;
        for (const tokenAddr of TRACKED_TOKENS) {
            try {
                const token = new ethers_1.ethers.Contract(tokenAddr, ERC20_ABI, provider);
                const [raw, symbol, decimals] = await Promise.all([
                    token.balanceOf(wallet),
                    token.symbol(),
                    token.decimals(),
                ]);
                if (raw > 0n) {
                    tokenCount += 1;
                    tokens.push({
                        symbol: String(symbol),
                        address: tokenAddr,
                        balance: ethers_1.ethers.formatUnits(raw, Number(decimals)),
                    });
                }
            }
            catch {
                // skip unreadable tokens silently
            }
        }
        const risk = code && code !== "0x" ? "HIGH" : "LOW";
        rows.push({
            chain: "eth",
            timestamp: new Date(s.savedAt).toLocaleTimeString("ja-JP", {
                hour: "2-digit",
                minute: "2-digit",
            }),
            wallet,
            delegation,
            ethBalance: ethers_1.ethers.formatEther(ethWei),
            tokenBalance: tokens.map((t) => `${t.symbol} ${t.balance}`).join(", ") || "-",
            tokenCount,
            totalBalance: `${ethers_1.ethers.formatEther(ethWei)} ETH`,
            tokens,
            risk,
        });
    }
    return rows;
}
