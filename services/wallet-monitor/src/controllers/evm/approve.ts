import { Request, Response } from "express";
import { saveEvmApprove } from "../../services/evm/approve";

export async function approveEvm(req: Request, res: Response) {
  const { chain, address, spender, token, txHash } = req.body;

  // 必須チェック
  if (!chain || !address || !spender || !token) {
    return res.status(400).json({ error: "invalid payload" });
  }

  await saveEvmApprove(
    chain,
    address,
    spender,
    token,     // ★ 追加
    txHash
  );

  res.json({ ok: true });
}
