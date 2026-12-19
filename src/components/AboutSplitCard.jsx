import { THERAPIST_ABOUT } from '../data/therapistAboutData';

export function AboutSplitCard({ onOpenBooking }) {
  return (
    <section
      id="about"
      aria-labelledby="about-split-heading"
      className="bg-[#1A2B24] px-5 py-16 md:px-8 md:py-24"
    >
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center">
        {/* Left Column: Portrait */}
        <div className="md:col-span-5">
          <div className="max-w-[300px] mx-auto md:max-w-none">
            <img
              src={THERAPIST_ABOUT.photoUrl}
              alt={THERAPIST_ABOUT.photoAlt}
              loading="lazy"
              width={900}
              height={1125}
              className="w-full aspect-[4/5] rounded-2xl object-cover object-top border border-[#334C41] shadow-xl bg-[#243930]"
            />
          </div>
        </div>

        {/* Right Column: Bio & Credentials */}
        <div className="md:col-span-7">
          <p className="text-xs uppercase tracking-[0.14em] text-[#C9B79C] font-medium mb-3">
            {THERAPIST_ABOUT.eyebrow}
          </p>

          <h2
            id="about-split-heading"
            className="text-3xl md:text-4xl font-semibold text-[#F4F1EC] mb-2"
          >
            {THERAPIST_ABOUT.name}
          </h2>

          <p className="text-lg text-[#C9B79C]/90 font-medium mb-4">
            {THERAPIST_ABOUT.hook}
          </p>

          <p className="text-[15.5px] leading-[1.7] text-[#C8D1CC] mb-6">
            {THERAPIST_ABOUT.bio}
          </p>

          <div className="flex flex-wrap gap-2 mb-6">
            {THERAPIST_ABOUT.credentials.map((item) => (
              <span
                key={item}
                className="rounded-full bg-[#243930] border border-[#334C41] px-3 py-1.5 text-[12.5px] text-[#F4F1EC]/90"
              >
                {item}
              </span>
            ))}
          </div>

          <button
            type="button"
            onClick={() => onOpenBooking?.('consult')}
            className="text-[14.5px] text-[#C9B79C] underline underline-offset-4 hover:text-[#D6C6AE] active:scale-[0.98] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9B79C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#1A2B24] rounded"
          >
            {THERAPIST_ABOUT.actionLabel}
          </button>
        </div>
      </div>
    </section>
  );
}

export default AboutSplitCard;
