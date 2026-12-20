import { useId, useRef } from 'react';
import { X } from 'lucide-react';
import { useNativeDialog } from '../../hooks/useNativeDialog';

export function GlassModal({ isOpen, onClose, eyebrow, title, children }) {
  const dialogRef = useRef(null);
  const titleId = useId();
  const handleNativeClose = useNativeDialog(dialogRef, isOpen, onClose);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      closedby="any"
      onClose={handleNativeClose}
      className="m-auto w-[min(36rem,calc(100vw-2rem))] max-h-[88vh] overflow-y-auto rounded-3xl border border-white/90 bg-white/[0.82] p-0 text-[#1E2623] backdrop-blur-2xl shadow-[0_24px_60px_rgba(31,61,50,0.16)] backdrop:bg-[#1F3D32]/20 backdrop:backdrop-blur-md"
    >
      <div className="relative p-6 sm:p-8">
        <button
          type="button"
          aria-label="Close modal"
          onClick={() => onClose?.()}
          className="absolute right-5 top-5 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#1F3D32]/10 bg-white/75 text-[#1F3D32] transition-colors hover:bg-white active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F3D32]"
        >
          <X className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
        </button>

        {(eyebrow || title) && (
          <div className="pr-10 mb-5">
            {eyebrow && (
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8C7258] mb-1">
                {eyebrow}
              </p>
            )}
            {title && (
              <h1
                id={titleId}
                className="text-xl sm:text-2xl font-semibold tracking-tight text-[#1F3D32]"
              >
                {title}
              </h1>
            )}
          </div>
        )}

        {children}
      </div>
    </dialog>
  );
}

export default GlassModal;
