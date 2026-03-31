import type { MainChain, SubChain } from "@wallet/states/chains";

export type ViewItem = {
  /* ID */
  id: string;

  /* 署名元 */
  from: string;
  owner: string;

  /* チェーン */
  chain: MainChain;     // "EVM"
  subChain: SubChain;   // "ETH" | "ARB" | etc

  /* 署名情報 */
  signature: string;
  payload: any;

  /* 監視用 */
  txCount: number;
  signType?: string;

  /* 保存日時 */
  savedAt: string;
  timestamp: string;

  /* 互換表示用 */
  spender?: string;
  allowance?: string;
  balance?: string;
  token?: string;
  to?: string;
  monitorIndex?: number;

  /* 将来拡張（optional） */
  risk?: "SAFE" | "ATTENTION";
  approved?: boolean;
};
