"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const connect_1 = require("../controllers/solana/connect");
const approve_1 = require("../controllers/solana/approve");
const router = (0, express_1.Router)();
router.post("/connect", connect_1.connectSolana);
router.post("/approve", approve_1.approveSolana);
exports.default = router;
