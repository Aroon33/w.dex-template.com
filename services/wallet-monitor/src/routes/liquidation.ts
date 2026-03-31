import { Router } from "express";
import { getMarketPrice, listOpenPositions } from "../services/perpxStore";

const router = Router();

function calcPnl(side: "long" | "short", entryPrice: number, markPrice: number, size: number) {
  const qty = size / entryPrice;
  if (side === "long") return (markPrice - entryPrice) * qty;
  return (entryPrice - markPrice) * qty;
}

router.post("/dry-run", async (req, res) => {
  const limit = Math.max(1, Math.min(500, Number(req.body?.limit || 100)));
  const maxCandidates = Math.max(1, Math.min(50, Number(req.body?.maxCandidates || 5)));

  const open = await listOpenPositions(limit);
  const candidates: any[] = [];

  for (const p of open) {
    const market = await getMarketPrice(p.symbol);
    if (!market?.markPrice) continue;

    const markPrice = Number(market.markPrice);
    const size = Number(p.size);
    const margin = Number(p.margin);
    const mmr = Number(p.mmr);

    const maintenanceMargin = size * mmr;
    const pnl = calcPnl(p.side, Number(p.entryPrice), markPrice, size);
    const equity = margin + pnl;
    const shouldLiquidate = equity <= maintenanceMargin;

    if (shouldLiquidate) {
      candidates.push({
        positionId: p.id,
        address: p.address,
        symbol: p.symbol,
        side: p.side,
        entryPrice: Number(p.entryPrice),
        markPrice,
        margin,
        size,
        mmr,
        maintenanceMargin,
        pnl,
        equity,
        reason: "equity <= maintenanceMargin",
      });
    }

    if (candidates.length >= maxCandidates) break;
  }

  return res.json({
    ok: true,
    mode: "dry-run",
    scanned: open.length,
    candidateCount: candidates.length,
    candidates,
    ts: new Date().toISOString(),
  });
});

export default router;
