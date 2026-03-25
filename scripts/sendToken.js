const { ethers } = require("hardhat");

async function main() {
  const [sender] = await ethers.getSigners();

  const FORWARDER = "0x654Ab4DB52C94A529A1D4045f67c959CAac9e049";
  const TOKENA = "0x1613C7BC2b033E1A99207F3f99Af21991Cfe5F46";

  const TOKENB = "0x132F1CcD617b5b4e92865E5D9128C9899Ac2A9dc";

  const AMOUNT = ethers.parseUnits("100", 18);

  const token = await ethers.getContractAt(
    [
      "function transfer(address,uint256) external returns (bool)",
      "function balanceOf(address) external view returns (uint256)",
    ],
    TOKENA
  );

  const tx = await token.transfer(FORWARDER, AMOUNT);
  await tx.wait();

  const bal = await token.balanceOf(FORWARDER);
  console.log("Forwarder TokenA balance:", bal.toString());
}

main().catch(console.error);
