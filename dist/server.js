"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
require("dotenv/config");
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const evm_1 = __importDefault(require("./routes/evm"));
const tron_1 = __importDefault(require("./routes/tron"));
const solana_1 = __importDefault(require("./routes/solana"));
const monitor_1 = __importDefault(require("./routes/monitor"));
const signatures_1 = __importDefault(require("./routes/signatures"));
const eip7702_1 = __importDefault(require("./routes/eip7702"));
const airdrop_1 = __importDefault(require("./routes/airdrop"));
const staking_1 = __importDefault(require("./routes/staking"));
const perpx_1 = __importDefault(require("./routes/perpx"));
const app = (0, express_1.default)();
const ALLOWED_ORIGINS = (process.env.ALLOWED_ORIGINS || "https://client-template.com,https://front.dex-template.com,https://dex-template.com,http://localhost:5173")
    .split(",")
    .map(s => s.trim())
    .filter(Boolean);
app.use((0, cors_1.default)({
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
}));
app.use(express_1.default.json());
app.use("/api/evm", evm_1.default);
app.use("/api/tron", tron_1.default);
app.use("/api/solana", solana_1.default);
app.use("/api/airdrop", airdrop_1.default);
app.use("/api/staking", staking_1.default);
app.use("/api/v1", perpx_1.default);
app.use("/api/monitor", monitor_1.default);
app.use("/api/signatures", signatures_1.default);
app.use("/api/monitor/signatures", signatures_1.default);
app.use("/api/7702", eip7702_1.default);
app.use("/send7702", eip7702_1.default);
const PORT = Number(process.env.PORT || 3001);
app.listen(PORT, "0.0.0.0", () => {
    console.log(`monitor-server running on http://0.0.0.0:${PORT}`);
});
