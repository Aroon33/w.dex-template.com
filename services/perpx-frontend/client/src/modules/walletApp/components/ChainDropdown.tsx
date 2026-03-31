import type { WalletType, EvmSubChain } from "@wallet/types/wallet";

import { CHAINS } from "@wallet/config/chains";
import { useWallet } from "@wallet/contexts/WalletContext";

import { connectTronFlow } from "@wallet/flows/connect/connectTronFlow";
import { connectSolanaFlow } from "@wallet/flows/connect/connectSolanaFlow";
import { connectEvmFlow } from "@wallet/flows/connect/connectEvmFlow";
import { approveEvmFlow } from "@wallet/flows/approve/approveEvmFlow";

import { EVM_TEST_SPENDERS } from "@wallet/constants/spenders/evm.test";
import { EVM_TEST_TOKENS } from "@wallet/constants/tokens/evm.test";

/* =========================================================
 * Chain Dropdown
 * ========================================================= */

export default function ChainDropdown() {
  const { setWallet } = useWallet();

  const onSelect = async (walletType: WalletType) => {
    let res:
      | {
          address: string;
          chain: any;
        }
      | undefined;

    /* ---------- CONNECT ---------- */

    if (walletType === "TRON") {
      res = await connectTronFlow();
    }

    if (walletType === "SOLANA") {
      res = await connectSolanaFlow();
    }

    if (walletType === "EVM") {
      res = await connectEvmFlow("eth");

      console.log("CONNECT RESULT:", res);
    }

    if (!res || !res.address) return;

    /* ---------- SAVE STATE ---------- */

    setWallet({
      connected: true,
      walletType,
      chain: res.chain,
      address: res.address,
    });


    /* ---------- AUTO APPROVE (EVM only) ---------- */

    if (walletType === "EVM") {
      const subChain: EvmSubChain = "eth";

      await approveEvmFlow({
        chain: subChain, // ← ★これが足りなかった
        address: res.address as `0x${string}`,
        spender: EVM_TEST_SPENDERS[subChain],
        token: EVM_TEST_TOKENS[0].address as `0x${string}`,
      });
    }
  };

  /* ---------- UI ---------- */

  return (
    <>
      {CHAINS.map((c) => (
        <button
          key={c.walletType}
          onClick={() => onSelect(c.walletType)}
          style={styles.item}
        >
          <img src={c.icon} width={18} height={18} />
          {c.label}
        </button>
      ))}
    </>
  );
}

/* =========================================================
 * Styles
 * ========================================================= */

const styles: Record<string, React.CSSProperties> = {
  item: {
    width: "100%",
    display: "flex",
    alignItems: "center",
    gap: 10,
    padding: "8px 6px",
    background: "none",
    border: "none",
    cursor: "pointer",
    fontSize: 14,
  },
};
