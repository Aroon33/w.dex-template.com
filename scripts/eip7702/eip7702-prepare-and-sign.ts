import { walletClient } from './config'
import { eoa } from './config'
import { delegationAddress } from './delegationContract'

async function main() {
  const prepared = await walletClient.prepareAuthorization({
    account: eoa,
    contractAddress: delegationAddress,
    // 必要なら明示
    // chainId: 11155111,
    // nonce: 5,
  })

  console.log('prepared authorization:', prepared)

  const signed = await walletClient.signAuthorization(prepared)

  console.log('signed authorization:', signed)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
