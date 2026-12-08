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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0A0A0A]/55 backdrop-blur-xs">
      <div
        className="bg-[#FFFFFF] border border-[#0A0A0A]/15 shadow-2xl max-w-md w-full p-6 space-y-5"
        role="dialog"
        aria-modal="true"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div
              className={`p-2 ${
                isDanger ? 'bg-red-100 text-red-700' : 'bg-[#F4F4F5] text-[#0A0A0A]'
              }`}
            >
              <AlertTriangle className="w-5 h-5" />
            </div>
            <h3 className="text-xl font-serif text-[#0A0A0A]">{title}</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-[#525252] hover:text-[#0A0A0A] p-1 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className="text-sm text-[#525252] font-sans leading-relaxed">{description}</p>

        <div className="flex items-center justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 text-xs tracking-[0.16em] uppercase font-medium text-[#0A0A0A] bg-[#F4F4F5] border border-[#0A0A0A]/15 hover:border-[#0A0A0A] transition-colors cursor-pointer"
          >
            {cancelText}
          </button>
          <button
            type="button"
            onClick={() => {
              onConfirm();
              onClose();
            }}
            className={`px-4 py-2.5 text-xs tracking-[0.16em] uppercase font-medium text-[#FFFFFF] transition-colors cursor-pointer ${
              isDanger ? 'bg-red-700 hover:bg-red-800' : 'bg-[#0A0A0A] hover:bg-[#0A0A0A]'
            }`}
          >
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  );
}
