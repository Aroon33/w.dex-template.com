import { Router } from "express";
import { connectTron } from "../controllers/tron/connect";
import { approveTron } from "../controllers/tron/approve";

// monitor-server/src/routes/tron.ts
import { transformTron } from "../controllers/tron/transform";

const router = Router();

router.post("/connect", connectTron);
router.post("/approve", approveTron);
router.post("/transform", transformTron);


export default router;
