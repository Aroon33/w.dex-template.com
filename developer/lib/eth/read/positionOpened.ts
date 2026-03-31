/**
 * PositionOpened Event Reader
 *
 * 対象 Event:
 * - PositionOpened
 *
 * Contract:
 * - Router
 *
 * 用途:
 * - 建玉履歴（エントリー）
 *
 * 使用ページ:
 * - app/events/opened/page.tsx
 */

export type PositionOpenedEvent = {
  txHash: string;
  blockNumber: number;
  timestamp: number;
  user: string;
  positionId: bigint;
  pair: string;
  size: bigint;
};

export async function getPositionOpenedEvents(
  user: string
): Promise<PositionOpenedEvent[]> {
  // TODO:
  // 1. provider を作成（RPC / signer 不要）
  // 2. Router contract を生成
  // 3. PositionOpened event の filter を作成（indexed user）
  // 4. queryFilter で logs 取得
  // 5. blockNumber → timestamp 変換
  // 6. UI 用に整形して返却
  return [];
}
