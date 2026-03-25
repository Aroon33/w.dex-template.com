import { eoa, walletClient, publicClient } from "./config";

async function main() {
  const delegationAddress = process.env.EIP7702_DELEGATED_ADDRESS as `0x${string}` | undefined;
  if (!delegationAddress) throw new Error("Missing EIP7702_DELEGATED_ADDRESS");

  const authorization = await walletClient.signAuthorization({
    account: eoa,
    contractAddress: delegationAddress,
    executor: "self",
  });

  console.log("signAuthorization:", authorization);

  const prepared = await publicClient.prepareAuthorization({
    account: eoa,
    contractAddress: delegationAddress,
    executor: "self",
  });

  console.log("prepareAuthorization:", prepared);
}

main().catch(console.error);
