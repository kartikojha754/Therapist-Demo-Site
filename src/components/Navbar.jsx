import { useEffect, useId, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'faqs', label: 'FAQs', href: '#faqs' },
];

export function Navbar({ onOpenBooking }) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const drawerId = useId();
  const menuButtonRef = useRef(null);

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;

    const sections = NAV_LINKS.map((link) => document.getElementById(link.id)).filter(Boolean);
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!drawerOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setDrawerOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setDrawerOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, [drawerOpen]);

  const handleScheduleClick = () => {
    setDrawerOpen(false);
    onOpenBooking('session');
  };

  return (
    <header className="sticky top-0 z-40 bg-mist/90 backdrop-blur-md border-b border-eucalyptus">
      <div className="px-5 lg:max-w-6xl lg:mx-auto lg:px-8 h-16 lg:h-20 flex items-center justify-between gap-4">
        <a
          href="#home"
          className="font-sans text-[16px] lg:text-[18px] font-medium tracking-[-0.01em] text-spruce hover:text-pine transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pine focus-visible:ring-offset-2 focus-visible:ring-offset-mist rounded"
        >
          [Therapist Name], LMFT
        </a>

        {/* Desktop Inline Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-8"
        >
          <ul className="flex items-center gap-7">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    aria-current={isActive ? 'location' : undefined}
                    className={`inline-flex items-center gap-1.5 text-[15px] font-medium transition-colors py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pine focus-visible:ring-offset-2 focus-visible:ring-offset-mist rounded ${
                      isActive ? 'text-pine font-semibold' : 'text-olivegray hover:text-pine'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`h-1.5 w-1.5 rounded-full bg-[#C9B79C] transition-opacity duration-200 ${
                        isActive ? 'opacity-100' : 'opacity-0'
                      }`}
                    />
                    <span>{link.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>

          <button
            type="button"
            onClick={handleScheduleClick}
            className="animate-nav-cta hover:[animation-play-state:paused] motion-reduce:animate-none rounded-full text-[#F7F3EE] text-[14px] font-medium py-2 px-5 active:scale-[0.98] shadow-cta focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pine focus-visible:ring-offset-2 focus-visible:ring-offset-mist"
          >
            Schedule
          </button>
        </nav>

        {/* Mobile / Tablet Actions: Compact Schedule Pill + 40x40 Hamburger */}
        <div className="flex lg:hidden items-center gap-2.5">
          <button
            type="button"
            onClick={handleScheduleClick}
            className="animate-nav-cta hover:[animation-play-state:paused] motion-reduce:animate-none rounded-full text-[#F7F3EE] text-[13.5px] font-medium py-2 px-4 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pine focus-visible:ring-offset-2 focus-visible:ring-offset-mist"
          >
            Schedule
          </button>

          <button
            ref={menuButtonRef}
            type="button"
            aria-expanded={drawerOpen}
            aria-controls={drawerId}
            aria-label={drawerOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setDrawerOpen((prev) => !prev)}
            className="inline-flex items-center justify-center h-10 w-10 rounded-full border border-eucalyptus text-spruce hover:bg-eucalyptus/50 active:scale-[0.98] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pine focus-visible:ring-offset-2 focus-visible:ring-offset-mist"
          >
            {drawerOpen ? (
              <X className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <div
        id={drawerId}
        hidden={!drawerOpen}
        className="lg:hidden border-t border-eucalyptus bg-mist"
      >
        <nav aria-label="Mobile navigation" className="px-5 py-4 flex flex-col gap-1">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? 'location' : undefined}
                onClick={() => setDrawerOpen(false)}
                className={`flex items-center gap-2 py-3 text-[15.5px] font-medium border-b border-eucalyptus/70 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pine rounded ${
                  isActive ? 'text-pine font-semibold' : 'text-spruce hover:text-pine'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`h-1.5 w-1.5 rounded-full bg-[#C9B79C] transition-opacity duration-200 ${
                    isActive ? 'opacity-100' : 'opacity-0'
                  }`}
                />
                <span>{link.label}</span>
              </a>
            );
          })}
          <button
            type="button"
            onClick={handleScheduleClick}
            className="mt-3 w-full h-12 rounded-full bg-pine text-linen text-[15px] font-medium shadow-cta hover:bg-pine-dark active:scale-[0.98] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pine focus-visible:ring-offset-2 focus-visible:ring-offset-mist"
          >
            Schedule
          </button>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
