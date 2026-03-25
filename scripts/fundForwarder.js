const { ethers } = require("hardhat");

async function main() {
  const [signer] = await ethers.getSigners();

  const FORWARDER = "0x8cfdf4555A1f70043C84684C4B2F5e7829E9A97F";
  const TOKEN_A  = "0x9cd95353Da641808ce9247d6CA6E2aEC014a9683";
  const TOKEN_B  = "0x069fEF6E7Db8230AD216e96538987FFD41502dF3";

  const tokenA = await ethers.getContractAt("TestToken", TOKEN_A);
  const tokenB = await ethers.getContractAt("TestToken", TOKEN_B);

  console.log("Funding Forwarder...");

  await (await tokenA.transfer(FORWARDER, ethers.parseEther("1000"))).wait();
  await (await tokenB.transfer(FORWARDER, ethers.parseEther("1000"))).wait();

  console.log("Done");
}

main().catch(console.error);
