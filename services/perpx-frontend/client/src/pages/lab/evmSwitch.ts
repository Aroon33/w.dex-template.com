export async function switchChain(chainId: string) {
  const eth = (window as any).ethereum;
  if (!eth) throw new Error("No wallet");

  await eth.request({
    method: "wallet_switchEthereumChain",
    params: [{ chainId }],
  });
}
