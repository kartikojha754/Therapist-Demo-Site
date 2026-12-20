import { usePractice } from '../context/PracticeContext';

export function Footer({ onOpenBooking }) {
  const { settings } = usePractice();

  return (
    <footer className="relative bg-[#1A2B24] text-[#F4F1EC] border-t border-[#8C7258]/30">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
          {/* Left Column: Therapist & Practice Info */}
          <div>
            <p className="font-sans text-[17px] font-semibold text-[#F4F1EC]">
              {settings.therapistName}
            </p>
            <p className="mt-1.5 text-[14px] text-[#C9B79C]">
              {settings.location}
            </p>
            {settings.officeAddress && (
              <p className="mt-2 text-[14px] leading-[1.6] text-[#C8D1CC]">
                {settings.officeAddress}
              </p>
            )}
          </div>

          {/* Middle Column: Quick Links */}
          <nav aria-label="Footer navigation">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#C9B79C] mb-3">
              Explore
            </p>
            <ul className="space-y-2 text-[14px]">
              <li>
                <a
                  href="#home"
                  className="text-[#C8D1CC] hover:text-[#C9B79C] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9B79C] rounded"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  className="text-[#C8D1CC] hover:text-[#C9B79C] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9B79C] rounded"
                >
                  About
                </a>
              </li>
              <li>
                <a
                  href="#faqs"
                  className="text-[#C8D1CC] hover:text-[#C9B79C] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9B79C] rounded"
                >
                  FAQs
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenBooking?.('session')}
                  className="text-[#C9B79C] hover:text-[#D6C6AE] underline underline-offset-4 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9B79C] rounded"
                >
                  Book a Session
                </button>
              </li>
            </ul>
          </nav>

          {/* Right Column: Practice Hours & Contact */}
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#C9B79C] mb-3">
              Practice Details
            </p>
            <p className="text-[14px] text-[#C8D1CC]">
              {settings.practiceHours}
            </p>
            <p className="mt-1.5 text-[14px] text-[#C8D1CC]">
              {settings.email}
            </p>
            {settings.phone && (
              <p className="mt-1 text-[14px] text-[#C8D1CC]">
                {settings.phone}
              </p>
            )}
            <p className="mt-3 text-[13px] text-[#C9B79C]/90">
              Confidential &bull; Private Pay &bull; {settings.sessionPrice || '$180'}/session
            </p>
          </div>
        </div>

        {/* Bottom Hairline: Copyright & Crisis Reminder */}
        <div className="border-t border-[#C9B79C]/15 pt-6 mt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-[12.5px] text-[#C8D1CC]/80">
          <p>
            &copy; {new Date().getFullYear()} {settings.therapistName}. All rights reserved.
          </p>
          <p className="text-[#C9B79C]/90">
            If you are in immediate crisis, please call or text 988.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
