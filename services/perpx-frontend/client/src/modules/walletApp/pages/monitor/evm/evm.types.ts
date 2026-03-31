// client/src/pages/monitor/evm.types.ts

export type ApiItem = {
  chain: string;
  timestamp: string;
  address: string;
  spender: string;
  token: string;
  approved: boolean;
};

export type ViewItem = ApiItem & {
  index: number;
  allowance?: string;
  balance?: string;
  risk: "SAFE" | "ATTENTION";

  // ★ これがないと意味がない
  isUnlimited?: boolean;
};

