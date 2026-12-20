import { useId, useRef, useState } from 'react';
import { ArrowLeft, Check, X } from 'lucide-react';
import { useNativeDialog } from '../hooks/useNativeDialog';
import { usePractice } from '../context/PracticeContext';

const INITIAL_FORM_DATA = {
  names: '',
  email: '',
  phone: '',
  format: 'Online',
  preferredTime: 'Evenings',
  note: '',
};

const FORMAT_OPTIONS = ['In-person', 'Online'];
const TIME_OPTIONS = ['Mornings', 'Afternoons', 'Evenings'];

const INPUT_CLASS =
  'w-full bg-white/80 border border-[#D6CCB9] rounded-xl px-4 py-3 text-[15px] text-[#1C2622] placeholder:text-[#8A8277] focus:outline-none focus:border-[#1F3D32] focus:ring-2 focus:ring-[#1F3D32]/15 transition';

export function IntakeFormModal({
  isOpen,
  sessionType = 'consult',
  onBack,
  onClose,
}) {
  const { settings, addRequest } = usePractice();
  const dialogRef = useRef(null);
  const titleId = useId();
  const namesId = useId();
  const emailId = useId();
  const phoneId = useId();
  const noteId = useId();

  const [formData, setFormData] = useState(INITIAL_FORM_DATA);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const resetAndClose = () => {
    setFormData(INITIAL_FORM_DATA);
    setIsSubmitted(false);
    setIsSubmitting(false);
    onClose?.();
  };

  const handleNativeClose = useNativeDialog(dialogRef, isOpen, resetAndClose);

  const isOffer = typeof sessionType === 'object' && sessionType?.type === 'offer';
  const isConsult = !isOffer && sessionType === 'consult';

  const sessionBadgeLabel = isConsult
    ? `Free ${settings.consultDuration || '15-min'} phone consult`
    : isOffer
      ? `${sessionType.title}${sessionType.price ? ` • ${sessionType.price}` : ''}`
      : `${settings.sessionDuration || '50-min'} session • ${settings.sessionPrice || '$180'}`;

  const submitLabel = isConsult
    ? 'Request Consult'
    : isOffer
      ? 'Request Offer'
      : 'Request First Session';

  const handleFieldChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleBackClick = () => {
    setIsSubmitted(false);
    onBack?.();
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (isSubmitting) return;

    setIsSubmitting(true);

    // TODO: Connect to Express/MongoDB endpoint
    // POST /api/appointments
    // Payload: { ...formData, sessionType, price: sessionType === 'session' ? 180 : 0 }
    addRequest({
      ...formData,
      sessionType: isOffer ? 'offer' : isConsult ? 'consult' : 'session',
      offerTitle: isOffer ? sessionType.title : undefined,
      offerPrice: isOffer ? sessionType.price : undefined,
    });

    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      closedby="any"
      onClose={handleNativeClose}
      className="m-auto w-[min(32rem,calc(100vw-2rem))] max-h-[90vh] overflow-y-auto bg-[#F7F3EE] border border-[#C9B79C]/40 rounded-3xl shadow-2xl p-0 text-[#1C2622] backdrop:bg-[#14201B]/75 backdrop:backdrop-blur-md"
    >
      <div className="p-6 sm:p-8">
        {isSubmitted ? (
          /* Calm Confirmation State */
          <div className="py-4 text-center" role="status" aria-live="polite">
            <div className="w-14 h-14 rounded-full bg-[#1F3D32]/10 text-[#1F3D32] flex items-center justify-center mx-auto mb-4">
              <Check className="w-7 h-7" strokeWidth={2.25} aria-hidden="true" />
            </div>

            <h1 id={titleId} className="text-2xl font-semibold text-[#1C2622]">
              Thank you, {formData.names.trim()}.
            </h1>

            <p className="text-[15px] text-[#4B463F] leading-relaxed mt-2 max-w-sm mx-auto">
              I&rsquo;ve received your note and will reach out within one business day to
              confirm a time.
            </p>

            <button
              type="button"
              autoFocus
              onClick={resetAndClose}
              className="mt-6 px-8 py-2.5 rounded-full bg-[#1F3D32] hover:bg-[#162C24] text-[#F7F3EE] text-sm font-medium transition active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F3D32] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F3EE]"
            >
              Back to Site
            </button>
          </div>
        ) : (
          /* Minimal 5-Field Intake Form */
          <>
            {/* Top Row: Back & Close */}
            <div className="flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={handleBackClick}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#4B463F] hover:text-[#1C2622] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F3D32] rounded px-1 py-0.5"
              >
                <ArrowLeft className="w-4 h-4" strokeWidth={1.8} aria-hidden="true" />
                <span>Back</span>
              </button>

              <button
                type="button"
                aria-label="Close intake form"
                onClick={resetAndClose}
                className="w-8 h-8 rounded-full inline-flex items-center justify-center text-[#4B463F] hover:bg-[#1C2622]/10 hover:text-[#1C2622] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F3D32]"
              >
                <X className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
              </button>
            </div>

            <h2 id={titleId} className="text-2xl font-semibold text-[#1C2622] mt-3">
              A quick step before we talk
            </h2>

            <div className="mt-2.5">
              <span className="inline-flex items-center rounded-full bg-[#1F3D32]/10 text-[#1F3D32] border border-[#1F3D32]/15 px-3 py-1 text-xs font-medium">
                {sessionBadgeLabel}
              </span>
            </div>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              {/* 1. Your Names */}
              <div>
                <label
                  htmlFor={namesId}
                  className="block text-[13.5px] font-medium text-[#1C2622] mb-1.5"
                >
                  Your Names <span aria-hidden="true">*</span>
                </label>
                <input
                  id={namesId}
                  name="names"
                  type="text"
                  required
                  autoFocus
                  autoComplete="name"
                  placeholder="e.g., Maya & Sam"
                  value={formData.names}
                  onChange={(e) => handleFieldChange('names', e.target.value)}
                  className={INPUT_CLASS}
                />
              </div>

              {/* 2. Email Address */}
              <div>
                <label
                  htmlFor={emailId}
                  className="block text-[13.5px] font-medium text-[#1C2622] mb-1.5"
                >
                  Email Address <span aria-hidden="true">*</span>
                </label>
                <input
                  id={emailId}
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  autoCorrect="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={(e) => handleFieldChange('email', e.target.value)}
                  className={INPUT_CLASS}
                />
              </div>

              {/* 3. Phone Number */}
              <div>
                <label
                  htmlFor={phoneId}
                  className="block text-[13.5px] font-medium text-[#1C2622] mb-1.5"
                >
                  Phone Number{' '}
                  {isConsult ? (
                    <span aria-hidden="true">*</span>
                  ) : (
                    <span className="font-normal text-[#4B463F]">(optional)</span>
                  )}
                </label>
                <input
                  id={phoneId}
                  name="phone"
                  type="tel"
                  required={isConsult}
                  autoComplete="tel"
                  placeholder="(512) 555-0192"
                  value={formData.phone}
                  onChange={(e) => handleFieldChange('phone', e.target.value)}
                  className={INPUT_CLASS}
                />
              </div>

              {/* 4. Preference Toggles */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                <fieldset>
                  <legend className="text-[13.5px] font-medium text-[#1C2622] mb-2">
                    Format
                  </legend>
                  <div className="flex flex-wrap gap-2">
                    {FORMAT_OPTIONS.map((option) => {
                      const active = formData.format === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          aria-pressed={active}
                          onClick={() => handleFieldChange('format', option)}
                          className={`rounded-full px-3.5 py-1.5 text-[13px] font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F3D32] ${
                            active
                              ? 'bg-[#1F3D32] text-[#F7F3EE] border border-[#1F3D32]'
                              : 'bg-white/70 text-[#4B463F] border border-[#D6CCB9] hover:border-[#1F3D32]/40'
                          }`}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                <fieldset>
                  <legend className="text-[13.5px] font-medium text-[#1C2622] mb-2">
                    Best time
                  </legend>
                  <div className="flex flex-wrap gap-2">
                    {TIME_OPTIONS.map((option) => {
                      const active = formData.preferredTime === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          aria-pressed={active}
                          onClick={() => handleFieldChange('preferredTime', option)}
                          className={`rounded-full px-3.5 py-1.5 text-[13px] font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F3D32] ${
                            active
                              ? 'bg-[#1F3D32] text-[#F7F3EE] border border-[#1F3D32]'
                              : 'bg-white/70 text-[#4B463F] border border-[#D6CCB9] hover:border-[#1F3D32]/40'
                          }`}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>
              </div>

              {/* 5. Brief Note (Optional) */}
              <div>
                <label
                  htmlFor={noteId}
                  className="block text-[13.5px] font-medium text-[#1C2622] mb-1.5"
                >
                  Anything you&rsquo;d like me to know first?{' '}
                  <span className="font-normal text-[#4B463F]">(optional)</span>
                </label>
                <textarea
                  id={noteId}
                  name="note"
                  rows={2}
                  placeholder="A sentence or two is plenty—we'll cover the rest together."
                  value={formData.note}
                  onChange={(e) => handleFieldChange('note', e.target.value)}
                  className={INPUT_CLASS}
                />
              </div>

              {/* Primary Submit CTA + Reassurance */}
              <div className="pt-1">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full h-[50px] rounded-full bg-[#1F3D32] hover:bg-[#162C24] text-[#F7F3EE] text-[15.5px] font-medium transition active:scale-[0.99] mt-2 disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F3D32] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F3EE]"
                >
                  {isSubmitting ? 'Sending...' : submitLabel}
                </button>
                <p className="text-[12.5px] text-[#4B463F] text-center mt-3">
                  No payment today &bull; Replies within 1 business day
                </p>
              </div>
            </form>
          </>
        )}
      </div>
    </dialog>
  );
}

export default IntakeFormModal;
