import { verifyAuthorization, recoverAuthorizationAddress } from "viem";
import { eoa } from "./config";

async function main() {
  const authorization = {
    chainId: 11155111,
    contractAddress: "0xYourDelegationContractAddress",
    nonce: 0n,
    yParity: 0,
    r: "0x...",
    s: "0x...",
  } as const;

  const recovered = await recoverAuthorizationAddress(authorization);
  console.log("recovered:", recovered);

  const ok = await verifyAuthorization({
    address: eoa.address,
    authorization,
  });
  console.log("valid:", ok);
}

main().catch(console.error);
