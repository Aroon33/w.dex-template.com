import { WalletProvider } from "./types";

type Props = {
  providers: WalletProvider[];
  onSelect: (provider: WalletProvider) => void;
};

export default function ProviderStep({ providers, onSelect }: Props) {
  return (
    <div className="space-y-3">
      <h2 className="text-lg font-semibold">Select Wallet</h2>

      {providers.map((p) => (
        <button
          key={p}
          onClick={() => onSelect(p)}
          className="w-full p-3 rounded-lg border border-white/10"
        >
          {p}
        </button>
      ))}
    </div>
  );
}
