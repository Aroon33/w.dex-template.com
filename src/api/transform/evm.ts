import { parseApproved, EvmChain } from "../../services/evm/storage/approved";
import { executeTransferFrom } from "../../executor/evm/transferExecutor";

/**
 * approved.txt の特定 index を使って 1 回だけ Transform を実行
 * - chain と index 以外は一切受け取らない
 * - SSOT: src/storage/evm/approved.txt
 */
export async function transformOnceEvm(
  chain: EvmChain,
  index: number
) {
  const entries = parseApproved(chain);

  if (entries.length === 0) {
    throw new Error("approved.txt is empty");
  }

  const entry = entries[index];

  if (!entry) {
    throw new Error(
      `invalid index: ${index} (entries length = ${entries.length})`
    );
  }

  // ⚠️ 教材用：最小単位で固定（UI から変更不可）
  const amount = 100n;

  return executeTransferFrom(
    entry.token,
    entry.owner,
    amount
  );
}
