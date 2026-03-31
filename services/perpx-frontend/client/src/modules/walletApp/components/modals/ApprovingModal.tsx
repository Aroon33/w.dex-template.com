import { ModalBase } from "./ModalBase";
import type { SelectedChain } from "@wallet/states/chains";

type Props = {
  open: boolean;
  chain: SelectedChain;
};

export function ApprovingModal({ open, chain }: Props) {
  return (
    <ModalBase open={open}>
      <div className="space-y-4 text-center">
        <img
          src={`/icons/${chain.subChain.toLowerCase()}.svg`}
          className="h-10 w-10 mx-auto"
        />

        <h2 className="text-lg font-semibold">
          Approving Token
        </h2>

        <p className="text-sm text-gray-600">
          ウォレットで署名を確認してください
        </p>

        <div className="animate-spin h-8 w-8 border-2 border-gray-300 border-t-gray-800 rounded-full mx-auto" />
      </div>
    </ModalBase>
  );
}
