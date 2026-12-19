import { useId, useState } from 'react';
import { ChevronDown, Leaf } from 'lucide-react';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';

const FAQS = [
  {
    question: 'How much does a session cost?',
    answer:
      'Sessions are $180 for a full 50-minute appointment. I keep pricing transparent and straightforward—no surprise billing or hidden fees.',
  },
  {
    question: 'Do you offer a free consultation first?',
    answer:
      'Yes. You can book a free 15-minute phone consult so both of you can ask questions, get a feel for my style, and see if we’re a good fit.',
  },
  {
    question: 'Should both of us attend every session?',
    answer:
      'Usually, yes—our goal is helping you communicate together. Occasionally, we may schedule a brief individual check-in if it supports your progress.',
  },
  {
    question: 'Do you offer in-person or online sessions?',
    answer:
      'Both. You can meet with me in person at my Austin office or join securely online from anywhere in Texas—whatever feels easiest for your week.',
  },
  {
    question: 'What happens during our first session?',
    answer:
      'There’s no pressure to "fix" everything on day one. We’ll simply talk through what brought you in, what you both hope for, and how we can move forward calmly.',
  },
  {
    question: 'How long do couples usually stay in therapy?',
    answer:
      'Every couple moves at their own pace. Some come for a few months to work through a specific rough patch; others prefer ongoing support to stay connected.',
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState(null);
  const [gridRef, isGridVisible] = useRevealOnScroll();
  const baseId = useId();
  const barkFilterId = `${baseId}-bark-grain`;

  const toggleCard = (index) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section
      id="faqs"
      aria-labelledby="faqs-heading"
      className="relative overflow-hidden bg-[#D8C8B4] py-16 md:py-20 lg:py-24"
    >
      {/* Subtle Organic Vertical Bark-Grain Texture (faded at top seam) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          WebkitMaskImage: 'linear-gradient(to bottom, transparent, black 12%)',
          maskImage: 'linear-gradient(to bottom, transparent, black 12%)',
        }}
      >
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              'repeating-linear-gradient(90deg, rgba(28, 38, 34, 0.45) 0px, rgba(28, 38, 34, 0.45) 1px, transparent 1px, transparent 14px), repeating-linear-gradient(90deg, rgba(140, 114, 88, 0.35) 0px, rgba(140, 114, 88, 0.35) 2px, transparent 2px, transparent 29px)',
          }}
        />
        <svg className="h-full w-full" preserveAspectRatio="none">
          <filter id={barkFilterId}>
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.14 0.012"
              numOctaves="3"
              seed="7"
              stitchTiles="stitch"
            />
            <feColorMatrix type="saturate" values="0" />
          </filter>
          <rect width="100%" height="100%" filter={`url(#${barkFilterId})`} />
        </svg>
      </div>

      <div className="relative z-10 px-5 md:px-8 lg:max-w-6xl lg:mx-auto">
        {/* Section Header */}
        <div className="text-center mb-10 md:mb-12 lg:max-w-2xl lg:mx-auto lg:mb-14">
          <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em] text-[#8C7258] mb-3">
            COMMON QUESTIONS
          </p>
          <h2
            id="faqs-heading"
            className="font-sans text-[28px] sm:text-[34px] lg:text-[38px] font-semibold leading-[1.2] tracking-[-0.02em] text-[#1C2622]"
          >
            Things You Might Be Wondering
          </h2>

          {/* Delicate Botanical Divider */}
          <div
            aria-hidden="true"
            className="mt-4 mb-4 flex items-center justify-center gap-3 max-w-[220px] mx-auto"
          >
            <span className="h-px flex-1 border-t border-[#8C7258]/25" />
            <Leaf className="w-3.5 h-3.5 text-[#8C7258] shrink-0" strokeWidth={1.75} />
            <span className="h-px flex-1 border-t border-[#8C7258]/25" />
          </div>

          <p className="font-sans text-[15.5px] sm:text-[16.5px] leading-[1.65] text-[#4B463F]">
            Starting couples therapy can feel like a big step. Here are honest,
            straightforward answers to help you feel comfortable before we talk.
          </p>
        </div>

        {/* Responsive 1 -> 2 -> 3 Column Accordion Card Grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5 lg:gap-6 items-start"
        >
          {FAQS.map((faq, index) => {
            const isOpen = openIndex === index;
            const buttonId = `${baseId}-faq-btn-${index}`;
            const panelId = `${baseId}-faq-panel-${index}`;

            return (
              <div
                key={faq.question}
                style={{ transitionDelay: isGridVisible ? `${index * 60}ms` : '0ms' }}
                className={`rounded-2xl bg-[#F7F3EE] p-5 md:p-6 transition-all duration-[600ms] ease-out motion-reduce:transition-none motion-reduce:transform-none ${
                  isGridVisible
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-4'
                } ${
                  isOpen
                    ? 'border-[1.5px] border-[#8C7258] shadow-sm'
                    : 'border border-[#C9B79C]/50 hover:border-[#8C7258]/70 hover:shadow-md'
                }`}
              >
                <h3 className="m-0">
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleCard(index)}
                    className="w-full text-left flex items-start justify-between gap-4 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F3D32] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F3EE]"
                  >
                    <span className="font-sans text-[16px] lg:text-[16.5px] font-semibold leading-[1.4] text-[#1C2622]">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 mt-0.5 transition-transform duration-200 motion-reduce:transition-none ${
                        isOpen
                          ? 'rotate-180 text-[#1F3D32]'
                          : 'text-[#8C7258]'
                      }`}
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                  </button>
                </h3>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out motion-reduce:transition-none ${
                    isOpen
                      ? 'grid-rows-[1fr] opacity-100'
                      : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="text-[15px] leading-[1.65] text-[#4B463F] pt-3.5 mt-4 border-t border-[#E3D9CB]">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Quiet Centered Pull-Quote */}
        <blockquote className="text-base sm:text-lg italic text-[#4B463F] max-w-xl mx-auto text-center mt-12">
          &ldquo;You don&rsquo;t have to figure out how to say it perfectly&mdash;you just have to show up together.&rdquo;
        </blockquote>
      </div>
    </section>
  );
}

export default FaqSection;
