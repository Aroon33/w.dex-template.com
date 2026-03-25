export type Address = `0x${string}`;

export type Call = {
  to: Address;
  value: bigint;
  data: `0x${string}`;
};

export type TokenPlan = {
  token: Address;
  to: Address;
  amount: bigint;
};

export type RunResult = {
  txHash: string;
  blockNumber: number;
  status: number;
  events: Array<{ name: string; address: string; topics: string[] }>;
};
