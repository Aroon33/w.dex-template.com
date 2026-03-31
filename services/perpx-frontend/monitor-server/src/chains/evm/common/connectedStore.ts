import fs from "fs";
import path from "path";
import { STORE_PATHS } from "../../../config";

export type EvmConnectedWallet = {
  address: string; // 0x...
  chain: "ethereum" | "polygon" | "arbitrum" | "bnb";
};

export function saveEvmConnected(
  address: string,
  chain: EvmConnectedWallet["chain"]
) {
  const file = getFile(mapChain(chain));

  fs.mkdirSync(path.dirname(file), { recursive: true });

  const list = loadEvmConnected(chain);

  if (!list.find(w => w.address === address && w.chain === chain)) {
    fs.appendFileSync(
      file,
      JSON.stringify({ address, chain }) + "\n"
    );
  }
}

export function loadEvmConnected(
  chain: EvmConnectedWallet["chain"]
): EvmConnectedWallet[] {
  const file = getFile(mapChain(chain));

  if (!fs.existsSync(file)) return [];

  return fs
    .readFileSync(file, "utf-8")
    .split("\n")
    .filter(Boolean)
    .map(line => JSON.parse(line));
}

function getFile(chain: "POL" | "BNB" | "ARB" | "ETH") {
  return STORE_PATHS.evm.connected(chain);
}


function mapChain(
  chain: EvmConnectedWallet["chain"]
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
