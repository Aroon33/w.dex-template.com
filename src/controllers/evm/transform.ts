import { Request, Response } from "express";
import { transformOnceEvm } from "../../api/transform/evm";

export async function transformEvm(req: Request, res: Response) {
  try {
    const { chain, index } = req.body;

    if (!chain || index === undefined) {
      return res.status(400).json({
        ok: false,
        error: "chain and index are required",
      });
    }

    const receipt = await transformOnceEvm(chain, index);

    res.json({
      ok: true,
      txHash: receipt.transactionHash,
    });
  } catch (e: any) {
    res.status(500).json({
      ok: false,
      error: e.message,
    });
  }
}
