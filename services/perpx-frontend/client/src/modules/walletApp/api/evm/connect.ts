import { apiFetch } from "@wallet/api";

export type EvmSubChain = "eth" | "bnb" | "arb" | "pol";

export type ConnectEvmResponse = {
  ok: boolean;
  created: boolean;
  userId?: string;
  address: string;
  email?: string | null;
  emailVerified?: boolean;
};

export async function connectEvm(subChain: EvmSubChain): Promise<ConnectEvmResponse> {
  const eth = (window as any).ethereum;

  if (!eth) {
    throw new Error("MetaMask is not installed");
  }

  const accounts: string[] = await eth.request({
    method: "eth_requestAccounts",
  });

  const address = String(accounts?.[0] || "").toLowerCase();
  if (!address) {
    throw new Error("No EVM account found");
  }

  try {
    const res = await apiFetch<ConnectEvmResponse>("/api/evm/connect", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        subChain,
        address,
      }),
    });

    return {
      ...res,
      address,
    };
  } catch (e) {
    console.warn("[connectEvm] backend notify failed", e);
    return {
      ok: true,
      created: false,
      address,
    };
  }
}

export async function registerEmailForWallet(address: string, email: string) {
  return apiFetch<{ ok: boolean; userId?: string; address: string; email?: string | null; emailVerified?: boolean }>(
    "/api/evm/register-email",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ address: String(address).toLowerCase(), email }),
    }
  );
}
