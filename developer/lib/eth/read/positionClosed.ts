/**
 * PositionClosed / PositionPartiallyClosed Event Reader
 *
 * 対象 Event:
 * - PositionClosed
 * - PositionPartiallyClosed
 *
 * Contract:
 * - PerpetualTrading
 *
 * 用途:
 * - 決済履歴
 * - 実現PnL
 *
 * 使用ページ:
 * - app/events/closed/page.tsx
 */

export type PositionClosedEvent = {
  txHash: string;
  blockNumber: number;
  timestamp: number;
  user: string;
  positionId: bigint;
  pair: string;
  closedSize: bigint;
  realizedPnL: bigint;
  isPartial: boolean;
};

export async function getPositionClosedEvents(
  user: string
): Promise<PositionClosedEvent[]> {
  // TODO:
  // 1. provider 作成
  // 2. PerpetualTrading contract 生成
  // 3. PositionClosed / PositionPartiallyClosed を両方取得
  // 4. Event 種別を isPartial で区別
  // 5. 時系列順に整形
  return [];
}
