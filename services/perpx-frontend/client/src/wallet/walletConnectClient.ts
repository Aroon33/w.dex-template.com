import SignClient from "@walletconnect/sign-client";

let client: SignClient | null = null;

export async function getWalletConnectClient() {
  if (client) return client;

  client = await SignClient.init({
    projectId: "YOUR_WALLETCONNECT_PROJECT_ID", // ★必須
    metadata: {
      name: "Perpx DEX",
      description: "Perpx Wallet Connect",
      url: "https://perpx.io",
      icons: [],
    },
  });

  return client;
}
