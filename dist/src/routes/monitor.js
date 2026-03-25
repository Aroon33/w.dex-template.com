"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const monitor_1 = require("../controllers/monitor");
const router = (0, express_1.Router)();
router.get("/evm", monitor_1.getEvmMonitor);
router.get("/tron", monitor_1.getTronMonitor);
router.get("/solana", monitor_1.getSolanaMonitor);
exports.default = router;
