import "dotenv/config";
import {
  createPublicClient,
  createWalletClient,
  encodeFunctionData,
  http,
} from "viem";
import { privateKeyToAccount } from "viem/accounts";
import { sepolia } from "viem/chains";

const chain = sepolia;
const rpcUrl = process.env.RPC_URL as string;

if (!rpcUrl) throw new Error("Missing RPC_URL");
if (!process.env.EOA_PRIVATE_KEY) throw new Error("Missing EOA_PRIVATE_KEY");
if (!process.env.RELAY_PRIVATE_KEY) throw new Error("Missing RELAY_PRIVATE_KEY");
if (!process.env.EIP7702_DELEGATED_ADDRESS)
  throw new Error("Missing EIP7702_DELEGATED_ADDRESS");

const eoa = privateKeyToAccount(process.env.EOA_PRIVATE_KEY as `0x${string}`);
const relay = privateKeyToAccount(process.env.RELAY_PRIVATE_KEY as `0x${string}`);

const publicClient = createPublicClient({
  chain,
  transport: http(rpcUrl),
});

const walletClient = createWalletClient({
  account: relay,
  chain,
  transport: http(rpcUrl),
});

const delegationAddress = process.env.EIP7702_DELEGATED_ADDRESS as `0x${string}`;

const delegationAbi = [
  {
    type: "function",
    name: "initialize",
    stateMutability: "payable",
    inputs: [],
    outputs: [],
  },
  {
    type: "function",
    name: "ping",
    stateMutability: "nonpayable",
    inputs: [],
    outputs: [],
  },
] as const;

async function main() {
  // authorization は EOA の鍵で署名（relay送信）
  const authorization = await walletClient.signAuthorization({
    account: eoa,
    contractAddress: delegationAddress,
    // executor: "self", // EOA自身送信モデルにする場合は有効化
  });

  console.log("signed authorization");
  console.dir(authorization, { depth: null });

  const hash = await walletClient.sendTransaction({
    authorizationList: [authorization],
    // 重要: to は delegationAddress ではなく EOA
    to: eoa.address,
    data: encodeFunctionData({
      abi: delegationAbi,
      functionName: "initialize",
    }),
    value: 0n,
  });

  console.log("tx hash:", hash);

  const receipt = await publicClient.waitForTransactionReceipt({ hash });
  console.log("receipt:", receipt.status);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
