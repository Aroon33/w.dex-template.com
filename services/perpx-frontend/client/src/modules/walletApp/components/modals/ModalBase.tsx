type ModalBase = {
  open: boolean;
  onClose?: () => void;
  children: React.ReactNode;
};

export function ModalBase({ open, onClose, children }: ModalBase) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* overlay */}
      <div
        className="absolute inset-0 bg-black/50"
        onClick={onClose}
      />

      {/* modal */}
      <div className="relative w-[420px] max-w-full rounded-2xl bg-white p-6 shadow-xl z-10">
        {children}
      </div>
    </div>
  );
}
