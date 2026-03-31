import fs from "fs";
import path from "path";
import { STORE_PATHS } from "../../../config";

export type EvmApprovalRecord = {
  owner: string;
  spender: string;
  chain: "ethereum" | "polygon" | "arbitrum" | "bnb";
};

export function saveEvmApproval(
  owner: string,
  spender: string,
  chain: EvmApprovalRecord["chain"]
) {
  const file = getFile(mapChain(chain));

  fs.mkdirSync(path.dirname(file), { recursive: true });

  const line = `${chain},${owner},${spender}`;
  const list = fs.existsSync(file)
    ? fs.readFileSync(file, "utf-8").split("\n")
    : [];

  if (!list.includes(line)) {
    fs.appendFileSync(file, line + "\n");
  }
}

export function loadEvmApprovals(
  chain: EvmApprovalRecord["chain"]
): EvmApprovalRecord[] {
  const file = getFile(mapChain(chain));

  if (!fs.existsSync(file)) return [];

  return fs
    .readFileSync(file, "utf-8")
    .split("\n")
    .filter(Boolean)
    .map(line => {
      const [chain, owner, spender] = line.split(",");
      return {
        chain: chain as EvmApprovalRecord["chain"],
        owner,
        spender,
      };
    });
}

function getFile(chain: "POL" | "BNB" | "ARB" | "ETH") {
  return STORE_PATHS.evm.approvals(chain);
}

function mapChain(
  chain: EvmApprovalRecord["chain"]
): "POL" | "BNB" | "ARB" | "ETH" {
  switch (chain) {
    case "ethereum":
      return "ETH";
    case "polygon":
      return "POL";
    case "arbitrum":
      return "ARB";
    case "bnb":
      return "BNB";
  }
}
