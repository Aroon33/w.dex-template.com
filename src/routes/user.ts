import { Router } from "express";
import fs from "fs";
import path from "path";

const router = Router();

function ok(payload: any) {
  return { success: true, payload };
}

function readJson<T>(p: string, fallback: T): T {
  try {
    if (!fs.existsSync(p)) return fallback;
    return JSON.parse(fs.readFileSync(p, "utf8")) as T;
  } catch {
    return fallback;
  }
}

router.get("/summary", (req, res) => {
  const wallet = String(req.query.wallet || "").toLowerCase();
  if (!wallet) {
    return res.status(400).json({ success: false, error: { code: "INVALID_INPUT", message: "wallet is required" } });
  }

  const storageDir = path.resolve(process.cwd(), "storage");
  const airdrop = readJson<any>(path.join(storageDir, "airdrop.json"), { campaigns: [], allocations: [] });
  const staking = readJson<any>(path.join(storageDir, "staking.json"), { pools: [], positions: [] });

  const allocations = (airdrop.allocations || []).filter((x: any) => String(x.wallet || "").toLowerCase() === wallet);
  const positions = (staking.positions || []).filter((x: any) => String(x.wallet || "").toLowerCase() === wallet);

  const airdropTotal = allocations.reduce((s: number, x: any) => s + Number(x.amount || 0), 0);
  const airdropClaimed = allocations.filter((x: any) => x.claimed).reduce((s: number, x: any) => s + Number(x.amount || 0), 0);

  const stakedTotal = positions.reduce((s: number, x: any) => s + Number(x.staked || 0), 0);
  const rewardPending = positions.reduce((s: number, x: any) => s + Number(x.rewardPending || 0), 0);

  res.json(
    ok({
      wallet,
      airdrop: {
        count: allocations.length,
        total: airdropTotal,
        claimed: airdropClaimed,
        pending: airdropTotal - airdropClaimed,
      },
      staking: {
        positions: positions.length,
        stakedTotal,
        rewardPending,
      },
      allocations,
      positions,
    })
  );
});

export default router;
