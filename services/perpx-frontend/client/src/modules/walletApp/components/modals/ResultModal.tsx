import { ModalBase } from "./ModalBase";

type Props = {
  open: boolean;
  title: string;
  message: string;
  success?: boolean;
};

export function ResultModal({
  open,
  title,
  message,
  success = true,
}: Props) {
  return (
    <ModalBase open={open}>
      <div className="space-y-4 text-center">
        <h2 className="text-lg font-semibold">{title}</h2>

        <p className="text-sm text-gray-600">{message}</p>

        <button
          className={`w-full py-2 rounded text-white ${
            success ? "bg-green-500" : "bg-red-500"
          }`}
        >
          OK
        </button>
      </div>
    </ModalBase>
  );
}
