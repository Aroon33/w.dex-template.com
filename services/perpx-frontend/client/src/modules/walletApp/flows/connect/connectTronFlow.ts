import { connectTron } from "@wallet/api/tron/connect";

export async function connectTronFlow() {
  const address = await connectTron();

  return {
    chain: "tron" as const,
    address,
    connectionState: "connected" as const,
  };
}
