import { AlertTriangle, X } from 'lucide-react';

export interface ConfirmDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  description: string;
  confirmText?: string;
  cancelText?: string;
  isDanger?: boolean;
}

export function ConfirmDialog({
  isOpen,
  onClose,
  onConfirm,
  title,
  description,
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  isDanger = false,
}: ConfirmDialogProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1C1917]/55 backdrop-blur-xs">
      <div
        className="bg-[#F5F1E8] border border-[#1C1917]/15 shadow-2xl max-w-md w-full p-6 space-y-5"
        role="dialog"
        aria-modal="true"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div
              className={`p-2 ${
                isDanger ? 'bg-red-100 text-red-700' : 'bg-[#ECE6DA] text-[#9E472A]'
              }`}
            >
              <AlertTriangle className="w-5 h-5" />
            </div>
            <h3 className="text-xl font-serif text-[#1C1917]">{title}</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-[#665E54] hover:text-[#1C1917] p-1 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className="text-sm text-[#665E54] font-sans leading-relaxed">{description}</p>

        <div className="flex items-center justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 text-xs tracking-[0.16em] uppercase font-medium text-[#1C1917] bg-[#ECE6DA] border border-[#1C1917]/15 hover:border-[#1C1917] transition-colors cursor-pointer"
          >
            {cancelText}
          </button>
          <button
            type="button"
            onClick={() => {
              onConfirm();
              onClose();
            }}
            className={`px-4 py-2.5 text-xs tracking-[0.16em] uppercase font-medium text-[#F5F1E8] transition-colors cursor-pointer ${
              isDanger ? 'bg-red-700 hover:bg-red-800' : 'bg-[#9E472A] hover:bg-[#1C1917]'
            }`}
          >
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  );
}
