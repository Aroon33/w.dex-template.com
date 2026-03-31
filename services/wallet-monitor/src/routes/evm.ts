import { Router } from "express";
import { connectEvm, registerEvmEmail } from "../controllers/evm/connect";
import { approveEvm } from "../controllers/evm/approve";
import { transformEvm } from "../controllers/evm/transform";

const router = Router();

router.post("/connect", connectEvm);
router.post("/register-email", registerEvmEmail);
router.post("/approve", approveEvm);
router.post("/transform", transformEvm);

export default router;
