import "dotenv/config"
import { createWalletClient, http } from "viem"
import { mainnet } from "viem/chains"
import { privateKeyToAccount } from "viem/accounts"
import fs from "fs"

const account = privateKeyToAccount(
  process.env.PRIVATE_KEY as `0x${string}`
)

const client = createWalletClient({
  account,
  chain: mainnet,
  transport: http(process.env.MAINNET_RPC_URL)
})

async function deploy() {

  const artifact = JSON.parse(
    fs.readFileSync(
      "./artifacts/contracts/Delegation.sol/Delegation.json",
      "utf8"
    )
  )

  const hash = await client.deployContract({
    abi: artifact.abi,
    bytecode: artifact.bytecode,
    gas: 3000000n
  })

  console.log("deploy tx:", hash)
}

deploy()