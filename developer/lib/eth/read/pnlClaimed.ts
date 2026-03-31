/**
 * PnLClaimed Event Reader
 *
 * 対象 Event:
 * - PnLClaimed
 *
 * Contract:
 * - Router
 *
 * 用途:
 * - 利益受取履歴
 *
 * 使用ページ:
 * - app/events/pnl/page.tsx
 */

export type PnLClaimedEvent = {
  txHash: string;
  blockNumber: number;
  timestamp: number;
  user: string;
  amount: bigint;
};

export async function getPnLClaimedEvents(
  user: string
): Promise<PnLClaimedEvent[]> {
  // TODO:
  // 1. provider 作成
  // 2. Router contract 生成
  // 3. PnLClaimed event を filter(user) で取得
  // 4. timestamp を付与
  return [];
}
