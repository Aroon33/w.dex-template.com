import { useState } from "react";
import { createWalletClient, custom, parseSignature, type Address } from "viem";
import { mainnet } from "viem/chains";

import { run7702 } from "./run7702"

declare global {
  interface Window {
    ethereum?: any;
  }
}

type Row = {
  chain: string;
  timestamp: string;
  wallet: string;
  delegation: string;
  ethBalance: string;
  tokenBalance: string;
  tokenCount: number;
  totalBalance: string;
  tokens: Array<{ symbol: string; address: string; balance: string }>;
  risk: "LOW" | "HIGH";
};

const shortAddr = (a: string) => {
  if (!a || a.length < 12) return a;
  return `${a.slice(0, 6)}...${a.slice(-4)}`;
};

async function run7702(wallet: string, delegation: string): Promise<string> {

  const ethereum = window.ethereum;
  if (!ethereum) throw new Error("MetaMask required");

  const walletClient = createWalletClient({
    chain: mainnet,
    transport: custom(ethereum),
  });

  const [account] = await walletClient.requestAddresses();

  const nonceHex = await ethereum.request({
    method: "eth_getTransactionCount",
    params: [account, "latest"]
  });

  const nonce = parseInt(nonceHex, 16);

  const typedData = {
    domain: {
      name: "EIP7702Authorization",
      version: "1",
      chainId: mainnet.id
    },
    primaryType: "Authorization",
    types: {
      Authorization: [
        { name: "chainId", type: "uint256" },
        { name: "contractAddress", type: "address" },
        { name: "nonce", type: "uint256" }
      ]
    },
    message: {
      chainId: mainnet.id,
      contractAddress: delegation,
      nonce
    }
  };

  const signatureHex = await ethereum.request({
    method: "eth_signTypedData_v4",
    params: [account, JSON.stringify(typedData)]
  });

  const { r, s, yParity } = parseSignature(signatureHex);

  const authorization = {
    chainId: mainnet.id,
    contractAddress: delegation as Address,
    nonce,
    r,
    s,
    yParity
  };

  const txHash = await walletClient.sendTransaction({
    type: "eip7702",
    account,
    authorizationList: [authorization],
    to: account,
    data: "0x"
  });

  return txHash;
}

export default function Eip7702Monitor({ rows }: { rows: Row[] }) {
  const [selected, setSelected] = useState<Row | null>(null);
  const [runState, setRunState] = useState<{ loading: boolean; tx?: string; err?: string }>({ loading: false });

  return (
    <>
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-white/90">
          <thead>
            <tr className="text-left border-b border-white/10">
              <th className="py-2">Chain</th>
              <th>Timestamp</th>
              <th>Wallet</th>
              <th>Delegation</th>
              <th>Total Balance</th>
              <th>Token Count</th>
              <th>Risk</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i} className="border-b border-white/5">
                <td className="py-2">{String(r.chain || "ETH").toUpperCase()}</td>
                <td>{r.timestamp}</td>
                <td title={r.wallet}>{shortAddr(r.wallet)}</td>
                <td title={r.delegation}>{shortAddr(r.delegation)}</td>
                <td>{r.totalBalance}</td>
                <td>{r.tokenCount}</td>
                <td>
                  <span className={r.risk === "HIGH" ? "text-red-400" : "text-green-400"}>
                    {r.risk}
                  </span>
                </td>
                <td>
                  <button
                    className="px-2 py-1 rounded bg-white/10 hover:bg-white/20"
                    onClick={() => setSelected(r)}
                  >
                    Inspect
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {selected ? (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
          <div className="w-[520px] max-w-[92vw] rounded-xl border border-white/20 bg-[#111] p-4 text-white">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-lg font-semibold">7702 Inspect</h3>
              <button className="text-white/70 hover:text-white" onClick={() => setSelected(null)}>
                ✕
              </button>
            </div>
            <div className="space-y-2 text-sm">
              <div><span className="text-white/60">Chain:</span> {selected.chain}</div>
              <div><span className="text-white/60">Time:</span> {selected.timestamp}</div>
              <div><span className="text-white/60">Wallet:</span> {selected.wallet}</div>
              <div><span className="text-white/60">Delegation:</span> {selected.delegation}</div>
              <div><span className="text-white/60">ETH:</span> {selected.ethBalance}</div>
              <div><span className="text-white/60">Token Count:</span> {selected.tokenCount}</div>
              <div><span className="text-white/60">Risk:</span> {selected.risk}</div>

              <div className="pt-2">
                <div className="text-white/60 mb-1">保有トークン一覧:</div>
                {selected.tokens?.length ? (
                  <ul className="space-y-1 text-xs">
                    {selected.tokens.map((t, i) => (
                      <li key={i} className="border border-white/10 rounded px-2 py-1">
                        <span className="font-semibold">{t.symbol}</span> {t.balance}
                        <span className="text-white/50"> ({shortAddr(t.address)})</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="text-white/50 text-xs">保有トークンなし</div>
                )}
              </div>
            </div>

            <div className="mt-4 flex items-center gap-2">
              <button
                className="px-3 py-1.5 rounded bg-blue-600 hover:bg-blue-500 text-white text-sm"
                disabled={runState.loading}
                onClick={async () => {
                  setRunState({ loading: true });
                  try {
                    const tx = await run7702(selected.wallet, selected.delegation);
                    setRunState({ loading: false, tx });
                  } catch (e: any) {
                    setRunState({ loading: false, err: String(e?.message || "run failed") });
                  }
                }}
              >
                {runState.loading ? "Running..." : "Run 7702"}
              </button>
              {runState.tx ? <span className="text-green-400 text-xs">TX: {runState.tx}</span> : null}
              {runState.err ? <span className="text-red-400 text-xs">{runState.err}</span> : null}
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
