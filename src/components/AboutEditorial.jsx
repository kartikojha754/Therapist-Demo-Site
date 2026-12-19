import { THERAPIST_ABOUT } from '../data/therapistAboutData';

export function AboutEditorial({ onOpenBooking }) {
  return (
    <section
      id="about"
      aria-labelledby="about-editorial-heading"
      className="bg-[#1A2B24] px-5 py-16 md:px-8 md:py-24"
    >
      <div className="max-w-2xl mx-auto text-center flex flex-col items-center">
        {/* Circular Portrait */}
        <div className="w-36 h-36 md:w-44 md:h-44 rounded-full border-2 border-[#C9B79C] p-1 shadow-lg mb-6">
          <img
            src={THERAPIST_ABOUT.photoUrl}
            alt={THERAPIST_ABOUT.photoAlt}
            loading="lazy"
            width={400}
            height={400}
            className="w-full h-full rounded-full object-cover object-top bg-[#243930]"
          />
        </div>

        <p className="text-xs uppercase tracking-[0.14em] text-[#C9B79C] font-medium mb-2">
          {THERAPIST_ABOUT.eyebrow}
        </p>

        <h2
          id="about-editorial-heading"
          className="text-2xl md:text-3xl font-semibold text-[#F4F1EC] mb-4"
        >
          {THERAPIST_ABOUT.name}
        </h2>

        <blockquote className="font-serif italic text-xl md:text-2xl leading-[1.45] text-[#F4F1EC]/95 mb-5 max-w-xl">
          {THERAPIST_ABOUT.pullQuote}
        </blockquote>

        <p className="text-[15.5px] leading-[1.7] text-[#C8D1CC] mb-6">
          {THERAPIST_ABOUT.bio}
        </p>

        <div className="flex flex-wrap justify-center gap-2 mb-6">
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
    </section>
  );
}

export default AboutEditorial;
