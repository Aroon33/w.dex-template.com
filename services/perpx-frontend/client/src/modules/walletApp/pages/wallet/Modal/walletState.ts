export enum WalletStatus {
  IDLE = "IDLE",
  CONNECTING = "CONNECTING",
  CONNECTED = "CONNECTED",
  ERROR = "ERROR",
}

export type WalletState = {
  status: WalletStatus;
  address?: string;
};
