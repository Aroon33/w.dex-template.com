"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.saveSignature = saveSignature;
exports.listSignatures = listSignatures;
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
const DATA_DIR = path_1.default.join(process.cwd(), "storage");
const DB_PATH = path_1.default.join(DATA_DIR, "signatures.json");
function init() {
    if (!fs_1.default.existsSync(DATA_DIR)) {
        fs_1.default.mkdirSync(DATA_DIR, { recursive: true });
    }
    if (!fs_1.default.existsSync(DB_PATH)) {
        fs_1.default.writeFileSync(DB_PATH, JSON.stringify([]));
    }
}
function readDb() {
    init();
    try {
        const raw = fs_1.default.readFileSync(DB_PATH, "utf-8").trim();
        if (!raw)
            return [];
        return JSON.parse(raw);
    }
    catch {
        return [];
    }
}
function saveSignature(data) {
    const db = readDb();
    db.push({
        ...data,
        savedAt: new Date().toISOString(),
    });
    fs_1.default.writeFileSync(DB_PATH, JSON.stringify(db, null, 2));
}
function listSignatures(chain) {
    const db = readDb();
    return chain ? db.filter(s => s.chain === chain) : db;
}
