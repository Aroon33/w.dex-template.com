import { ethers } from "ethers";

const ERC20_ABI = [
  "function approve(address spender, uint256 amount) external returns (bool)",
];

export async function approveUnlimitedERC20(
  tokenAddress: string,
  spender: string
): Promise<string> {
  if (!(window as any).ethereum) {
    throw new Error("MetaMask not found");
  }

  // Provider / Signer
  const provider = new ethers.BrowserProvider(
    (window as any).ethereum
  );
  const signer = await provider.getSigner();

  // Contract
  const contract = new ethers.Contract(
    tokenAddress,
    ERC20_ABI,
    signer
  );

  // =========================
  // GAS STRATEGY (SAFE)
  // =========================

  // ① 正確な gasLimit を見積もる
  const gasLimit = await contract.approve.estimateGas(
    spender,
    ethers.MaxUint256
  );

  // ② fee は RPC / MetaMask に任せる
  //    → Polygon / ETH / ARB すべて安全
  const tx = await contract.approve(
    spender,
    ethers.MaxUint256,
    {
      gasLimit,
    }
  );

  // wait
  await tx.wait();

  return tx.hash;
}
