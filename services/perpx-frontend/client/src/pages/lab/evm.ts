import { ethers } from "ethers";

export const ERC20_ABI = [
  "function balanceOf(address) view returns (uint256)",
  "function allowance(address owner, address spender) view returns (uint256)",
  "function approve(address spender, uint256 amount) returns (bool)",
  "function decimals() view returns (uint8)",
];

export function getProvider() {
  if (!(window as any).ethereum) throw new Error("MetaMask not found");
  return new ethers.BrowserProvider((window as any).ethereum);
}
