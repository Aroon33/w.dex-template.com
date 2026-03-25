const { ethers } = require("hardhat");

async function main() {
  const [signer] = await ethers.getSigners();
  const FORWARDER = "0x654Ab4DB52C94A529A1D4045f67c959CAac9e049";
  const TOKENA = "0x1613C7BC2b033E1A99207F3f99Af21991Cfe5F46";

  const TOKENB = "0x132F1CcD617b5b4e92865E5D9128C9899Ac2A9dc";
  const RECIPIENT = "0x2eC1d39573fB917B8B60348c7B51FFCC2bbaD305";
  const AMOUNT = ethers.parseUnits("10", 18);

  const domain = {
    name: "BatchExecutor",
    version: "1",
    chainId: 11155111,
    verifyingContract: FORWARDER,
  };

  const types = {
    Execute: [
      { name: "from", type: "address" },
      { name: "calls", type: "Call[]" },
    ],
    Call: [
      { name: "to", type: "address" },
      { name: "value", type: "uint256" },
      { name: "data", type: "bytes" },
    ],
  };

  const iface = new ethers.Interface(["function transfer(address,uint256)"]);
  const calls = [
  {
    to: TOKENA,
    value: 0,
    data: iface.encodeFunctionData("transfer", [
      RECIPIENT,
      AMOUNT,
    ]),
  },
  {
    to: TOKENB,
    value: 0,
    data: iface.encodeFunctionData("transfer", [
      RECIPIENT,
      AMOUNT,
    ]),
  },
];


  const message = { from: signer.address, calls };
  const signature = await signer.signTypedData(domain, types, message);

  console.log(JSON.stringify({
    from: signer.address,
    signature,
    domain,
    types,
    message
  }, null, 2));
}

main().catch(console.error);
