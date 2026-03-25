import { Request, Response } from "express";
import { saveSolanaConnect } from "../../services/solana/connect";

export async function connectSolana(req: Request, res: Response) {
  const { address } = req.body;

  if (!address) {
    return res.status(400).json({ error: "address required" });
  }

  await saveSolanaConnect(address);
  res.json({ ok: true });
}
