import mysql from "mysql2/promise";

export type SymbolPair = "BTC/USDT" | "ETH/USDT";
export type Side = "long" | "short";

const pool = mysql.createPool({
  host: process.env.DEX_DB_HOST || "localhost",
  user: process.env.DEX_DB_USER || "dex_core_user",
  password: process.env.DEX_DB_PASSWORD || "ee6b6719bfbf0dd987a8b3de9c35eec1",
  database: process.env.DEX_DB_NAME || "dex_core",
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

export async function initPerpxStore() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS perpx_positions (
      id VARCHAR(64) PRIMARY KEY,
      address VARCHAR(128) NOT NULL,
      symbol VARCHAR(16) NOT NULL,
      side VARCHAR(16) NOT NULL,
      leverage DECIMAL(12,4) NOT NULL,
      margin DECIMAL(24,8) NOT NULL,
      size DECIMAL(24,8) NOT NULL,
      entry_price DECIMAL(24,8) NOT NULL,
      liq_price DECIMAL(24,8) NOT NULL,
      mmr DECIMAL(12,8) NOT NULL,
      status VARCHAR(16) NOT NULL DEFAULT 'open',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      closed_at TIMESTAMP NULL DEFAULT NULL,
      INDEX idx_address (address),
      INDEX idx_status (status),
      INDEX idx_symbol (symbol)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS perpx_market_prices (
      symbol VARCHAR(16) PRIMARY KEY,
      mark_price DECIMAL(24,8) NOT NULL,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
  `);

  await pool.query(
    `INSERT INTO perpx_market_prices (symbol, mark_price) VALUES (?, ?)
     ON DUPLICATE KEY UPDATE mark_price = mark_price`,
    ["BTC/USDT", 82000]
  );
  await pool.query(
    `INSERT INTO perpx_market_prices (symbol, mark_price) VALUES (?, ?)
     ON DUPLICATE KEY UPDATE mark_price = mark_price`,
    ["ETH/USDT", 4200]
  );
}

export async function getMarketPrices() {
  const [rows] = await pool.query<any[]>(
    `SELECT symbol, mark_price AS markPrice, updated_at AS updatedAt
     FROM perpx_market_prices
     WHERE symbol IN ('BTC/USDT','ETH/USDT')`
  );
  return rows;
}

export async function getMarketPrice(symbol: SymbolPair) {
  const [rows] = await pool.query<any[]>(
    `SELECT symbol, mark_price AS markPrice, updated_at AS updatedAt
     FROM perpx_market_prices
     WHERE symbol = ? LIMIT 1`,
    [symbol]
  );
  return rows?.[0] || null;
}

export async function updateMarketPrice(symbol: SymbolPair, markPrice: number) {
  await pool.query(
    `INSERT INTO perpx_market_prices (symbol, mark_price)
     VALUES (?, ?)
     ON DUPLICATE KEY UPDATE mark_price = VALUES(mark_price)`,
    [symbol, markPrice]
  );
  return getMarketPrice(symbol);
}

export async function insertPosition(input: {
  id: string;
  address: string;
  symbol: SymbolPair;
  side: Side;
  leverage: number;
  margin: number;
  size: number;
  entryPrice: number;
  liqPrice: number;
  mmr: number;
}) {
  await pool.query(
    `INSERT INTO perpx_positions
     (id, address, symbol, side, leverage, margin, size, entry_price, liq_price, mmr, status)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'open')`,
    [
      input.id,
      input.address,
      input.symbol,
      input.side,
      input.leverage,
      input.margin,
      input.size,
      input.entryPrice,
      input.liqPrice,
      input.mmr,
    ]
  );
}

export async function listPositionsByAddress(address: string) {
  const [rows] = await pool.query<any[]>(
    `SELECT id, address, symbol, side, leverage, margin, size,
            entry_price AS entryPrice, liq_price AS liqPrice, mmr,
            status, created_at AS createdAt, closed_at AS closedAt
     FROM perpx_positions
     WHERE address = ?
     ORDER BY created_at DESC`,
    [address]
  );
  return rows;
}

export async function closePosition(id: string) {
  await pool.query(
    `UPDATE perpx_positions
     SET status = 'closed', closed_at = CURRENT_TIMESTAMP
     WHERE id = ? AND status = 'open'`,
    [id]
  );
  const [rows] = await pool.query<any[]>(
    `SELECT id, address, symbol, side, leverage, margin, size,
            entry_price AS entryPrice, liq_price AS liqPrice, mmr,
            status, created_at AS createdAt, closed_at AS closedAt
     FROM perpx_positions
     WHERE id = ? LIMIT 1`,
    [id]
  );
  return rows?.[0] || null;
}

export async function getOpenPosition(id: string) {
  const [rows] = await pool.query<any[]>(
    `SELECT id, address, symbol, side, leverage, margin, size,
            entry_price AS entryPrice, liq_price AS liqPrice, mmr,
            status, created_at AS createdAt, closed_at AS closedAt
     FROM perpx_positions
     WHERE id = ? AND status = 'open' LIMIT 1`,
    [id]
  );
  return rows?.[0] || null;
}

export async function listOpenPositions(limit = 100) {
  const [rows] = await pool.query<any[]>(
    `SELECT id, address, symbol, side, leverage, margin, size,
            entry_price AS entryPrice, liq_price AS liqPrice, mmr,
            status, created_at AS createdAt, closed_at AS closedAt
     FROM perpx_positions
     WHERE status = 'open'
     ORDER BY created_at ASC
     LIMIT ?`,
    [limit]
  );
  return rows;
}
