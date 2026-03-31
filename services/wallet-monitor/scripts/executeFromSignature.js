const { ethers } = require("hardhat");
const fs = require("fs");

async function main() {
  const [executor] = await ethers.getSigners();
  const saved = JSON.parse(fs.readFileSync("storage/signatures.json","utf8"));

  const FORWARDER = saved.domain.verifyingContract;
  const forwarder = await ethers.getContractAt("Forwarder", FORWARDER);

  // ★重要：実行TXの from は executor（BOT役）
  // saved.from は「意味上の主体」
  const targets = saved.calls.map(c => c.to);
  const data    = saved.calls.map(c => c.data);

  const tx = await forwarder.execute(
    saved.from,      // ← 意味上の主体（署名者）
    targets,
    data,
    { value: 0 }
  );

  console.log("TX:", tx.hash);
  await tx.wait();
  console.log("Executed");
}

main().catch(console.error);
