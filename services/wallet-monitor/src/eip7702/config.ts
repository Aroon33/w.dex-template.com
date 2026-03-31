import "dotenv/config";
import { Address } from "./types";

export type Eip7702Config = {
  authority: Address;
  delegatedAddress: Address;
  multicall3: Address;
  chainId: number;
  rpc: string;
};

function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`Missing env: ${name}`);
  return value;
}

export function loadEip7702Config(): Eip7702Config {
  return {
    authority: requireEnv("EIP7702_AUTHORITY") as Address,
    delegatedAddress: requireEnv("EIP7702_DELEGATED_ADDRESS") as Address,
    multicall3: requireEnv("EIP7702_MULTICALL3") as Address,
    chainId: Number(requireEnv("EIP7702_CHAIN_ID")),
    rpc: requireEnv("EIP7702_RPC_URL"),
  };
}
