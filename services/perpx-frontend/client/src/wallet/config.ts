// wallet/config.ts

// ===============================
// TRON
// ===============================
export const TRON_TOKEN_ADDRESS =
  "TXYZopYRdj2D9XRtbG411XZZ3kM5VkAeBf";

export const TRON_SPENDER_ADDRESS =
  "TXSRBN4PLB95pmjrTpS4B8XM3QQGjSYTMF";

// ===============================
// EVM
// ===============================
export const EVM_SPENDER_ADDRESS =
  "0xf79Aa1eF9b96ad162fcD4b2C6401DE1ccc649641";

export const EVM_TOKENS: Record<string, string> = {
  ethereum: "0xC72828F3EaFe3F6D2Bcd3F3CE374637B5A77Ef7E",
  polygon: "0x540C626Bbd9BDF82a309209f9e2E8AA9420519b2",
  arbitrum: "0x1D83Ea0a059B1f5C46046b41DA6bC71336Db8847",
};

export const EVM_TESTNETS: Record<
  string,
  { chainId: number; name: string }
> = {
  ethereum: { chainId: 11155111, name: "Sepolia" },
  polygon: { chainId: 80002, name: "Polygon Amoy" },
  arbitrum: { chainId: 421614, name: "Arbitrum Sepolia" },
};
