import { Request, Response } from "express";
import { saveEvmConnect } from "../../services/evm/connect";
import { registerOrUpdateWallet, saveUserEmail } from "../../services/userRegistry";

export async function connectEvm(req: Request, res: Response) {
  const { subChain, address } = req.body;

  if (!subChain || !address) {
    return res.status(400).json({ error: "subChain and address required" });
  }

  await saveEvmConnect(subChain, address);
  const result = await registerOrUpdateWallet(subChain, address);

  res.json({
    ok: true,
    created: result.created,
    userId: result.user.userId,
    address: result.user.address,
    email: result.user.email || null,
    emailVerified: result.user.emailVerified,
  });
}

export async function registerEvmEmail(req: Request, res: Response) {
  const { address, email } = req.body || {};

  if (!address || !email) {
    return res.status(400).json({ error: "address and email required" });
  }

  const normalized = String(email).trim().toLowerCase();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(normalized)) {
    return res.status(400).json({ error: "invalid email format" });
  }

  const user = await saveUserEmail(address, normalized);
  if (!user) {
    return res.status(404).json({ error: "user not found for address" });
  }

  return res.json({
    ok: true,
    userId: user.userId,
    address: user.address,
    email: user.email || null,
    emailVerified: user.emailVerified,
  });
}
