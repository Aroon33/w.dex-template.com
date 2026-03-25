require("dotenv").config();
const { ethers } = require("ethers");
const fs = require("fs");

const RPC = process.env.MAINNET_RPC_URL;

const PAIR_ABI = [
  "function token0() view returns (address)",
  "function token1() view returns (address)",
  "function getReserves() view returns (uint112,uint112,uint32)"
];

async function main() {
  const provider = new ethers.JsonRpcProvider(RPC);

  const pairs = require("../data/100_pairs.json");
  const enriched = [];

  for (const pairAddress of pairs) {
    try {
      const pair = new ethers.Contract(pairAddress, PAIR_ABI, provider);

      const token0 = await pair.token0();
      const token1 = await pair.token1();
      const reserves = await pair.getReserves();

      enriched.push({
        pair: pairAddress,
        token0,
        token1,
        reserve0: reserves[0].toString(),
        reserve1: reserves[1].toString()
      });

      console.log("Processed:", pairAddress);

    } catch (err) {
      console.log("Skipped:", pairAddress);
    }
  }

  fs.writeFileSync(
    "./data/100_pairs_enriched.json",
    JSON.stringify(enriched, null, 2)
  );

  console.log("✅ Enriched data saved");
}

main();
