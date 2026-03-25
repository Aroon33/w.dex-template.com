const { ethers } = require("hardhat");

async function main() {
  const Forwarder = await ethers.getContractFactory("Forwarder");
  const forwarder = await Forwarder.deploy();
  await forwarder.waitForDeployment();

  console.log("Forwarder deployed to:", await forwarder.getAddress());
}

main().catch(console.error);
