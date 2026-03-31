import { Router } from "express";
import {
  postSignature,
  getSignatures,
  postExecuteSignature,
} from "../controllers/signatures";

const router = Router();

router.post("/", postSignature);
router.get("/", getSignatures);
router.post("/execute", postExecuteSignature);

export default router;
