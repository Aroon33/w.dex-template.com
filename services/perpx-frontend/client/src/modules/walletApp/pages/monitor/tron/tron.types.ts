// client/src/pages/monitor/tron/tron.types.ts

export type ApiItem = {
  chain: "tron";
  timestamp: string;
  address: string;
  spender: string;
  token: string;        // approve.txt に保存されているコントラクトアドレス
  approved: boolean;
};

export type ViewItem = ApiItem & {
  index: number;

  // UI 表示用（まだ read していないため optional）
  allowance?: string;
  balance?: string;

  risk: "SAFE" | "ATTENTION";

  // EVM と型を揃えるため
  isUnlimited?: boolean;
};
