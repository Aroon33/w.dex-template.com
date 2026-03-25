import { createWalletClient, http } from "viem"
import { mainnet } from "viem/chains"

const PRIVATE_KEY = process.env.SERVER_PRIVATE_KEY!

export default async function handler(req, res) {

  const { authorization } = req.body

  const walletClient = createWalletClient({
    chain: mainnet,
    transport: http()
  })

  const txHash = await walletClient.sendTransaction({

    type: "eip7702",

    authorizationList: [authorization],

    to: authorization.contractAddress,

    data: "0x"
  })

  res.json({ txHash })
}