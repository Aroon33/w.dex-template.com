import { Router } from "express";
import fs from "fs";
import path from "path";

type Pool = {
  id: string;
  name: string;
  stakeToken: string;
  rewardToken: string;
  apr: number;
  lockDays: number;
  createdAt: string;
};

type Position = {
  id: string;
  poolId: string;
  wallet: string;
  staked: number;
  rewardPending: number;
  updatedAt: string;
};

type Store = {
  pools: Pool[];
  positions: Position[];
};

const router = Router();
const STORE_PATH = path.resolve(process.cwd(), "storage/staking.json");

function ok(payload: any) {
  return { success: true, payload };
}

function err(code: string, message: string) {
  return { success: false, error: { code, message } };
}

function ensureStore(): Store {
  const dir = path.dirname(STORE_PATH);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  if (!fs.existsSync(STORE_PATH)) {
    const init: Store = { pools: [], positions: [] };
    fs.writeFileSync(STORE_PATH, JSON.stringify(init, null, 2), "utf8");
    return init;
  }
  return JSON.parse(fs.readFileSync(STORE_PATH, "utf8")) as Store;
}

function saveStore(store: Store) {
  fs.writeFileSync(STORE_PATH, JSON.stringify(store, null, 2), "utf8");
}

router.get("/pools", (_req, res) => {
  const store = ensureStore();
  res.json(ok({ pools: store.pools }));
});

router.post("/pools", (req, res) => {
  const { name, stakeToken, rewardToken, apr, lockDays } = req.body || {};
  if (!name || !stakeToken || !rewardToken) {
    return res.status(400).json(err("INVALID_INPUT", "name/stakeToken/rewardToken are required"));
  }

  const store = ensureStore();
  const pool: Pool = {
    id: `POL-${Date.now()}`,
    name: String(name),
    stakeToken: String(stakeToken),
    rewardToken: String(rewardToken),
    apr: Number(apr || 0),
    lockDays: Number(lockDays || 0),
    createdAt: new Date().toISOString(),
  };
  store.pools.unshift(pool);
  saveStore(store);
  res.json(ok({ pool }));
});

router.get("/positions", (req, res) => {
  const wallet = String(req.query.wallet || "").toLowerCase();
  const store = ensureStore();
  const rows = wallet ? store.positions.filter((x) => x.wallet === wallet) : store.positions;
  res.json(ok({ positions: rows }));
});

router.post("/stake", (req, res) => {
  const { poolId, wallet, amount } = req.body || {};
  const w = String(wallet || "").toLowerCase();
  const val = Number(amount || 0);
  if (!poolId || !w || !(val > 0)) return res.status(400).json(err("INVALID_INPUT", "poolId/wallet/amount are required"));

  const store = ensureStore();
  const pool = store.pools.find((p) => p.id === poolId);
  if (!pool) return res.status(404).json(err("NOT_FOUND", "pool not found"));

  let pos = store.positions.find((p) => p.poolId === poolId && p.wallet === w);
  if (!pos) {
    pos = {
      id: `POS-${Date.now()}`,
      poolId: String(poolId),
      wallet: w,
      staked: 0,
      rewardPending: 0,
      updatedAt: new Date().toISOString(),
    };
    store.positions.push(pos);
  }

  pos.staked += val;
  pos.rewardPending += Number((val * (pool.apr / 100) * 0.01).toFixed(6));
  pos.updatedAt = new Date().toISOString();
  saveStore(store);
  res.json(ok({ position: pos }));
});

router.post("/unstake", (req, res) => {
  const { poolId, wallet, amount } = req.body || {};
  const w = String(wallet || "").toLowerCase();
  const val = Number(amount || 0);

  const store = ensureStore();
  const pos = store.positions.find((p) => p.poolId === poolId && p.wallet === w);
  if (!pos) return res.status(404).json(err("NOT_FOUND", "position not found"));
  if (!(val > 0) || val > pos.staked) return res.status(400).json(err("INVALID_AMOUNT", "invalid unstake amount"));

  pos.staked -= val;
  pos.updatedAt = new Date().toISOString();
  saveStore(store);
  res.json(ok({ position: pos }));
});

router.post("/claim", (req, res) => {
  const { poolId, wallet } = req.body || {};
  const w = String(wallet || "").toLowerCase();

  const store = ensureStore();
  const pos = store.positions.find((p) => p.poolId === poolId && p.wallet === w);
  if (!pos) return res.status(404).json(err("NOT_FOUND", "position not found"));

  const claimed = pos.rewardPending;
  pos.rewardPending = 0;
  pos.updatedAt = new Date().toISOString();
  saveStore(store);

  res.json(ok({ claimed, txHash: `mock-${Date.now().toString(16)}`, position: pos }));
});

export default router;
