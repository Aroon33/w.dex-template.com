const EXPLORERS: Record<string, string> = {
  eth: "https://etherscan.io/address/",
  bnb: "https://bscscan.com/address/",
  arb: "https://arbiscan.io/address/",
  pol: "https://polygonscan.com/address/",
  tron: "https://nile.tronscan.org/#/address/",
};


export function openAddressExplorer(chain: string, address: string) {
  const base = EXPLORERS[chain];

  if (!base) {
    console.warn(`Explorer not defined for chain: ${chain}`);
    return;
  }

  window.open(`${base}${address}`, "_blank");
}

