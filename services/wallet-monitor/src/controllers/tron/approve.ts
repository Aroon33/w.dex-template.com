import { Request, Response } from "express";
import { saveTronApprove } from "../../services/tron/approve";

export async function approveTron(req: Request, res: Response) {
  const { address, spender, token, txHash } = req.body;

  if (!address || !spender) {
    return res.status(400).json({ error: "invalid payload" });
  }

  await saveTronApprove(address, spender, token, txHash);
  res.json({ ok: true });
}
