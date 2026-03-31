/**
 * All User Events Aggregator
 *
 * 内部で使用:
 * - getPositionOpenedEvents
 * - getPositionClosedEvents
 * - getPnLClaimedEvents
 * - getMarginEvents
 *
 * 用途:
 * - 全イベントの時系列表示
 *
 * 使用ページ:
 * - app/events/all/page.tsx
 */

export type UserEvent = {
  txHash: string;
  timestamp: number;
  type: string;
  summary: string;
};

export async function getAllUserEvents(
  user: string
): Promise<UserEvent[]> {
  // TODO:
  // 1. 各 Event 取得関数を呼び出す
  // 2. 共通フォーマットに変換
  // 3. timestamp でソート
  return [];
}
