const fs = require("fs");

async function main() {
  try {
    // 例：WETHペアを取得（Ethereum mainnet）
    const response = await fetch(
      "https://api.dexscreener.com/latest/dex/tokens/0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2"
    );

    const data = await response.json();

    if (!data.pairs) {
      console.error("No pairs found");
      return;
    }

    // 上位10件だけ保存
    const topPairs = data.pairs
      .filter(p => p.chainId === "ethereum")
      .slice(0, 10);

    if (!fs.existsSync("./data")) {
      fs.mkdirSync("./data");
    }

    fs.writeFileSync(
      "./data/raw_pairs.json",
      JSON.stringify(topPairs, null, 2)
    );

    console.log("✅ saved: data/raw_pairs.json");
    console.log("Pairs:", topPairs.length);

  } catch (err) {
    console.error("❌ Error:", err.message);
  }
}

main();
