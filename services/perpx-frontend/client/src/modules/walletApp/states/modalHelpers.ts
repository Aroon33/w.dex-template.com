import { ModalType } from "./modalTypes";
import { ModalState } from "./modalState";
import { SelectedChain } from "./chains";

export const openConnectingModal = (
  chain: SelectedChain
): ModalState => ({
  type: ModalType.CONNECTING,
  chain,
});

export const openWalletMainModal = (
  chain: SelectedChain,
  address: string
): ModalState => ({
  type: ModalType.WALLET_MAIN,
  chain,
  address,
});

export const openApprovingModal = (
  chain: SelectedChain
): ModalState => ({
  type: ModalType.APPROVING,
  chain,
});

export const openTxPendingModal = (
  title: string
): ModalState => ({
  type: ModalType.TX_PENDING,
  title,
});

export const openSuccessModal = (
  title: string,
  message: string
): ModalState => ({
  type: ModalType.SUCCESS,
  title,
  message,
});

export const openErrorModal = (
  title: string,
  message: string
): ModalState => ({
  type: ModalType.ERROR,
  title,
  message,
});

export const closeModal = (): ModalState => ({
  type: ModalType.NONE,
})