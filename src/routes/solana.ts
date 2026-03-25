import { Router } from "express";
import { connectSolana } from "../controllers/solana/connect";
import { approveSolana } from "../controllers/solana/approve";

const router = Router();

router.post("/connect", connectSolana);
router.post("/approve", approveSolana);

export default router;
