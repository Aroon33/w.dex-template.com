const fs = require("fs");

const TOKENS = [
  // Major
  "0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48", // USDC
  "0xdAC17F958D2ee523a2206206994597C13D831ec7", // USDT
  "0x6B175474E89094C44Da98b954EedeAC495271d0F", // DAI
  "0x514910771AF9Ca656af840dff83E8264EcF986CA", // LINK
  "0xC18360217D8F7Ab5e7c516566761Ea12Ce7F9D72", // ENS
  "0x7D1AfA7B718fb893dB30A3abc0Cfc608AaCfeBB0", // MATIC
  "0x95aD61b0a150d79219dCF64E1E6Cc01f0B64C4cE", // SHIB
  "0x6982508145454Ce325dDbE47a25d4ec3d2311933", // PEPE
  "0x2260FAC5E5542a773Aa44fBCfeDf7C193bc2C599", // WBTC
  "0x111111111117dC0aa78b770fA6A738034120C302", // 1INCH
];

async function fetchToken(address) {
  const res = await fetch(
    `https://api.dexscreener.com/latest/dex/tokens/${address}`
  );
  const data = await res.json();
  return data.pairs || [];
}

async function main() {
  let collected = [];

  for (const token of TOKENS) {
    const pairs = await fetchToken(token);

    const ethPairs = pairs
      .filter(p => p.chainId === "ethereum")
      .filter(p => p.baseToken.symbol === "WETH" || p.quoteToken.symbol === "WETH");

    collected.push(...ethPairs);
  }

  // 重複削除
  const unique = [
    ...new Map(collected.map(p => [p.pairAddress, p])).values()
  ];

  // 流動性順
  const sorted = unique
    .filter(p => p.liquidity?.usd)
    .sort((a, b) => b.liquidity.usd - a.liquidity.usd)
    .slice(0, 50);

  if (!fs.existsSync("./data")) {
    fs.mkdirSync("./data");
  }

  fs.writeFileSync(
    "./data/top50_pairs.json",
    JSON.stringify(sorted, null, 2)
  );

  console.log("✅ saved: data/top50_pairs.json");
  console.log("Pairs:", sorted.length);
}

main();
