import "dotenv/config"
import { createPublicClient, createWalletClient, http } from "viem"
import { privateKeyToAccount } from "viem/accounts"
import { mainnet } from "viem/chains"

const rpc = process.env.EIP7702_RPC_URL!

export const chain = mainnet

export const eoa = privateKeyToAccount(
  process.env.EOA_PRIVATE_KEY as `0x${string}`
)

export const relay = privateKeyToAccount(
  process.env.RELAY_PRIVATE_KEY as `0x${string}`
)

export const publicClient = createPublicClient({
  chain,
  transport: http(rpc)
})

export const walletClient = createWalletClient({
  account: relay,
  chain,
  transport: http(rpc)
})