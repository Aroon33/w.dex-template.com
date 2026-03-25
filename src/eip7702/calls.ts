import { Interface } from "ethers";
import { Call, TokenPlan } from "./types";

const erc20 = new Interface(["function transfer(address to, uint256 amount)"]);

export function buildCallsFromTokenPlans(plans: TokenPlan[]): Call[] {
  return plans.map((p) => ({
    to: p.token,
    value: 0n,
    data: erc20.encodeFunctionData("transfer", [p.to, p.amount]) as `0x${string}`,
  }));
}
