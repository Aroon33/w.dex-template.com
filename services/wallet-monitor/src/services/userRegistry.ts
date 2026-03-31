import mysql from "mysql2/promise";

export type UserRecord = {
  userId: string;
  address: string;
  subChain: string;
  email?: string | null;
  emailVerified: boolean;
  createdAt?: string;
  lastConnectedAt?: string;
  connectCount?: number;
};

const dexDb = mysql.createPool({
  host: process.env.DEX_DB_HOST || "localhost",
  user: process.env.DEX_DB_USER || "dex_core_user",
  password: process.env.DEX_DB_PASSWORD || "ee6b6719bfbf0dd987a8b3de9c35eec1",
  database: process.env.DEX_DB_NAME || "dex_core",
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

function normalizeAddress(address: string) {
  return String(address || "").trim().toLowerCase();
}

function toUserId(id: number | string) {
  return `USR-${id}`;
}

export async function registerOrUpdateWallet(subChain: string, address: string) {
  const wallet = normalizeAddress(address);

  const [existsRows] = await dexDb.query<any[]>(
    "SELECT id, wallet_address, email, created_at, updated_at FROM users WHERE wallet_address = ? LIMIT 1",
    [wallet]
  );
  const existed = Array.isArray(existsRows) && existsRows.length > 0;

  await dexDb.query(
    `INSERT INTO users (wallet_address, role, status)
     VALUES (?, ?, ?)
     ON DUPLICATE KEY UPDATE
       wallet_address = VALUES(wallet_address),
       updated_at = CURRENT_TIMESTAMP`,
    [wallet]
  );

  const [rows] = await dexDb.query<any[]>(
    "SELECT id, wallet_address, email, created_at, updated_at FROM users WHERE wallet_address = ? LIMIT 1",
    [wallet]
  );

  const row = rows?.[0];
  const user: UserRecord = {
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

export async function saveUserEmail(address: string, email: string) {
  const wallet = normalizeAddress(address);
  await dexDb.query(
    `UPDATE users
     SET email = ?, updated_at = CURRENT_TIMESTAMP
     WHERE wallet_address = ?`,
    [email, wallet]
  );

  const [rows] = await dexDb.query<any[]>(
    "SELECT id, wallet_address, email, created_at, updated_at FROM users WHERE wallet_address = ? LIMIT 1",
    [wallet]
  );
  const row = rows?.[0];
  if (!row) return null;

  return {
    userId: toUserId(row.id),
    address: row.wallet_address,
    subChain: "eth",
    email: row.email || null,
    emailVerified: Boolean(row.email),
    createdAt: row.created_at,
    lastConnectedAt: row.updated_at,
    connectCount: 0,
  } as UserRecord;
}
