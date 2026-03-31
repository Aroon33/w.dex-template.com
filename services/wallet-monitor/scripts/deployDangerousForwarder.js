const { ethers } = require("hardhat");

async function main() {
  const Factory = await ethers.getContractFactory("DangerousForwarder");
  const c = await Factory.deploy();
  await c.waitForDeployment();
  console.log("DangerousForwarder deployed to:", await c.getAddress());
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
