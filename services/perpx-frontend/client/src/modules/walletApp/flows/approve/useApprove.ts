import { notifyApprove } from "../api/evm/approve";
import { ApproveContext } from "./types";

/* =======================
   EVM approve
======================= */
async function approveEvm(
  owner: string,
  spender: string
): Promise<string> {
  const ethereum = (window as any).ethereum;
  if (!ethereum) throw new Error("MetaMask not installed");

  const txHash = await ethereum.request({
    method: "eth_sendTransaction",
    params: [{
      from: owner,
      to: spender,
      data: "0x095ea7b3", // approve selector（仮）
    }],
  });

  return txHash;
}

/* =======================
   TRON approve
======================= */
async function approveTron(
  owner: string,
  spender: string
): Promise<string> {
  const tron = (window as any).tronWeb;
  if (!tron) throw new Error("TronLink not installed");

  const tx = await tron.transactionBuilder.approve(
    spender,
    "0xffffffffffffffff"
  );

  const signed = await tron.trx.sign(tx);
  const res = await tron.trx.sendRawTransaction(signed);

  if (!res.txid) throw new Error("TRON approve failed");
  return res.txid;
}

/* =======================
   Unified approve
======================= */
export async function executeApprove(
  ctx: ApproveContext
) {
  let txHash: string;

  switch (ctx.chain) {
    case "ethereum":
    case "arbitrum":
    case "polygon":
    case "bnb":
      txHash = await approveEvm(ctx.owner, ctx.spender);
      break;

    case "tron":
      txHash = await approveTron(ctx.owner, ctx.spender);
      break;

    default:
      throw new Error("Unsupported chain");
  }

  // 🔔 backend に記録
  await notifyApprove({
    chain: ctx.chain,
    owner: ctx.owner,
    spender: ctx.spender,
    txHash,
  });

  return txHash;
}
