import { WalletConnectResult } from "../types";
import { getWalletConnectClient } from "../walletConnectClient";

export async function connectTronWalletConnect(): Promise<WalletConnectResult> {
  const client = await getWalletConnectClient();

  const { uri, approval } = await client.connect({
    requiredNamespaces: {
      tron: {
        methods: ["tron_signTransaction", "tron_signMessage"],
        chains: ["tron:0x2b6653dc"], // TRON mainnet
        events: [],
      },
    },
  });

  if (uri) {
    // QR を UI で表示（SafePal / TP / Trust が読む）
    console.log("WalletConnect URI:", uri);
    alert("QR を SafePal / TP でスキャンしてください");
  }

  const session = await approval();

  const tronAccount =
    session.namespaces.tron.accounts[0]; // tron:0x2b6653dc:Txxxx

  const address = tronAccount.split(":")[2];

  return {
    chain: "tron",
    provider: "walletconnect",
    address,
    network: "mainnet",
  };
}
