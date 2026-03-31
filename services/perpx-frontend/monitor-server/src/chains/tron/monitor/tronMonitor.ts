import { getBalance } from "./balanceWatcher.js";
import { getAllowance } from "../api/allowanceChecker.js";
import { loadTronApprovals } from "../store/approvalStore.js";
import { BALANCE_THRESHOLD } from "../../../config";

export async function getTronMonitorState() {
  const approvals = loadTronApprovals();
  const result = [];

  for (const { owner, spender } of approvals) {
    const allowance = await getAllowance(owner, spender);
    const balance = await getBalance(owner);

    let status = "NO_ALLOWANCE";
    if (allowance > 0 && balance < BALANCE_THRESHOLD) status = "BELOW_THRESHOLD";
    if (allowance > 0 && balance >= BALANCE_THRESHOLD) status = "ELIGIBLE";

    result.push({
      chain: "tron",
      owner,
      spender,
      allowance,
      balance,
      status,
    });
  }

  return result;
}
