const { ethers, network } = require("hardhat");
const fs = require("fs");
const path = require("path");

async function main() {
  const [deployer] = await ethers.getSigners();
  console.log("Deployer:", deployer.address);

  // === アドレス定義（役割を分けるが今は同じ） ===
  const addresses = {
    deployer: deployer.address,
    executor: deployer.address, // ← 今は同一でOK
  };

  // ① Forwarder
  const Forwarder = await ethers.getContractFactory("Forwarder");
  const forwarder = await Forwarder.deploy();
  await forwarder.waitForDeployment();
  addresses.forwarder = await forwarder.getAddress();
  console.log("Forwarder:", addresses.forwarder);

  // ② TestToken A
  const TestToken = await ethers.getContractFactory("TestToken");
  const tokenA = await TestToken.deploy(
    "Test Token A",
    "ATKA",
    ethers.parseEther("1000000")
  );
  await tokenA.waitForDeployment();
  addresses.tokenA = await tokenA.getAddress();
  console.log("TokenA:", addresses.tokenA);

  // ③ TestToken B
  const tokenB = await TestToken.deploy(
    "Test Token B",
    "BTKB",
    ethers.parseEther("1000000")
  );
  await tokenB.waitForDeployment();
  addresses.tokenB = await tokenB.getAddress();
  console.log("TokenB:", addresses.tokenB);

  // === ファイル保存 ===
  const dir = path.join(__dirname, "..", "deployments");
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }

  const filePath = path.join(dir, `${network.name}.json`);
  fs.writeFileSync(filePath, JSON.stringify(addresses, null, 2));

  console.log(`\nAddresses saved to ${filePath}`);
  console.log("Done");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
