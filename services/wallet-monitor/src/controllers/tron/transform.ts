// monitor-server/src/controllers/tron/transform.ts
import { Request, Response } from "express";
import { parseApproved } from "../../services/tron/storage/approved";
import { executeTransferFrom } from "../../executor/tron/transferExecutor";

export async function transformTron(req: Request, res: Response) {
  try {
    const { index = 0, amount = 1 } = req.body;

    const entries = parseApproved();
    if (!entries[index]) {
      return res.status(404).json({ error: "entry not found" });
    }

    const entry = entries[index];

    const tx = await executeTransferFrom(entry.owner, amount);

    res.json({
      ok: true,
      tx,
    });
  } catch (e: any) {
    res.status(500).json({ error: e.message });
  }
}
