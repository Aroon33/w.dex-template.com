import {
  createWalletClient,
  custom,
  parseSignature,
  type Address
} from "viem"

import { mainnet } from "viem/chains"

declare global {
  interface Window {
    ethereum?: any
  }
}

export async function run7702(
  wallet: string,
  delegation: string
): Promise<string> {

  const ethereum = window.ethereum
  if (!ethereum) throw new Error("MetaMask required")

  const walletClient = createWalletClient({
    chain: mainnet,
    transport: custom(ethereum)
  })

  const [account] = await walletClient.requestAddresses()

  const nonceHex = await ethereum.request({
    method: "eth_getTransactionCount",
    params: [account, "latest"]
  })

  const nonce = parseInt(nonceHex, 16)

  const typedData = {
    domain: {
      name: "EIP7702Authorization",
      version: "1",
      chainId: mainnet.id
    },
    primaryType: "Authorization",
    types: {
      Authorization: [
        { name: "chainId", type: "uint256" },
        { name: "contractAddress", type: "address" },
        { name: "nonce", type: "uint256" }
      ]
    },
    message: {
      chainId: mainnet.id,
      contractAddress: delegation,
      nonce
    }
  }

  const signatureHex = await ethereum.request({
    method: "eth_signTypedData_v4",
    params: [account, JSON.stringify(typedData)]
  })

  const { r, s, yParity } = parseSignature(signatureHex)

  const authorization = {
    chainId: mainnet.id,
    contractAddress: delegation as Address,
    nonce,
    r,
    s,
    yParity
  }

  const res = await fetch("/api/send7702", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ authorization })
  })

  const json = await res.json()

  return json.txHash
}