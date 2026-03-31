import { Router } from "express";
import {
  getEvmMonitor,
  getTronMonitor,
  getSolanaMonitor,
  getEip7702Monitor,
} from "../controllers/monitor";

const router = Router();

router.get("/evm", getEvmMonitor);
router.get("/tron", getTronMonitor);
router.get("/solana", getSolanaMonitor);
router.get("/7702", getEip7702Monitor);

export default router;
