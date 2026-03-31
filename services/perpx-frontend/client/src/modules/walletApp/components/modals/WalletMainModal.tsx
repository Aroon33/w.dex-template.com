import { ModalBase } from "./ModalBase";
import type { SelectedChain } from "@wallet/states/chains";

type Props = {
  open: boolean;
  chain: SelectedChain;
  address: string;
};

export function WalletMainModal({
  open,
  chain,
  address,
}: Props) {
  return (
    <ModalBase open={open}>
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <img
            src={`/icons/${chain.subChain.toLowerCase()}.svg`}
            className="h-8 w-8"
          />
          <div>
            <div className="text-sm text-gray-500">Wallet Connected</div>
            <div className="font-semibold">
              {chain.subChain} ({chain.chain})
            </div>
          </div>
        </div>

        <div className="rounded-lg bg-gray-100 p-3 text-sm break-all">
          {address}
        </div>
      </div>
    </ModalBase>
  );
}
