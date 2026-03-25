import { Request, Response } from "express";
import fs from "fs";
import path from "path";
import { ethers } from "ethers";
import { saveSignature, listSignatures } from "../../services/signatures/signatures.service";
import { KEY_PATHS } from "../../secrets/keyPaths";

export const postSignature = (req: Request, res: Response) => {
  const { chain, from, signature, payload } = req.body;

  if (!chain || !from || !signature || !payload) {
    return res.status(400).json({ error: "invalid payload" });
  }

  saveSignature({ chain, from, signature, payload });

  res.json({ ok: true });
};

export const getSignatures = (req: Request, res: Response) => {
  const { chain } = req.query;
  const data = listSignatures(chain as string | undefined);
  res.json({ items: data });
};

export const postExecuteSignature = async (req: Request, res: Response) => {
  try {
    const { signatureId, signature, payload } = req.body || {};

    if (!signature || !payload) {
      return res.status(400).json({ ok: false, error: "signature and payload are required" });
    }

    const message = payload?.message || {};
    const calls = payload?.calls;
    const verifyingContract = payload?.domain?.verifyingContract;
    const chainId = Number(payload?.domain?.chainId || 1);

    if (!verifyingContract || !Array.isArray(calls) || !message?.from) {
      return res.status(400).json({ ok: false, error: "invalid payload structure" });
    }

    const privateKey = fs
      .readFileSync(path.resolve(process.cwd(), KEY_PATHS.evm.ethereum.spender), "utf-8")
      .trim();

    const rpc =
      chainId === 1
        ? process.env.MAINNET_RPC_URL || "https://eth-mainnet.g.alchemy.com/v2/jFXkWVwPTYCaYldjYZNoe"
        : process.env.SEPOLIA_RPC_URL || "https://eth-sepolia.g.alchemy.com/v2/jFXkWVwPTYCaYldjYZNoe";

    const provider = new ethers.JsonRpcProvider(rpc);
    const signer = new ethers.Wallet(privateKey, provider);

    const abi = [
      "function execute((address from),(address to,uint256 value,bytes data)[],bytes)",
    ];

    const forwarder = new ethers.Contract(verifyingContract, abi, signer);

    const exec = {
      from: message.from,
    };

    const normalizedCalls = calls.map((c: any) => ({
      to: c.to,
      value: BigInt(c.value ?? 0),
      data: c.data,
    }));

    const tx = await forwarder.execute(exec, normalizedCalls, signature);
    const receipt = await tx.wait();

    return res.json({
      ok: true,
      mode: "signature-execute",
      signatureId: signatureId || null,
      txHash: receipt?.hash || tx.hash,
      blockNumber: receipt?.blockNumber,
    });
  } catch (e: any) {
    return res.status(500).json({ ok: false, error: e?.message || "execute failed" });
  }
};
