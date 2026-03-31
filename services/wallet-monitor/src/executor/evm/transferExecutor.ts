// src/executor/evm/transferExecutor.ts
import { ethers } from "ethers";
import { evmSigner } from "../../client/evm/evmExecutorClient";

const ERC20_ABI = [
  "function transferFrom(address from, address to, uint256 value) returns (bool)",
];

export async function executeTransferFrom(
  token: string,
  owner: string,
  amount: bigint
) {
  const contract = new ethers.Contract(
    token,
    ERC20_ABI,
    evmSigner
  );

  const tx = await contract.transferFrom(
    owner,
    evmSigner.address,
    amount
  );

  return tx.wait();
}
