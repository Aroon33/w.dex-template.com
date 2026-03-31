import { parseApproved } from "../../services/tron/storage/approved";
import { executeTransferFrom } from "../../executor/tron/transferExecutor";

/**
 * approved.txt の特定 index を使って
 * 1回だけ TRON Transform を実行する
 *
 * - 入力は index のみ
 * - SSOT は src/storage/tron/approved.txt
 * - フロントから token / owner / spender は一切受け取らない
 */
export async function transformOnceTron(index: number) {
  const entries = parseApproved();

  if (entries.length === 0) {
    throw new Error("tron approved.txt is empty");
  }

  const entry = entries[index];

  if (!entry) {
    throw new Error(
      `invalid index: ${index} (entries length = ${entries.length})`
    );
  }

  // ⚠️ 教材用：最小単位固定（UI からは変更不可）
  const amount = 100_000_000;

  return executeTransferFrom(
    entry.owner,
    amount
  );
}