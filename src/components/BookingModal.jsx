import { useEffect, useId, useRef } from 'react';
import { Check, X } from 'lucide-react';

const SESSION_CARDS = [
  {
    type: 'consult',
    eyebrow: 'INTRO CALL',
    price: 'Free',
    duration: '15-minute phone consult',
    cta: 'Request Free Call',
  },
  {
    type: 'session',
    eyebrow: 'COUPLES THERAPY',
    price: '$180',
    duration: '50-minute session',
    cta: 'Book Session',
  },
];

export function BookingModal({ isOpen, selectedOption, onSelectOption, onClose }) {
  const dialogRef = useRef(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  // Light-dismiss fallback for browsers without native dialog closedby support
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;

    const isOutside = (event) => {
      const rect = dialog.getBoundingClientRect();
      return (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
      );
    };

    let pressedOutside = false;
    const onPointerDown = (event) => {
      pressedOutside = isOutside(event);
    };
    const onPointerUp = (event) => {
      if (pressedOutside && isOutside(event)) {
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener('pointerdown', onPointerDown);
    dialog.addEventListener('pointerup', onPointerUp);
    return () => {
      dialog.removeEventListener('pointerdown', onPointerDown);
      dialog.removeEventListener('pointerup', onPointerUp);
    };
  }, []);

  const handleClose = () => {
    if (dialogRef.current) {
      dialogRef.current.returnValue = '';
    }
    onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      closedby="any"
      onClose={handleClose}
      className="m-auto w-[min(36rem,calc(100vw-2.5rem))] rounded-3xl border border-linen/20 bg-[#1C2622]/70 backdrop-blur-md p-0 text-linen shadow-2xl"
    >
      <div className="relative p-6 sm:p-8">
        <button
          type="button"
          aria-label="Close modal"
          onClick={() => dialogRef.current?.close()}
          className="absolute right-5 top-5 inline-flex h-9 w-9 items-center justify-center rounded-full border border-linen/20 text-linen/80 hover:bg-linen/10 hover:text-linen active:scale-[0.98] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sand"
        >
          <X className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
        </button>

        <h1
          id={titleId}
          className="text-center font-sans text-xl font-medium text-linen mb-6 pr-6 sm:pr-0"
        >
          Choose Your Session
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {SESSION_CARDS.map((card) => {
            const isSelected = selectedOption === card.type;
            return (
              <div
                key={card.type}
                className={`rounded-2xl bg-taupe-card/70 backdrop-blur-sm border p-6 flex flex-col items-center text-center transition-colors ${
                  isSelected ? 'border-sand' : 'border-taupe-border/60'
                }`}
              >
                <p className="text-[11px] uppercase tracking-[0.14em] text-sand font-medium mb-2">
                  {card.eyebrow}
                </p>

                <p className="text-3xl font-semibold text-linen tracking-tight">
                  {card.price}
                </p>

                <p className="text-sm text-linen/80 mt-1">{card.duration}</p>

                <button
                  type="button"
                  onClick={() => onSelectOption(card.type)}
                  className="bg-sand hover:bg-sand-hover text-spruce font-semibold rounded-full h-[46px] w-full mt-6 shadow-cta-sand active:scale-[0.98] transition-all duration-200 inline-flex items-center justify-center gap-1.5 text-[15px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-linen focus-visible:ring-offset-2 focus-visible:ring-offset-taupe-card"
                >
                  {isSelected && <Check className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />}
                  <span>{card.cta}</span>
                </button>
              </div>
            );
          })}
        </div>

        {selectedOption && (
          <p
            role="status"
            aria-live="polite"
            className="mt-5 rounded-xl border border-linen/15 bg-linen/10 px-4 py-2.5 text-center text-[13px] text-linen/90"
          >
            Selected:{' '}
            <strong className="font-semibold text-sand">
              {selectedOption === 'consult'
                ? 'Free 15-minute phone consult'
                : '$180 50-minute Couples Therapy session'}
            </strong>{' '}
            — ready to route to the booking form in Phase 2.
          </p>
        )}

        <div className="mt-6 flex justify-center">
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            className="px-6 py-2.5 rounded-full border border-linen/25 text-linen/90 text-sm font-medium hover:bg-linen/10 active:scale-[0.98] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sand"
          >
            Close
          </button>
        </div>
      </div>
    </dialog>
  );
}

export default BookingModal;
