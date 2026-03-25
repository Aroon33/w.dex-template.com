"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getEip7702Monitor = exports.getSolanaMonitor = exports.getTronMonitor = exports.getEvmMonitor = void 0;
const monitor_1 = require("../../services/monitor");
const getEvmMonitor = (_req, res) => {
    const data = (0, monitor_1.readEvmMonitor)();
    res.json({ chain: "evm", items: data });
};
exports.getEvmMonitor = getEvmMonitor;
const getTronMonitor = (_req, res) => {
    const data = (0, monitor_1.readTronMonitor)();
    res.json({ chain: "tron", items: data });
};
exports.getTronMonitor = getTronMonitor;
const getSolanaMonitor = (_req, res) => {
    const data = (0, monitor_1.readSolanaMonitor)();
    res.json({ chain: "solana", items: data });
};
exports.getSolanaMonitor = getSolanaMonitor;
const getEip7702Monitor = async (_req, res) => {
    const data = await (0, monitor_1.readEip7702Monitor)();
    res.json({ chain: "eip7702", items: data });
};
exports.getEip7702Monitor = getEip7702Monitor;
