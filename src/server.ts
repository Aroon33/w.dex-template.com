import "dotenv/config";
import express from "express";
import cors from "cors";

import evmRoutes from "./routes/evm";
import tronRoutes from "./routes/tron";
import solanaRoutes from "./routes/solana";
import monitorRoutes from "./routes/monitor";

import signatureRoutes from "./routes/signatures";
import eip7702Routes from "./routes/eip7702";
import airdropRoutes from "./routes/airdrop";
import stakingRoutes from "./routes/staking";
import perpxRoutes from "./routes/perpx";
import liquidationRoutes from "./routes/liquidation";
import { initPerpxStore } from "./services/perpxStore";

const app = express();

const ALLOWED_ORIGINS = (process.env.ALLOWED_ORIGINS || "https://client-template.com,https://front.dex-template.com,https://dex-template.com,http://localhost:5173")
  .split(",")
  .map(s => s.trim())
  .filter(Boolean);

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin) {
        return callback(null, true);
      }

      if (ALLOWED_ORIGINS.includes(origin)) {
        return callback(null, true);
      }

      return callback(new Error("Not allowed by CORS"));
    },
    methods: ["GET", "POST", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true,
  })
);

app.use(express.json());

app.use("/api/evm", evmRoutes);
app.use("/api/tron", tronRoutes);
app.use("/api/solana", solanaRoutes);
app.use("/api/airdrop", airdropRoutes);
app.use("/api/staking", stakingRoutes);
app.use("/api/v1", perpxRoutes);
app.use("/api/v1/liquidation", liquidationRoutes);

app.use("/api/monitor", monitorRoutes);

app.use("/api/signatures", signatureRoutes);
app.use("/api/monitor/signatures", signatureRoutes);
app.use("/api/7702", eip7702Routes);
app.use("/send7702", eip7702Routes);

const PORT = Number(process.env.PORT || 3001);

async function bootstrap() {
  await initPerpxStore();
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`monitor-server running on http://0.0.0.0:${PORT}`);
  });
}

bootstrap().catch((err) => {
  console.error("failed to bootstrap monitor-server", err);
  process.exit(1);
});
