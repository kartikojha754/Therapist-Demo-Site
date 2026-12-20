import { useId, useRef } from 'react';
import { X } from 'lucide-react';
import { useNativeDialog } from '../hooks/useNativeDialog';
import { usePractice } from '../context/PracticeContext';

export function BookingModal({ isOpen, onSelectOption, onClose }) {
  const { settings } = usePractice();
  const dialogRef = useRef(null);
  const titleId = useId();
  const handleNativeClose = useNativeDialog(dialogRef, isOpen, onClose);

  const coreCards = [
    ...(settings.consultEnabled
      ? [
          {
            id: 'core-consult',
            eyebrow: 'INTRO CALL',
            price: 'Free',
            duration: `${settings.consultDuration || '15 min'} phone consult`,
            description: settings.consultDescription || '',
            cta: 'Request Free Call',
            selection: 'consult',
          },
        ]
      : []),
    {
      id: 'core-session',
      eyebrow: 'COUPLES THERAPY',
      price: settings.sessionPrice || '$180',
      duration: `${settings.sessionDuration || '50 min'} session`,
      description: settings.sessionDescription || '',
      cta: 'Book Session',
      selection: 'session',
    },
  ];

  const activeOffers = (settings.additionalOffers || [])
    .filter((offer) => offer.active && offer.title?.trim())
    .map((offer) => ({
      id: offer.id,
      eyebrow: 'SPECIAL OFFER',
      price: offer.priceOrDiscount?.trim() || 'Custom',
      duration: offer.title.trim(),
      description: offer.description?.trim() || '',
      cta: 'Select Offer',
      selection: {
        type: 'offer',
        title: offer.title.trim(),
        price: offer.priceOrDiscount?.trim() || '',
      },
    }));

  const allCards = [...coreCards, ...activeOffers];

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      closedby="any"
      onClose={handleNativeClose}
      className="m-auto w-[min(38rem,calc(100vw-2.5rem))] max-h-[85vh] overflow-y-auto rounded-3xl border border-linen/20 bg-[#1C2622]/75 backdrop-blur-md p-0 text-linen shadow-2xl"
    >
      <div className="relative p-6 sm:p-8">
        <button
          type="button"
          aria-label="Close modal"
          onClick={() => onClose?.()}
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
          {allCards.map((card) => (
            <div
              key={card.id}
              className="rounded-2xl bg-taupe-card/70 backdrop-blur-sm border border-taupe-border/60 p-6 flex flex-col items-center justify-between text-center transition-colors hover:border-sand/80"
            >
              <div>
                <p className="text-[11px] uppercase tracking-[0.14em] text-sand font-medium mb-2">
                  {card.eyebrow}
                </p>

                <p className="text-3xl font-semibold text-linen tracking-tight">
                  {card.price}
                </p>

                <p className="text-sm font-medium text-linen/90 mt-1">
                  {card.duration}
                </p>

                {card.description && (
                  <p className="text-xs leading-relaxed text-linen/75 mt-2">
                    {card.description}
                  </p>
                )}
              </div>

              <button
                type="button"
                onClick={() => onSelectOption(card.selection)}
                className="bg-sand hover:bg-sand-hover text-spruce font-semibold rounded-full h-[46px] w-full mt-6 shadow-cta-sand active:scale-[0.98] transition-all duration-200 inline-flex items-center justify-center text-[15px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-linen focus-visible:ring-offset-2 focus-visible:ring-offset-taupe-card"
              >
                {card.cta}
              </button>
            </div>
          ))}
        </div>

        <div className="mt-6 flex justify-center">
          <button
            type="button"
            onClick={() => onClose?.()}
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
