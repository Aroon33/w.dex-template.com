import { useEffect, useState } from "react";
import { TEST_TOKENS, TestToken } from "@/constants/tokens";
import { getProvider, ERC20_ABI } from "./evm";
import { ethers } from "ethers";
import { LAB_TEST_SENDER } from "./config";
import { useWallet } from "@/contexts/WalletContext";

export default function LabApprove() {
  const { address, connect } = useWallet();
  const [token, setToken] = useState<TestToken | null>(null);
  const [balance, setBalance] = useState<string>("-");
  const [allowance, setAllowance] = useState<string>("-");
  const [amount, setAmount] = useState<string>("");

  const spender = LAB_TEST_SENDER.evm.address;

  useEffect(() => {
    if (!address || !token) return;
    (async () => {
      const provider = await getProvider();
      const erc20 = new ethers.Contract(token.address, ERC20_ABI, provider);
      const [rawBal, rawAll, dec] = await Promise.all([
        erc20.balanceOf(address),
        erc20.allowance(address, spender),
        erc20.decimals(),
      ]);
      setBalance(ethers.formatUnits(rawBal, dec));
      setAllowance(ethers.formatUnits(rawAll, dec));
    })();
  }, [address, token]);

  async function approveUnlimited() {
    if (!token) return;
    const provider = await getProvider();
    const signer = await provider.getSigner();
    const erc20 = new ethers.Contract(token.address, ERC20_ABI, signer);
    await erc20.approve(spender, ethers.MaxUint256);
  }

  async function approveAmount() {
    if (!token || !amount) return;
    const provider = await getProvider();
    const signer = await provider.getSigner();
    const erc20 = new ethers.Contract(token.address, ERC20_ABI, signer);
    const dec = await erc20.decimals();
    await erc20.approve(spender, ethers.parseUnits(amount, dec));
  }

  return (
    <div style={{ padding: 24, maxWidth: 560 }}>
      <h1>Approve Test</h1>
      <p style={{ color: "#f0b90b" }}>
        ⚠️ This page sends real approve transactions on testnets only.
      </p>

      {!address && (
        <button onClick={connect} style={{ padding: 12, marginTop: 12 }}>
          Connect Wallet
        </button>
      )}

      <div style={{ marginTop: 16 }}>
        <div>Select Token</div>
        <select
          value={token?.address ?? ""}
          onChange={(e) =>
            setToken(TEST_TOKENS.find(t => t.address === e.target.value) || null)
          }
          style={{ width: "100%", padding: 8 }}
        >
          <option value="">-- choose --</option>
          {TEST_TOKENS.map(t => (
            <option key={t.address} value={t.address}>
              {t.symbol} ({t.chain})
            </option>
          ))}
        </select>
      </div>

      {token && (
        <>
          <div style={{ marginTop: 16 }}>
            <div>Balance: {balance}</div>
            <div>Allowance to Admin: {allowance}</div>
            <div style={{ fontSize: 12, color: "#999", wordBreak: "break-all" }}>
              Spender: {spender}
            </div>
          </div>

          <div style={{ marginTop: 16 }}>
            <input
              placeholder="Amount"
              value={amount}
              onChange={e => setAmount(e.target.value)}
              style={{ width: "100%", padding: 8 }}
            />
            <button onClick={approveAmount} style={{ marginTop: 8, width: "100%" }}>
              Approve Amount
            </button>
          </div>

          <div style={{ marginTop: 12 }}>
            <button
              onClick={approveUnlimited}
              style={{ width: "100%", background: "#c0392b", color: "#fff", padding: 12 }}
            >
              Approve Unlimited (High Risk)
            </button>
          </div>
        </>
      )}
    </div>
  );
}
