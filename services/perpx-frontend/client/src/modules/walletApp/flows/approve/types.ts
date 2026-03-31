import { Chain } from "../../api/types";

export type ApproveContext = {
  chain: Chain;
  owner: string;
  spender: string;
};
