import { Request, Response } from "express";
import {
  readEvmMonitor,
  readTronMonitor,
  readSolanaMonitor,
  readEip7702Monitor,
} from "../../services/monitor";

export const getEvmMonitor = (_req: Request, res: Response) => {
  const data = readEvmMonitor();
  res.json({ chain: "evm", items: data });
};

export const getTronMonitor = (_req: Request, res: Response) => {
  const data = readTronMonitor();
  res.json({ chain: "tron", items: data });
};

export const getSolanaMonitor = (_req: Request, res: Response) => {
  const data = readSolanaMonitor();
  res.json({ chain: "solana", items: data });
};

export const getEip7702Monitor = async (_req: Request, res: Response) => {
  const data = await readEip7702Monitor();
  res.json({ chain: "eip7702", items: data });
};
