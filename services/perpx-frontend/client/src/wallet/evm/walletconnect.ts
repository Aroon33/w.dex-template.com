import { WalletConnectResult } from "../types";
import { getWalletConnectClient } from "../walletConnectClient";

export async function connectEvmWalletConnect(): Promise<WalletConnectResult> {
  const client = await getWalletConnectClient();

  const { uri, approval } = await client.connect({
    requiredNamespaces: {
      eip155: {
        methods: ["eth_sendTransaction", "eth_sign"],
        chains: ["eip155:1"], // Ethereum mainnet
        events: [],
      },
    },
  });

  if (uri) {
    console.log("WalletConnect URI:", uri);
    alert("QR を SafePal / Trust 等でスキャンしてください");
  }

  const session = await approval();

  const account =
    session.namespaces.eip155.accounts[0]; // eip155:1:0x...

  const [, chainId, address] = account.split(":");

  return {
    chain: "ethereum",
    provider: "walletconnect",
    address,
    network: chainId,
  };
}
