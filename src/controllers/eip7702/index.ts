import { Request, Response } from "express";
import { runOnce7702, fetchExecutionResult } from "../../eip7702";

export const postRun7702 = async (req: Request, res: Response) => {
  try {
    const { shouldRun = true, rawSignedType4Tx, onceKey = "default" } = req.body || {};
    if (!rawSignedType4Tx || typeof rawSignedType4Tx !== "string") {
      return res.status(400).json({ ok: false, error: "rawSignedType4Tx is required" });
    }

    const out = await runOnce7702({
      shouldRun: Boolean(shouldRun),
      rawSignedType4Tx,
      onceKey: String(onceKey),
    });

    return res.json({ ok: true, ...out });
  } catch (e: any) {
    return res.status(500).json({ ok: false, error: e?.message || "run failed" });
  }
};

export const get7702Result = async (req: Request, res: Response) => {
  try {
    const txHash = String(req.query.txHash || "");
    if (!txHash) return res.status(400).json({ ok: false, error: "txHash is required" });
    const result = await fetchExecutionResult(txHash);
    return res.json({ ok: true, result });
  } catch (e: any) {
    return res.status(500).json({ ok: false, error: e?.message || "result failed" });
  }
};
