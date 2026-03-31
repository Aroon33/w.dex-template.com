import { ChainType } from "./types";

type Props = {
  value?: ChainType;
  onSelect: (chain: ChainType) => void;
};

export default function ChainStep({ value, onSelect }: Props) {
  return (
    <div className="space-y-3">
      <h2 className="text-lg font-semibold">Select Chain</h2>

      <button
        onClick={() => onSelect("EVM")}
        className={`w-full p-3 rounded-lg border ${
          value === "EVM" ? "border-primary" : "border-white/10"
        }`}
      >
        EVM (Ethereum / BNB / Arbitrum)
      </button>

      <button
        onClick={() => onSelect("TRON")}
        className={`w-full p-3 rounded-lg border ${
          value === "TRON" ? "border-primary" : "border-white/10"
        }`}
      >
        TRON
      </button>
    </div>
  );
}
