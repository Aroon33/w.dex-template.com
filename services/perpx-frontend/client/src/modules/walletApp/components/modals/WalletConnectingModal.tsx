import { ModalBase } from "./ModalBase";
import type { SelectedChain } from "@wallet/states/chains";

export function WalletConnectingModal({
  open,
  chain,
}: {
  open: boolean;
  chain: SelectedChain;
}) {
  return (
    <ModalBase open={open}>
      <div className="space-y-5 text-center">
        <img
          src={`/icons/${chain.subChain.toLowerCase()}.svg`}
          className="h-12 w-12 mx-auto"
        />

        <h2 className="text-lg font-semibold">
          Connecting Wallet
        </h2>

        <div className="text-sm text-gray-500">
          Network: {chain.subChain} ({chain.chain})
        </div>

        <div className="text-sm text-gray-600 space-y-1">
          <p>ウォレットに接続しています</p>
          <p>この操作ではトランザクションは発生しません</p>
          <p>署名のみを要求します</p>
        </div>

        <div className="h-10 flex items-center justify-center">
          <div className="animate-spin h-6 w-6 border-2 border-gray-300 border-t-gray-800 rounded-full" />
        </div>
      </div>
    </ModalBase>
  );
}
