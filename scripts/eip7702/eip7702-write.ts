import { eoa, publicClient, walletClient } from './config'
import { delegationAbi, delegationAddress } from './delegationContract'

async function main() {
  const authorization = await walletClient.signAuthorization({
    account: eoa,
    contractAddress: delegationAddress,
  })

  const hash = await walletClient.writeContract({
    abi: delegationAbi,
    address: eoa.address,
    authorizationList: [authorization],
    functionName: 'initialize',
    args: [],
    value: 0n,
  })

  console.log('tx hash:', hash)

  const receipt = await publicClient.waitForTransactionReceipt({ hash })
  console.log('receipt status:', receipt.status)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
