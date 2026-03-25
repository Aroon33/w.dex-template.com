"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const eip7702_1 = require("../controllers/eip7702");
const r = (0, express_1.Router)();
// main API
r.post("/run", eip7702_1.postRun7702);
r.get("/result", eip7702_1.get7702Result);
// legacy/simple aliases
r.post("/", eip7702_1.postRun7702);
r.get("/", (_req, res) => {
    res.json({ ok: true, usage: "POST /api/7702/run or POST /send7702" });
});
exports.default = r;
