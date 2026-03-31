import { Request, Response } from "express";
import { saveSolanaApprove } from "../../services/solana/approve";

export async function approveSolana(req: Request, res: Response) {
  const { address, spender, token, txHash } = req.body;

  if (!address || !spender) {
    return res.status(400).json({ error: "invalid payload" });
  }

  await saveSolanaApprove(address, spender, token, txHash);
  res.json({ ok: true });
}
