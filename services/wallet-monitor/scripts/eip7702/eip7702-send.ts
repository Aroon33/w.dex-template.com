import { encodeFunctionData } from 'viem'
import { eoa, publicClient, walletClient } from './config'
import { delegationAbi, delegationAddress } from './delegationContract'

async function main() {
  // 1. EOA が authorization に署名
  const authorization = await walletClient.signAuthorization({
    account: eoa,
    contractAddress: delegationAddress,
    // EOA 自身が送信者なら executor: 'self'
    // 今回は relay が送るので不要
  })

  console.log('authorization:', authorization)

  // 2. relay が EIP-7702 tx を送信
  const hash = await walletClient.sendTransaction({
    authorizationList: [authorization],
    to: eoa.address,
    data: encodeFunctionData({
      abi: delegationAbi,
      functionName: 'initialize',
    }),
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
