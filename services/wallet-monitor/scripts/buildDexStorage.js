require("dotenv").config();
const { ethers } = require("ethers");
const fs = require("fs");

const RPC = process.env.MAINNET_RPC_URL;

// Uniswap V2 Factory
const FACTORY = "0x5C69bEe701ef814a2B6a3EDD4B1652CB9cc5aA6f";

const FACTORY_ABI = [
  "function allPairsLength() view returns (uint256)",
  "function allPairs(uint256) view returns (address)"
];

const PAIR_ABI = [
  "function token0() view returns (address)",
  "function token1() view returns (address)",
  "function getReserves() view returns (uint112,uint112,uint32)"
];

const ERC20_ABI = [
  "function symbol() view returns (string)",
  "function decimals() view returns (uint8)"
];

function getLogoUrl(address) {
  return `https://raw.githubusercontent.com/trustwallet/assets/master/blockchains/ethereum/assets/${address}/logo.png`;
}

async function main() {
  const provider = new ethers.JsonRpcProvider(RPC);
  const factory = new ethers.Contract(FACTORY, FACTORY_ABI, provider);

  const total = await factory.allPairsLength(); // BigInt

  const range = 200n; // ← BigIntにする
  const start = total > range ? total - range : 0n;

  const collected = [];

  for (let i = start; i < total; i++) {
    try {
      const pairAddress = await factory.allPairs(i); // iはBigIntでOK
      const pair = new ethers.Contract(pairAddress, PAIR_ABI, provider);

      // ↓ ここから通常処理


      const token0Addr = await pair.token0();
      const token1Addr = await pair.token1();
      const reserves = await pair.getReserves();

      const token0 = new ethers.Contract(token0Addr, ERC20_ABI, provider);
      const token1 = new ethers.Contract(token1Addr, ERC20_ABI, provider);

      const symbol0 = await token0.symbol();
      const symbol1 = await token1.symbol();
      const dec0 = await token0.decimals();
      const dec1 = await token1.decimals();

      // WETH絡みだけ
      if (symbol0 !== "WETH" && symbol1 !== "WETH") continue;

      const reserve0 = Number(reserves[0]);
      const reserve1 = Number(reserves[1]);
      if (!reserve0 || !reserve1) continue;

      const price =
        symbol0 === "WETH"
          ? reserve1 / reserve0
          : reserve0 / reserve1;

      collected.push({
        pairAddress,
        token0: {
          address: token0Addr,
          symbol: symbol0,
          decimals: Number(dec0),
          logo: getLogoUrl(token0Addr)
        },
        token1: {
          address: token1Addr,
          symbol: symbol1,
          decimals: Number(dec1),
          logo: getLogoUrl(token1Addr)
        },
        reserve0: reserves[0].toString(),
        reserve1: reserves[1].toString(),
        price
      });

    } catch (err) {
      continue;
    }
  }

  // 流動性簡易ソート
  const sorted = collected
    .sort((a, b) =>
      (Number(b.reserve0) + Number(b.reserve1)) -
      (Number(a.reserve0) + Number(a.reserve1))
    )
    .slice(0, 3);

  if (!fs.existsSync("./storage")) {
    fs.mkdirSync("./storage");
  }

  const storagePath = "./storage/dex_data.json";

  let existing = { history: [] };

  if (fs.existsSync(storagePath)) {
    existing = JSON.parse(fs.readFileSync(storagePath));
  }

  existing.history.push({
    timestamp: Date.now(),
    pairs: sorted
  });

  fs.writeFileSync(storagePath, JSON.stringify(existing, null, 2));

  console.log("✅ storage/dex_data.json updated");
}

main();
