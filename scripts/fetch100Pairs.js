require("dotenv").config();
const { ethers } = require("ethers");
const fs = require("fs");

const RPC = process.env.MAINNET_RPC_URL;

// Uniswap V2 Factory（Mainnet）
const FACTORY_ADDRESS = "0x5C69bEe701ef814a2B6a3EDD4B1652CB9cc5aA6f";

const FACTORY_ABI = [
  "function allPairsLength() view returns (uint256)",
  "function allPairs(uint256) view returns (address)"
];

async function main() {
  const provider = new ethers.JsonRpcProvider(RPC);

  const factory = new ethers.Contract(
    FACTORY_ADDRESS,
    FACTORY_ABI,
    provider
  );

  const total = await factory.allPairsLength();
  console.log("Total pairs on chain:", total.toString());

  const limit = 100;
  const pairs = [];

  for (let i = 0; i < limit; i++) {
    const pair = await factory.allPairs(i);
    pairs.push(pair);
  }

  fs.writeFileSync(
    "./data/100_pairs.json",
    JSON.stringify(pairs, null, 2)
  );

  console.log("✅ 100 pairs saved");
}

main();
