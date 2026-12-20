import { useEffect, useId, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { usePractice } from '../context/PracticeContext';

const NAV_LINKS = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'faqs', label: 'FAQs', href: '#faqs' },
];

export function Navbar({ onOpenBooking }) {
  const { settings } = usePractice();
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
          className="flex items-center gap-3 font-sans text-[16px] lg:text-[18px] font-medium tracking-[-0.01em] text-spruce hover:text-pine transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pine focus-visible:ring-offset-2 focus-visible:ring-offset-mist rounded"
        >
          <span className="flex h-12 w-12 lg:h-14 lg:w-14 shrink-0 items-center justify-center rounded-full border border-[#1F3D32]/20 bg-[#EFEAE2] shadow-sm overflow-hidden">
            <svg
              viewBox="8 2 48 54"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="h-10 w-10 lg:h-12 lg:w-12"
              aria-hidden="true"
            >
              {/* Organic soil mound */}
              <path
                d="M11 49.5C15 47.5 18 45.5 21 43.2C24 41 27.5 39 32 39C36.5 39 40 41 43 43.2C46 45.5 49 47.5 53 49.5C51 52.5 44 54 32 54C20 54 13 52.5 11 49.5Z"
                fill="#8C7258"
              />

              {/* Main curving stem */}
              <path
                d="M31.5 40.5C32 34 31.8 25 28.5 17C27.2 13.8 25.5 11.5 24 10"
                stroke="#1F3D32"
                strokeWidth="2.1"
                strokeLinecap="round"
              />

              {/* Lower-left branch */}
              <path
                d="M31.2 33.5C27.5 31.5 25 28.5 23.5 24.5"
                stroke="#1F3D32"
                strokeWidth="1.6"
                strokeLinecap="round"
              />

              {/* Lower-right branch */}
              <path
                d="M31.6 34.5C35.2 32.5 38 30 39.5 26"
                stroke="#1F3D32"
                strokeWidth="1.6"
                strokeLinecap="round"
              />

              {/* Upper-right branch */}
              <path
                d="M29.8 23.5C31.5 20.5 32.2 17.5 32.5 14"
                stroke="#1F3D32"
                strokeWidth="1.3"
                strokeLinecap="round"
              />

              {/* Leaf: bottom-left large */}
              <path
                d="M24.2 29.8C19.2 28.2 15.5 29 13.5 31.5C16.8 33.8 21.5 33.2 24.2 29.8Z"
                fill="#1F3D32"
              />
              {/* Leaf: mid-left angled up */}
              <path
                d="M26.5 29.5C24.5 24.5 24.5 21 26.2 18.8C29 21.5 29.2 26 26.5 29.5Z"
                fill="#1F3D32"
              />
              {/* Leaf: far-left upper */}
              <path
                d="M23.5 24.5C20.5 21.8 18.8 19.2 18.5 16.8C21.5 18 23.8 20.8 23.5 24.5Z"
                fill="#1F3D32"
              />
              {/* Leaf: top-left tip */}
              <path
                d="M24 10C22.2 8 21.8 6 22.8 4.5C25.2 5.8 25.8 8.2 24 10Z"
                fill="#1F3D32"
              />
              {/* Leaf: top-left side */}
              <path
                d="M24.2 12.2C20.8 11.2 18.8 11.8 17.8 13.2C20.2 14.5 22.8 14.2 24.2 12.2Z"
                fill="#1F3D32"
              />
              {/* Leaf: top-right small */}
              <path
                d="M32.5 14C31.5 11.5 31.5 9.2 32.8 7.8C34.8 9.2 35 12 32.5 14Z"
                fill="#1F3D32"
              />
              {/* Leaf: upper-right */}
              <path
                d="M30.4 20.5C33.8 18.2 36.8 17.8 39 18.5C37.2 21.5 33.8 22.5 30.4 20.5Z"
                fill="#1F3D32"
              />
              {/* Leaf: lower-right upright */}
              <path
                d="M39.5 26C38.8 22.5 39.2 19.8 41 18.5C43 20.5 42.5 24 39.5 26Z"
                fill="#1F3D32"
              />
              {/* Leaf: lower-right flat */}
              <path
                d="M35.5 32C39.8 31 43.2 31.8 45.2 33.8C42 35.8 38 35.2 35.5 32Z"
                fill="#1F3D32"
              />

              {/* Subtle leaf vein highlights */}
              <path d="M15.5 31.2C18.5 30.8 21.2 30.4 23.2 30" stroke="#EFEAE2" strokeWidth="0.7" strokeLinecap="round" />
              <path d="M26.4 20.8C26.7 23.5 26.8 26.2 26.6 28.4" stroke="#EFEAE2" strokeWidth="0.7" strokeLinecap="round" />
              <path d="M31.8 20.3C34.2 19.7 36.2 19.2 37.8 18.8" stroke="#EFEAE2" strokeWidth="0.7" strokeLinecap="round" />
              <path d="M37 32.5C39.8 32.7 42 33.1 43.8 33.6" stroke="#EFEAE2" strokeWidth="0.7" strokeLinecap="round" />
            </svg>
          </span>
          <span>{settings.therapistName}</span>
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
                    className={`inline-flex items-center gap-1.5 text-[15px] font-medium transition-colors py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pine focus-visible:ring-offset-2 focus-visible:ring-offset-mist rounded ${isActive ? 'text-pine font-semibold' : 'text-olivegray hover:text-pine'
                      }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`h-1.5 w-1.5 rounded-full bg-[#C9B79C] transition-opacity duration-200 ${isActive ? 'opacity-100' : 'opacity-0'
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
                className={`flex items-center gap-2 py-3 text-[15.5px] font-medium border-b border-eucalyptus/70 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pine rounded ${isActive ? 'text-pine font-semibold' : 'text-spruce hover:text-pine'
                  }`}
              >
                <span
                  aria-hidden="true"
                  className={`h-1.5 w-1.5 rounded-full bg-[#C9B79C] transition-opacity duration-200 ${isActive ? 'opacity-100' : 'opacity-0'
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
