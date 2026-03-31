import { RequiredAction } from "../../../states/requiredAction";

export type WalletFlowState = {
  requiredAction: RequiredAction;
  approved: boolean;
  balanceReady: boolean;
};
