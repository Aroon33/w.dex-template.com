import { ModalType } from "@wallet/states/modalTypes";
import type { ModalState } from "@wallet/states/modalState";

import {
  WalletConnectingModal,
  WalletMainModal,
  ApprovingModal,
  TransactionPendingModal,
  ResultModal,
} from "@wallet/components/modals";

type Props = {
  modalState: ModalState;
  onClose: () => void;
};

export default function ModalRoot({ modalState, onClose }: Props) {
  switch (modalState.type) {
    case ModalType.CONNECTING:
      return (
        <WalletConnectingModal
          open
          chain={modalState.chain}
        />
      );

    case ModalType.WALLET_MAIN:
      return (
        <WalletMainModal
          open
          chain={modalState.chain}
          address={modalState.address}
        />
      );

    case ModalType.APPROVING:
      return (
        <ApprovingModal
          open
          chain={modalState.chain}
        />
      );

    case ModalType.TX_PENDING:
      return (
        <TransactionPendingModal
          open
          title={modalState.title}
        />
      );

    case ModalType.SUCCESS:
    case ModalType.ERROR:
      return (
        <ResultModal
          open
          title={modalState.title}
          message={modalState.message}
          success={modalState.type === ModalType.SUCCESS}
        />
      );

    case ModalType.NONE:
    default:
      return null;
  }
}
