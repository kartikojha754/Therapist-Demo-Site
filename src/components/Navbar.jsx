import { useEffect, useId, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'FAQs', href: '#faqs' },
];

export function Navbar({ onOpenBooking }) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const drawerId = useId();
  const menuButtonRef = useRef(null);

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
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-[15px] font-medium text-olivegray hover:text-pine transition-colors py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pine focus-visible:ring-offset-2 focus-visible:ring-offset-mist rounded"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <button
            type="button"
            onClick={handleScheduleClick}
            className="rounded-full bg-pine text-linen text-[14px] font-medium py-2 px-5 hover:bg-pine-dark active:scale-[0.98] transition-all shadow-cta focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pine focus-visible:ring-offset-2 focus-visible:ring-offset-mist"
          >
            Schedule
          </button>
        </nav>

        {/* Mobile / Tablet Actions: Compact Schedule Pill + 40x40 Hamburger */}
        <div className="flex lg:hidden items-center gap-2.5">
          <button
            type="button"
            onClick={handleScheduleClick}
            className="rounded-full bg-pine text-linen text-[13.5px] font-medium py-2 px-4 hover:bg-pine-dark active:scale-[0.98] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pine focus-visible:ring-offset-2 focus-visible:ring-offset-mist"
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
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setDrawerOpen(false)}
              className="py-3 text-[15.5px] font-medium text-spruce hover:text-pine border-b border-eucalyptus/70 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pine rounded"
            >
              {link.label}
            </a>
          ))}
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
