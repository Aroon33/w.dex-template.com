import { ModalBase } from "./ModalBase";

type Props = {
  open: boolean;
  title: string;
};

export function TransactionPendingModal({
  open,
  title,
}: Props) {
  return (
    <ModalBase open={open}>
      <div className="space-y-4 text-center">
        <h2 className="text-lg font-semibold">{title}</h2>

        <p className="text-sm text-gray-600">
          トランザクションを送信しています
        </p>

        <p className="text-xs text-gray-500">
          完了まで数分かかる場合があります
        </p>

        <div className="animate-spin h-8 w-8 border-2 border-gray-300 border-t-gray-800 rounded-full mx-auto" />
      </div>
    </ModalBase>
  );
}
