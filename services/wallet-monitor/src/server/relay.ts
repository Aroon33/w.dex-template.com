import "dotenv/config"
import express from "express"
import { createWalletClient, createPublicClient, http } from "viem"
import { mainnet } from "viem/chains"
import { privateKeyToAccount } from "viem/accounts"

import bodyParser from "body-parser"


const relay = privateKeyToAccount(process.env.RELAY_PRIVATE_KEY as `0x${string}`)

const publicClient = createPublicClient({
  chain: mainnet,
  transport: http(process.env.RPC_URL)
})

const walletClient = createWalletClient({
  account: relay,
  chain: mainnet,
  transport: http(process.env.RPC_URL)
})


const app = express()
app.use(bodyParser.json())

app.post("/send7702", async (req, res) => {

  console.log("request received")

  const { authorization, to, data } = req.body

  console.log(authorization)
  console.log(to)

  res.json({
    status:"received"
  })

})

app.listen(3001, "127.0.0.1", () => {
  console.log("relay running")
})