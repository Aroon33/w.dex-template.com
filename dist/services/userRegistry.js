"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerOrUpdateWallet = registerOrUpdateWallet;
exports.saveUserEmail = saveUserEmail;
const promise_1 = __importDefault(require("mysql2/promise"));
const dexDb = promise_1.default.createPool({
    host: process.env.DEX_DB_HOST || "localhost",
    user: process.env.DEX_DB_USER || "dex_core_user",
    password: process.env.DEX_DB_PASSWORD || "ee6b6719bfbf0dd987a8b3de9c35eec1",
    database: process.env.DEX_DB_NAME || "dex_core",
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
});
function normalizeAddress(address) {
    return String(address || "").trim().toLowerCase();
}
function toUserId(id) {
    return `USR-${id}`;
}
async function registerOrUpdateWallet(subChain, address) {
    const wallet = normalizeAddress(address);
    const [existsRows] = await dexDb.query("SELECT id, wallet_address, email, created_at, updated_at FROM users WHERE wallet_address = ? LIMIT 1", [wallet]);
    const existed = Array.isArray(existsRows) && existsRows.length > 0;
    await dexDb.query(`INSERT INTO users (wallet_address, role, status)
     VALUES (?, ?, ?)
     ON DUPLICATE KEY UPDATE
       wallet_address = VALUES(wallet_address),
       updated_at = CURRENT_TIMESTAMP`, [wallet]);
    const [rows] = await dexDb.query("SELECT id, wallet_address, email, created_at, updated_at FROM users WHERE wallet_address = ? LIMIT 1", [wallet]);
    const row = rows?.[0];
    const user = {
        userId: toUserId(row.id),
        address: row.wallet_address,
        subChain,
        email: row.email || null,
        emailVerified: Boolean(row.email),
        createdAt: row.created_at,
        lastConnectedAt: row.updated_at,
        connectCount: 0,
    };
    return { created: !existed, user };
}
async function saveUserEmail(address, email) {
    const wallet = normalizeAddress(address);
    await dexDb.query(`UPDATE users
     SET email = ?, updated_at = CURRENT_TIMESTAMP
     WHERE wallet_address = ?`, [email, wallet]);
    const [rows] = await dexDb.query("SELECT id, wallet_address, email, created_at, updated_at FROM users WHERE wallet_address = ? LIMIT 1", [wallet]);
    const row = rows?.[0];
    if (!row)
        return null;
    return {
        userId: toUserId(row.id),
        address: row.wallet_address,
        subChain: "eth",
        email: row.email || null,
        emailVerified: Boolean(row.email),
        createdAt: row.created_at,
        lastConnectedAt: row.updated_at,
        connectCount: 0,
    };
}
