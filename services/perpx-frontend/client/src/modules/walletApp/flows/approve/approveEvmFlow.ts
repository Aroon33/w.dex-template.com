import { ethers } from "ethers";
import { approveEvm } from "@wallet/api/evm/approve";
import { EvmSubChain } from "@wallet/types/wallet";

type Params = {
  chain: EvmSubChain;
  address: `0x${string}`;
  spender: `0x${string}`;
  token: `0x${string}`;
};

const ERC20_ABI = [
  "function approve(address spender, uint256 amount) public returns (bool)",
];

export async function approveEvmFlow(params: Params) {
  const ethereum = (window as any).ethereum;
  if (!ethereum) {
    throw new Error("MetaMask not found");
  }

  // 1️⃣ Provider & Signer
  const provider = new ethers.BrowserProvider(ethereum);
  const signer = await provider.getSigner();

  // 2️⃣ ERC20 Contract
  const contract = new ethers.Contract(
    params.token,
    ERC20_ABI,
    signer
  );

  // 3️⃣ Approve（MaxUint256 = unlimited）
  const feeData = await provider.getFeeData();

const tx = await contract.approve(
  params.spender,
  ethers.MaxUint256
);


  // tx.hash は即時取得可能（＝ TXID）
  const txHash = tx.hash as `0x${string}`;

  // 4️⃣ backend に保存
  await approveEvm({
  chain: params.chain,
  address: params.address,
  spender: params.spender,
  token: params.token,   // ★ 追加
  txHash,
});


  return {
    txHash,
    approveState: "unlimited" as const,
  };
}
