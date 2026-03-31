import type { WalletType } from "@wallet/types/wallet";
import { CHAINS } from "@wallet/config/chains";

/* =========================================================
 * Chain Selector
 * ========================================================= */

type Props = {
  value?: WalletType;
  onSelect: (walletType: WalletType) => void;
};

const chainBadge: Record<WalletType, string> = {
  EVM: "E",
  TRON: "T",
  SOLANA: "S",
};

export default function ChainSelector({ value, onSelect }: Props) {
  return (
    <div style={styles.wrapper}>
      {CHAINS.map((chain) => {
        const active = chain.walletType === value;

        return (
          <button
            key={chain.walletType}
            onClick={() => onSelect(chain.walletType)}
            style={{
              ...styles.card,
              ...(active ? styles.cardActive : {}),
            }}
          >
            <div style={styles.badge}>{chainBadge[chain.walletType]}</div>
            <span style={styles.label}>{chain.label}</span>
          </button>
        );
      })}
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  wrapper: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: 16,
    marginTop: 16,
  },
  card: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: 10,
    padding: "18px 12px",
    borderRadius: 14,
    border: "1px solid #e0e0e0",
    background: "#ffffff",
    color: "#0f172a",
    cursor: "pointer",
    transition: "all 0.15s ease",
  },
  cardActive: {
    border: "2px solid #4caf50",
    background: "#f6fff8",
  },
  badge: {
    width: 36,
    height: 36,
    borderRadius: 999,
    background: "#0b1320",
    color: "#fff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 14,
    fontWeight: 700,
  },
  label: {
    fontSize: 14,
    fontWeight: 600,
    color: "#0f172a",
  },
};
