"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.logExecute = logExecute;
// monitor-server/monitorLogger.ts
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
const LOG_PATH = path_1.default.resolve(process.cwd(), "monitor-server/logs/execute.log");
function logExecute(data) {
    const line = JSON.stringify({
        ...data,
        time: Date.now(),
    });
    fs_1.default.appendFileSync(LOG_PATH, line + "\n");
}
