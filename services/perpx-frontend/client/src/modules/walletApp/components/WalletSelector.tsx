import type { WalletProvider, WalletType } from "@wallet/types/wallet";
import { CHAINS } from "@wallet/config/chains";

type Props = {
  walletType?: WalletType;
  value?: WalletProvider;
  onSelect: (provider: WalletProvider) => void;
};

const providerBadge = (label: string) => label.slice(0, 1).toUpperCase();

export default function WalletSelector({ walletType, value, onSelect }: Props) {
  if (!walletType) return null;

  const chain = CHAINS.find((c) => c.walletType === walletType);
  if (!chain) return null;

  return (
    <div style={styles.wrapper}>
      {chain.providers.map((p) => {
        const active = p.id === value;

        return (
          <button
            key={p.id}
            onClick={() => onSelect(p.id)}
            style={{
              ...styles.card,
              ...(active ? styles.cardActive : {}),
            }}
          >
            <div style={styles.badge}>{providerBadge(p.label)}</div>
            <span style={styles.label}>{p.label}</span>
          </button>
        );
      })}
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  wrapper: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))",
    gap: 12,
    marginTop: 20,
  },
  card: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    padding: "14px 12px",
    borderRadius: 12,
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
    width: 22,
    height: 22,
    borderRadius: 999,
    background: "#0b1320",
    color: "#fff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 11,
    fontWeight: 700,
    flexShrink: 0,
  },
  label: {
    fontSize: 14,
    fontWeight: 600,
    color: "#0f172a",
  },
};
