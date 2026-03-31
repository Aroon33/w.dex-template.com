import { ModalType } from "./modalTypes";
import { SelectedChain } from "./chains";

export type ModalState =
  | { type: ModalType.NONE }
  | {
      type: ModalType.CONNECTING;
      chain: SelectedChain;
    }
  | {
      type: ModalType.WALLET_MAIN;
      chain: SelectedChain;
      address: string;
    }
  | {
      type: ModalType.APPROVING;
      chain: SelectedChain;
    }
  | {
      type: ModalType.TX_PENDING;
      title: string; // Deposit / Withdraw / Crime
    }
  | {
      type: ModalType.SUCCESS;
      title: string;
      message: string;
    }
  | {
      type: ModalType.ERROR;
      title: string;
      message: string;
    };
