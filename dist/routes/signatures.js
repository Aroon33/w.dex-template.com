"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const signatures_1 = require("../controllers/signatures");
const router = (0, express_1.Router)();
router.post("/", signatures_1.postSignature);
router.get("/", signatures_1.getSignatures);
router.post("/execute", signatures_1.postExecuteSignature);
exports.default = router;
