import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring, useReducedMotion } from 'framer-motion';
import { Menu, X, ArrowUpRight, MapPin } from 'lucide-react';
import { HOTEL_INFO } from '../data/hotelData';
import { openWhatsAppGeneralEnquiry } from '../utils/whatsapp';

const NAV_LINKS = [
  { label: 'Explore', href: '#story' },
  { label: 'Accommodation', href: '#accommodation' },
  { label: 'Experiences', href: '#experiences' },
  { label: 'Dining', href: '#dining' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar({ isOverlayOpen = false }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) {
      document.body.style.overflow = '';
      return undefined;
    }
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [mobileOpen]);

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  if (isOverlayOpen) return null;

  return (
    <>
      <header
        aria-hidden={mobileOpen}
        className={`fixed top-0 inset-x-0 z-40 transition-colors duration-300 ${
          scrolled
            ? 'bg-deep-charcoal/95 backdrop-blur-md border-b border-sandstone/20 py-3 sm:py-3.5 shadow-[0_8px_32px_rgba(0,0,0,0.28)]'
            : 'bg-gradient-to-b from-charcoal-deep/85 via-charcoal-deep/45 to-transparent py-4 sm:py-5 md:py-6'
        }`}
      >
        <div className="editorial-container flex items-center justify-between gap-2 sm:gap-3">
          {/* Left Wordmark */}
          <a
            href="#hero"
            onClick={(e) => handleLinkClick(e, '#hero')}
            tabIndex={mobileOpen ? -1 : undefined}
            className="group flex items-center gap-2 sm:gap-3 text-warm-ivory shrink-0"
            aria-label="Hotel Nomadic Haveli — Back to top"
          >
            <svg
              width="20"
              height="24"
              viewBox="0 0 28 32"
              fill="none"
              aria-hidden="true"
              className="text-sandstone transition-transform duration-300 group-hover:scale-105 shrink-0 sm:w-[26px] sm:h-[30px]"
            >
              <path
                d="M3 30V13.5C3 7.8 14 2.5 14 2.5C14 2.5 25 7.8 25 13.5V30"
                stroke="currentColor"
                strokeWidth="1.4"
              />
              <path
                d="M8.5 30V15.5C8.5 11.8 14 8.5 14 8.5C14 8.5 19.5 11.8 19.5 15.5V30"
                stroke="currentColor"
                strokeWidth="1.1"
                strokeOpacity="0.7"
              />
              <line
                x1="1"
                y1="30"
                x2="27"
                y2="30"
                stroke="currentColor"
                strokeWidth="1.4"
              />
            </svg>
            <div className="flex flex-col">
              <span className="font-display text-[13.5px] sm:text-lg md:text-xl tracking-[0.06em] sm:tracking-[0.12em] uppercase text-warm-ivory leading-none font-medium whitespace-nowrap">
                Hotel Nomadic Haveli
              </span>
              <span className="text-[9px] sm:text-[10px] tracking-[0.2em] sm:tracking-[0.24em] uppercase text-sandstone/90 mt-1 leading-none">
                Jaisalmer Fort
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-7 xl:gap-9"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.href)}
                className="group relative text-xs uppercase tracking-[0.18em] text-warm-ivory/88 hover:text-sandstone transition-colors duration-200 py-1 font-medium"
              >
                <span>{item.label}</span>
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-px bg-sandstone origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300"
                />
              </a>
            ))}
          </nav>

          {/* Actions: Compact Mobile Book CTA + Desktop CTA + Mobile Menu Toggle */}
          <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
            <a
              href="#booking"
              onClick={(e) => handleLinkClick(e, '#booking')}
              tabIndex={mobileOpen ? -1 : undefined}
              className="sm:hidden inline-flex items-center gap-1 bg-sandstone hover:bg-desert-gold text-deep-charcoal text-[10px] uppercase tracking-[0.12em] font-bold px-2.5 py-2 transition-colors duration-200 whitespace-nowrap"
            >
              <span>Book</span>
              <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
            </a>

            <a
              href="#booking"
              onClick={(e) => handleLinkClick(e, '#booking')}
              tabIndex={mobileOpen ? -1 : undefined}
              className="group hidden sm:inline-flex items-center gap-2 bg-sandstone hover:bg-desert-gold text-deep-charcoal text-xs uppercase tracking-[0.16em] font-semibold px-5 py-3 transition-colors duration-200"
            >
              <span>Book Your Stay</span>
              <ArrowUpRight
                className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              tabIndex={mobileOpen ? -1 : undefined}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className="lg:hidden inline-flex items-center justify-center w-9 h-9 sm:w-11 sm:h-11 border border-warm-ivory/30 text-warm-ivory hover:border-sandstone hover:text-sandstone transition-colors duration-200 cursor-pointer"
            >
              <Menu className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Fine Golden Sandstone Scroll Progress Hairline */}
        {!prefersReduced && scrolled && (
          <motion.div
            aria-hidden="true"
            style={{ scaleX }}
            className="absolute bottom-0 inset-x-0 h-[2px] bg-gradient-to-r from-antique-bronze via-sandstone to-desert-gold origin-left pointer-events-none"
          />
        )}
      </header>

      {/* Full-Screen Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-50 bg-deep-charcoal text-warm-ivory flex flex-col justify-between overflow-y-auto px-6 py-5 lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
          >
            <div className="flex items-center justify-between border-b border-sandstone/20 pb-4">
              <div className="flex flex-col">
                <span className="font-display text-lg tracking-[0.12em] uppercase text-warm-ivory">
                  Hotel Nomadic Haveli
                </span>
                <span className="text-[10px] tracking-[0.24em] uppercase text-sandstone mt-0.5">
                  Inside Jaisalmer Fort
                </span>
              </div>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex items-center justify-center w-11 h-11 border border-sandstone/35 text-warm-ivory hover:border-sandstone cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile Menu Links" className="my-5 flex flex-col gap-1">
              {NAV_LINKS.map((item, idx) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item.href)}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * idx, duration: 0.28 }}
                  className="flex items-baseline justify-between py-3 border-b border-sandstone/12 group"
                >
                  <span className="font-display text-3xl text-warm-ivory group-hover:text-sandstone transition-colors">
                    {item.label}
                  </span>
                  <span className="text-xs tracking-[0.2em] text-sandstone/75">
                    0{idx + 1}
                  </span>
                </motion.a>
              ))}
            </nav>

            <div className="space-y-4 pt-4 border-t border-sandstone/20">
              <div className="flex items-start gap-2.5 text-xs text-muted-beige/85 leading-relaxed">
                <MapPin className="w-4 h-4 text-sandstone shrink-0 mt-0.5" aria-hidden="true" />
                <span>{HOTEL_INFO.address}</span>
              </div>

              <div className="grid grid-cols-1 gap-3">
                <a
                  href="#booking"
                  onClick={(e) => handleLinkClick(e, '#booking')}
                  className="w-full inline-flex items-center justify-center gap-2 border border-sandstone/50 text-warm-ivory text-xs uppercase tracking-[0.18em] font-semibold py-3.5 px-5 hover:border-sandstone transition-colors"
                >
                  Booking Enquiry Form
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    openWhatsAppGeneralEnquiry();
                  }}
                  className="w-full inline-flex items-center justify-center gap-2 bg-sandstone hover:bg-desert-gold text-deep-charcoal text-xs uppercase tracking-[0.16em] font-semibold py-4 px-5 transition-colors cursor-pointer"
                >
                  <span className="whitespace-nowrap">Book on WhatsApp</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
