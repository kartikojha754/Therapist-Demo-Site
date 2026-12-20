import { Check, ChevronDown } from 'lucide-react';
import { usePractice } from '../context/PracticeContext';

// Calm nature/water placeholder image — swap this URL with your approved hero backdrop
const HERO_BG_IMAGE_URL =
  'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1800&q=80';

export function HeroSection({ onOpenBooking }) {
  const { settings } = usePractice();

  const trustBadges = [
    `${settings.sessionDuration || '50 min'} sessions`,
    settings.location || 'Austin, TX • Online across Texas',
    `${settings.sessionPrice || '$180'} private pay`,
  ];

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden min-h-[calc(100svh-64px)] lg:min-h-[82vh] lg:max-h-[860px] flex items-center justify-center bg-pine-dark"
    >
      {/* Layer 1: Full-Bleed Background Image */}
      <img
        src={HERO_BG_IMAGE_URL}
        alt=""
        aria-hidden="true"
        fetchPriority="high"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />

      {/* Layer 2: Dark Botanical Gradient Scrim for WCAG AA+ Readability */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#162C24]/70 via-[#162C24]/55 to-[#162C24]/75"
      />

      {/* Soft Bottom Fade into Deep Pine About Section */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#1A2B24] to-transparent pointer-events-none"
      />

      {/* Layer 3: Centered Hero Content */}
      <div className="relative z-10 w-full px-5 pt-12 pb-24 lg:px-8 lg:pt-20 lg:pb-28 max-w-3xl mx-auto text-center flex flex-col items-center justify-center">
        <p className="text-[11px] lg:text-xs uppercase tracking-[0.14em] text-sand font-medium mb-2.5">
          COUPLES THERAPY &bull; {settings.location || 'AUSTIN, TX'}
        </p>

        {/* Live Availability Pill synced with AdminSettings */}
        {settings.availabilityLabel && (
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-linen/20 bg-linen/10 px-3.5 py-1 text-xs font-medium text-linen/95 backdrop-blur-sm">
            <span
              aria-hidden="true"
              className={`h-2 w-2 rounded-full shrink-0 ${
                settings.acceptingClients ? 'bg-emerald-400' : 'bg-[#C9B79C]'
              }`}
            />
            <span>{settings.availabilityLabel}</span>
          </div>
        )}

        <h1
          id="hero-heading"
          className="font-script text-[48px] leading-[1.1] text-linen font-normal mb-5 drop-shadow-sm lg:text-[76px] lg:leading-[1.05] lg:mb-6"
        >
          Break the Cycle. Rebuild the Connection.
        </h1>

        <p className="font-sans text-[15.5px] leading-[1.65] text-linen/90 max-w-[340px] mb-8 lg:text-[18px] lg:max-w-xl lg:mb-10">
          It&rsquo;s exhausting to keep having the same conversation without feeling any
          closer. Together, we&rsquo;ll take the pressure off and find a calmer way for you
          two to talk through what matters.
        </p>

        <div className="group relative inline-flex flex-col items-center w-full max-w-[320px] sm:w-auto sm:max-w-none mb-6">
          <button
            type="button"
            onClick={() => onOpenBooking('session')}
            className="animate-hero-cta hover:[animation-play-state:paused] motion-reduce:animate-none relative z-10 w-full sm:w-auto sm:px-10 h-[54px] rounded-full text-[16px] font-semibold shadow-cta-sand active:scale-[0.98] inline-flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-linen focus-visible:ring-offset-2 focus-visible:ring-offset-pine-dark"
          >
            Schedule Your First Session
          </button>

          <span
            aria-hidden="true"
            className="animate-levitate-shadow group-hover:[animation-play-state:paused] motion-reduce:animate-none pointer-events-none absolute -bottom-3 left-1/2 h-2.5 w-[78%] rounded-full bg-black/50 blur-md"
          />
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2.5 max-w-[360px] sm:max-w-xl">
          {trustBadges.map((label) => (
            <div
              key={label}
              className="inline-flex items-center gap-1.5 rounded-full bg-linen/[0.12] border border-linen/20 backdrop-blur-sm px-3 py-1.5 text-[12.5px] font-medium text-linen/95"
            >
              <Check
                className="w-3.5 h-3.5 text-sand shrink-0"
                strokeWidth={2.5}
                aria-hidden="true"
              />
              <span>{label}</span>
            </div>
          ))}
        </div>

        {settings.consultEnabled && (
          <button
            type="button"
            onClick={() => onOpenBooking('consult')}
            className="text-[13.5px] text-sand underline underline-offset-4 mt-5 py-1 hover:text-linen active:scale-[0.98] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-linen focus-visible:ring-offset-2 focus-visible:ring-offset-pine-dark rounded"
          >
            Not sure where to start? Book a free {settings.consultDuration || '15 min'} intro call &rarr;
          </button>
        )}
      </div>

      {/* Quiet Scroll-Down Cue */}
      <a
        href="#about"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 inline-flex flex-col items-center gap-1.5 text-xs tracking-widest uppercase text-[#F4F1EC]/70 hover:text-[#F4F1EC] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sand rounded px-2 py-1"
      >
        <span>Scroll to meet me</span>
        <ChevronDown
          className="h-4 w-4 animate-bounce [animation-duration:2.6s] motion-reduce:animate-none"
          strokeWidth={1.75}
          aria-hidden="true"
        />
      </a>
    </section>
  );
}

export default HeroSection;
