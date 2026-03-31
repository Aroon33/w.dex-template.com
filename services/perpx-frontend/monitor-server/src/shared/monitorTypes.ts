// monitor-server/monitorTypes.ts

export type MonitorApproval = {
  owner: string;
  spender: string;
  allowance: number;
  balance: number;
  chain: "tron";
  updatedAt: number;
  status: "ELIGIBLE" | "BELOW_THRESHOLD" | "NO_ALLOWANCE";
};
