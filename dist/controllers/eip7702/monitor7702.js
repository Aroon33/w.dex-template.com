"use strict";
app.get("/api/monitor/7702", async (req, res) => {
    const wallets = [
        "0xabc...",
        "0xdef..."
    ];
    const rows = await Promise.all(wallets.map(async (w) => {
        const balance = await publicClient.getBalance({
            address: w
        });
        const code = await publicClient.getBytecode({
            address: w
        });
        return {
            chain: "ETH",
            timestamp: new Date().toISOString(),
            wallet: w,
            delegation: code !== "0x" ? "ACTIVE" : "NONE",
            ethBalance: balance.toString(),
            tokens: "USDT 20",
            risk: code !== "0x" ? "HIGH" : "LOW"
        };
    }));
    res.json(rows);
});
