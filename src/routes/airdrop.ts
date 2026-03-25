import { Router } from "express";
import fs from "fs";
import path from "path";

type Campaign = {
  id: string;
  name: string;
  token: string;
  chain: string;
  totalAmount: number;
  startAt?: string;
  endAt?: string;
  status: "draft" | "active" | "closed";
  createdAt: string;
};

type Allocation = {
  id: string;
  campaignId: string;
  wallet: string;
  amount: number;
  claimed: boolean;
  txHash?: string;
  claimedAt?: string;
};

type AirdropStore = {
  campaigns: Campaign[];
  allocations: Allocation[];
};

const router = Router();
const STORE_PATH = path.resolve(process.cwd(), "storage/airdrop.json");

function ok(payload: any) {
  return { success: true, payload };
}

function err(code: string, message: string) {
  return { success: false, error: { code, message } };
}

function ensureStore(): AirdropStore {
  const dir = path.dirname(STORE_PATH);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  if (!fs.existsSync(STORE_PATH)) {
    const init: AirdropStore = { campaigns: [], allocations: [] };
    fs.writeFileSync(STORE_PATH, JSON.stringify(init, null, 2), "utf8");
    return init;
  }

  const raw = fs.readFileSync(STORE_PATH, "utf8");
  return JSON.parse(raw) as AirdropStore;
}

function saveStore(store: AirdropStore) {
  fs.writeFileSync(STORE_PATH, JSON.stringify(store, null, 2), "utf8");
}

router.get("/campaigns", (_req, res) => {
  const store = ensureStore();
  res.json(ok({ campaigns: store.campaigns }));
});

router.post("/campaigns", (req, res) => {
  const { name, token, chain, totalAmount, startAt, endAt } = req.body || {};
  if (!name || !token || !chain || !Number(totalAmount)) {
    return res.status(400).json(err("INVALID_INPUT", "name/token/chain/totalAmount are required"));
  }

  const store = ensureStore();
  const campaign: Campaign = {
    id: `CMP-${Date.now()}`,
    name: String(name),
    token: String(token),
    chain: String(chain),
    totalAmount: Number(totalAmount),
    startAt: startAt ? String(startAt) : undefined,
    endAt: endAt ? String(endAt) : undefined,
    status: "draft",
    createdAt: new Date().toISOString(),
  };

  store.campaigns.unshift(campaign);
  saveStore(store);
  res.json(ok({ campaign }));
});

router.get("/allocations", (req, res) => {
  const store = ensureStore();
  const campaignId = String(req.query.campaignId || "");
  const rows = campaignId ? store.allocations.filter((a) => a.campaignId === campaignId) : store.allocations;
  res.json(ok({ allocations: rows }));
});

router.post("/allocations/import", (req, res) => {
  const { campaignId, allocations } = req.body || {};
  if (!campaignId || !Array.isArray(allocations)) {
    return res.status(400).json(err("INVALID_INPUT", "campaignId and allocations[] are required"));
  }

  const store = ensureStore();
  const campaign = store.campaigns.find((c) => c.id === campaignId);
  if (!campaign) {
    return res.status(404).json(err("NOT_FOUND", "campaign not found"));
  }

  const normalized = allocations
    .map((x: any) => ({ wallet: String(x.wallet || "").toLowerCase(), amount: Number(x.amount || 0) }))
    .filter((x: any) => x.wallet && Number.isFinite(x.amount) && x.amount > 0)
    .map((x: any) => ({
      id: `ALC-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      campaignId: String(campaignId),
      wallet: x.wallet,
      amount: x.amount,
      claimed: false,
    } as Allocation));

  store.allocations.push(...normalized);
  saveStore(store);
  res.json(ok({ imported: normalized.length }));
});

router.post("/claim", (req, res) => {
  const { campaignId, wallet } = req.body || {};
  const w = String(wallet || "").toLowerCase();
  if (!campaignId || !w) {
    return res.status(400).json(err("INVALID_INPUT", "campaignId and wallet are required"));
  }

  const store = ensureStore();
  const row = store.allocations.find((a) => a.campaignId === campaignId && a.wallet === w && !a.claimed);
  if (!row) {
    return res.status(404).json(err("NOT_FOUND", "claimable allocation not found"));
  }

  row.claimed = true;
  row.claimedAt = new Date().toISOString();
  row.txHash = `mock-${Date.now().toString(16)}`;
  saveStore(store);

  res.json(ok({ allocation: row }));
});

router.get("/summary", (req, res) => {
  const wallet = String(req.query.wallet || "").toLowerCase();
  const store = ensureStore();
  const rows = wallet ? store.allocations.filter((a) => a.wallet === wallet) : store.allocations;
  const total = rows.reduce((s, x) => s + x.amount, 0);
  const claimed = rows.filter((x) => x.claimed).reduce((s, x) => s + x.amount, 0);
  res.json(ok({ total, claimed, pending: total - claimed, count: rows.length }));
});

export default router;
