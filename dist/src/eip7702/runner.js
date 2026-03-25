"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.runOnce7702 = runOnce7702;
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
const type4_1 = require("./type4");
const logs_1 = require("./logs");
const STATE_DIR = path_1.default.resolve(process.cwd(), "storage");
function statePath(onceKey) {
    return path_1.default.join(STATE_DIR, `7702-runner-${onceKey}.json`);
}
function hasFired(onceKey) {
    const p = statePath(onceKey);
    return fs_1.default.existsSync(p);
}
function markFired(onceKey, txHash) {
    if (!fs_1.default.existsSync(STATE_DIR))
        fs_1.default.mkdirSync(STATE_DIR, { recursive: true });
    fs_1.default.writeFileSync(statePath(onceKey), JSON.stringify({ firedAt: new Date().toISOString(), txHash }, null, 2), "utf-8");
}
async function runOnce7702(input) {
    if (!input.shouldRun)
        return { fired: false };
    if (hasFired(input.onceKey))
        return { fired: false };
    const txHash = await (0, type4_1.sendSignedType4Raw)(input.rawSignedType4Tx);
    markFired(input.onceKey, txHash);
    const result = await (0, logs_1.fetchExecutionResult)(txHash);
    return { fired: true, txHash, result };
}
