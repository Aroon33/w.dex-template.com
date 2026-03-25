import { Router } from "express";
import { postRun7702, get7702Result } from "../controllers/eip7702";

const r = Router();

// main API
r.post("/run", postRun7702);
r.get("/result", get7702Result);

// legacy/simple aliases
r.post("/", postRun7702);
r.get("/", (_req, res) => {
  res.json({ ok: true, usage: "POST /api/7702/run or POST /send7702" });
});

export default r;
