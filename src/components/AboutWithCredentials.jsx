import { THERAPIST_ABOUT } from '../data/therapistAboutData';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import { usePractice } from '../context/PracticeContext';

export function AboutWithCredentials({ onOpenBooking }) {
  const { settings } = usePractice();
  const [cardRef, isVisible] = useRevealOnScroll();

  const portraitSrc = settings.profileImage || THERAPIST_ABOUT.photoUrl;
  const displayName = settings.therapistName || THERAPIST_ABOUT.name;
  const displayBio = settings.bio || THERAPIST_ABOUT.bio;
  const displayLocation = settings.location || 'Austin, TX • Online across Texas';

  const journeySteps = [
    {
      num: '01',
      label: settings.consultEnabled
        ? `Free ${settings.consultDuration || '15 min'} call`
        : 'Initial inquiry',
    },
    {
      num: '02',
      label: `First ${settings.sessionDuration || '50 min'} session`,
    },
    { num: '03', label: 'Steady weekly progress' },
  ];

  return (
    <section
      id="about"
      aria-labelledby="about-credentials-heading"
      className="bg-gradient-to-b from-[#1A2B24] via-[#7A7566] to-[#D8C8B4] px-5 py-16 md:px-8 md:py-24"
    >
      <div
        ref={cardRef}
        className={`max-w-5xl mx-auto bg-[#F7F3EE]/80 backdrop-blur-md border border-[#8C7258]/20 rounded-3xl p-6 sm:p-8 lg:p-10 shadow-xl shadow-[#1A2B24]/15 transition-all duration-[600ms] ease-out motion-reduce:transition-none motion-reduce:transform-none ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
        }`}
      >
        {/* Top Part: 2-Column Split Card */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center">
          <div className="md:col-span-5">
            <div className="max-w-[300px] mx-auto md:max-w-none">
              <img
                src={portraitSrc}
                alt={`Portrait of ${displayName}`}
                loading="lazy"
                width={900}
                height={1125}
                className="w-full aspect-[4/5] rounded-2xl object-cover object-top border border-[#C9B79C]/40 shadow-lg bg-[#D8C8B4]"
              />
            </div>
          </div>

          <div className="md:col-span-7">
            <div className="flex flex-wrap items-center gap-3 mb-3">
              <p className="text-xs uppercase tracking-[0.14em] text-[#8C7258] font-semibold">
                {THERAPIST_ABOUT.eyebrow}
              </p>

              <span className="inline-flex items-center gap-2 text-xs text-[#4B463F] bg-[#C9B79C]/25 border border-[#8C7258]/20 rounded-full px-3 py-1">
                <span
                  aria-hidden="true"
                  className={`h-2 w-2 rounded-full shrink-0 ${
                    settings.acceptingClients ? 'bg-emerald-600' : 'bg-[#B87D4B]'
                  }`}
                />
                <span>{settings.availabilityLabel || 'Accepting 2 new couples'}</span>
              </span>
            </div>

            <h2
              id="about-credentials-heading"
              className="text-3xl md:text-4xl font-semibold text-[#1C2622] mb-2"
            >
              {displayName}
            </h2>

            <p className="text-sm font-medium text-[#8C7258] mb-3">
              {displayLocation}
            </p>

            <p className="text-lg text-[#8C7258] font-medium mb-4">
              {THERAPIST_ABOUT.hook}
            </p>

            <p className="text-[15.5px] leading-[1.7] text-[#4B463F] mb-6">
              {displayBio}
            </p>

            <div className="flex flex-wrap gap-2 mb-6">
              {THERAPIST_ABOUT.credentials.map((item) => (
                <span
                  key={item}
                  className="rounded-full bg-white/60 border border-[#C9B79C]/40 px-3 py-1.5 text-[12.5px] font-medium text-[#1C2622]"
                >
                  {item}
                </span>
              ))}
            </div>

            {settings.consultEnabled && (
              <button
                type="button"
                onClick={() => onOpenBooking?.('consult')}
                className="text-[14.5px] font-medium text-[#8C7258] underline underline-offset-4 hover:text-[#1F3D32] active:scale-[0.98] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F3D32] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F3EE] rounded"
              >
                Book a free {settings.consultDuration || '15 min'} intro call &rarr;
              </button>
            )}
          </div>
        </div>

        {/* Bottom Part: Layered Translucent Credentials Row */}
        <div className="mt-10 pt-8 sm:mt-12 sm:pt-10 border-t border-[#8C7258]/20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
            {THERAPIST_ABOUT.miniBoxes.map((box) => (
              <div
                key={box.label}
                className="bg-white/60 border border-[#C9B79C]/40 rounded-2xl p-5 text-left"
              >
                <p className="text-[11px] uppercase tracking-[0.14em] text-[#8C7258] font-semibold mb-1.5">
                  {box.label}
                </p>
                <p className="text-[15px] text-[#1C2622] font-medium leading-[1.5]">
                  {box.value}
                </p>
              </div>
            ))}
          </div>

          {/* Quiet 3-Step Strip */}
          <ol className="border-t border-[#8C7258]/20 pt-6 mt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4">
            {journeySteps.map((step) => (
              <li
                key={step.num}
                className="flex items-center gap-2 text-[13.5px] text-[#4B463F]"
              >
                <span className="font-semibold tracking-[0.06em] text-[#8C7258]">
                  {step.num}
                </span>
                <span aria-hidden="true" className="text-[#8C7258]/60">
                  &mdash;
                </span>
                <span className="font-medium text-[#1C2622]">{step.label}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export default AboutWithCredentials;
