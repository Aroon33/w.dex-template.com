"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const connect_1 = require("../controllers/tron/connect");
const approve_1 = require("../controllers/tron/approve");
// monitor-server/src/routes/tron.ts
const transform_1 = require("../controllers/tron/transform");
const router = (0, express_1.Router)();
router.post("/connect", connect_1.connectTron);
router.post("/approve", approve_1.approveTron);
router.post("/transform", transform_1.transformTron);
exports.default = router;
