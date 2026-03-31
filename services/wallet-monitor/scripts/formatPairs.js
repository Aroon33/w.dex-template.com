const fs = require("fs");

const raw = require("../data/raw_pairs.json");

// ベーストークン指定
const BASE_SYMBOL = "WETH";

const formatted = raw
  .filter(p => p.quoteToken && p.quoteToken.symbol === BASE_SYMBOL)
  .map(p => ({
    tokenSymbol: p.baseToken.symbol,
    tokenAddress: p.baseToken.address,
    baseSymbol: p.quoteToken.symbol,
    baseAddress: p.quoteToken.address,
    priceUsd: Number(p.priceUsd),
    liquidityUsd: p.liquidity?.usd || 0
  }));

if (!fs.existsSync("./data")) {
  fs.mkdirSync("./data");
}

fs.writeFileSync(
  "./data/formatted_pairs.json",
  JSON.stringify(formatted, null, 2)
);

console.log("✅ saved: data/formatted_pairs.json");
console.log("Formatted pairs:", formatted.length);
