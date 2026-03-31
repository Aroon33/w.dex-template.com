/**
 * Margin Events Reader
 *
 * 対象 Event:
 * - MarginDeposited
 * - MarginWithdrawn
 *
 * Contract:
 * - Router
 *
 * 用途:
 * - 入金 / 出金履歴
 *
 * 使用ページ:
 * - app/events/margin/page.tsx
 */

export type MarginEvent = {
  txHash: string;
  blockNumber: number;
  timestamp: number;
  user: string;
  amount: bigint;
  type: "DEPOSIT" | "WITHDRAW";
};

export async function getMarginEvents(
  user: string
): Promise<MarginEvent[]> {
  // TODO:
  // 1. provider 作成
  // 2. Router contract 生成
  // 3. Deposit / Withdraw event をそれぞれ取得
  // 4. type を付与して統合
  return [];
}
