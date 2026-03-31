import { Request, Response } from "express";
import { saveTronConnect } from "../../services/tron/connect";

export async function connectTron(req: Request, res: Response) {
  const { address } = req.body;

  if (!address) {
    return res.status(400).json({ error: "address required" });
  }

  await saveTronConnect(address);
  res.json({ ok: true });
}
