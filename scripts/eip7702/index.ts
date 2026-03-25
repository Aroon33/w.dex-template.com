import { createPublicClient, createWalletClient, encodeFunctionData, http } from 'viem'
import { privateKeyToAccount } from 'viem/accounts'
import { sepolia } from 'viem/chains'

const chain = sepolia
const rpcUrl = process.env.RPC_URL as string

const eoa = privateKeyToAccount(process.env.EOA_PRIVATE_KEY as `0x${string}`)
const relay = privateKeyToAccount(process.env.RELAY_PRIVATE_KEY as `0x${string}`)

const publicClient = createPublicClient({
 chain,
 transport: http(rpcUrl),
})

const walletClient = createWalletClient({
 account: relay,
 chain,
 transport: http(rpcUrl),
})

const delegationAddress = '0xYourDelegationContractAddress' as const

const delegationAbi = [
 {
  type: 'function',
  name: 'initialize',
  stateMutability: 'payable',
  inputs: [],
  outputs: [],
 },
 {
  type: 'function',
  name: 'ping',
  stateMutability: 'nonpayable',
  inputs: [],
  outputs: [],
 },
] as const

async function main() {
 const authorization = await walletClient.signAuthorization({
  account: eoa,
  contractAddress: delegationAddress,
 })

 console.log('signed authorization')
 console.dir(authorization, { depth: null })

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
 console.log('receipt:', receipt.status)
}

main().catch((err) => {
 console.error(err)
 process.exit(1)
})
