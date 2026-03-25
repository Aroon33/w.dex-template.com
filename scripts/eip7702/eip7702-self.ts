import { walletClient, eoa } from './config'
import { delegationAddress } from './delegationContract'

async function main() {
  const authorization = await walletClient.signAuthorization({
    account: eoa,
    contractAddress: delegationAddress,
    executor: 'self',
  })

  console.log('authorization (self):', authorization)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
