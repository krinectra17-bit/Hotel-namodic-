import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { BedDouble, Calendar } from 'lucide-react';
import { openWhatsAppGeneralEnquiry } from '../utils/whatsapp';

function WhatsAppGlyph({ className = 'shrink-0' }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M12 2.25C6.615 2.25 2.25 6.615 2.25 12c0 1.855.52 3.588 1.422 5.063L2.5 21.5l4.575-1.153A9.708 9.708 0 0 0 12 21.75c5.385 0 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25Z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path
        d="M9.15 8.65c-.22-.49-.45-.5-.66-.51h-.56c-.2 0-.52.07-.79.37-.27.3-1.03 1.01-1.03 2.46 0 1.45 1.06 2.85 1.21 3.05.15.2 2.04 3.27 5.04 4.45 2.49.98 3 .79 3.54.74.54-.05 1.75-.72 2-1.41.25-.69.25-1.28.17-1.41-.07-.12-.27-.2-.57-.35-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.79-1.47-1.76-1.64-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.65-1.6-.91-2.16Z"
        fill="currentColor"
      />
    </svg>
  );
}

export default function WhatsAppButton({ hidden = false }) {
  const prefersReduced = useReducedMotion();
  const [inBookingZone, setInBookingZone] = useState(false);
  const [pastHero, setPastHero] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setPastHero(window.scrollY > 140);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const bookingEl = document.getElementById('booking');
    if (!bookingEl || typeof IntersectionObserver === 'undefined') return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInBookingZone(entry.isIntersecting);
      },
      { threshold: 0.15 }
    );
    observer.observe(bookingEl);
    return () => observer.disconnect();
  }, []);

  if (hidden) return null;

  const showMobileBar = pastHero && !inBookingZone;

  return (
    <>
      {/* Mobile / Tablet Sticky Concierge Bar (never obstructs corner text/icons) */}
      <motion.nav
        aria-label="Quick stay navigation and WhatsApp booking"
        initial={prefersReduced ? false : { y: 88, opacity: 0 }}
        animate={{
          y: showMobileBar ? 0 : 88,
          opacity: showMobileBar ? 1 : 0,
        }}
        transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
        className={`lg:hidden fixed bottom-0 inset-x-0 z-30 bg-deep-charcoal/95 backdrop-blur-md border-t border-sandstone/30 shadow-[0_-8px_28px_rgba(23,20,17,0.38)] pb-[max(0.625rem,env(safe-area-inset-bottom))] ${
          showMobileBar ? '' : 'pointer-events-none'
        }`}
      >
        <div className="max-w-xl mx-auto px-3 pt-2.5 flex items-center gap-2">
          <a
            href="#accommodation"
            tabIndex={showMobileBar ? 0 : -1}
            className="inline-flex items-center justify-center gap-1.5 border border-sandstone/30 text-warm-ivory/90 hover:border-sandstone px-3 py-2.5 text-[10px] uppercase tracking-[0.14em] font-medium shrink-0 transition-colors"
          >
            <BedDouble className="w-3.5 h-3.5 text-sandstone" aria-hidden="true" />
            Rooms
          </a>

          <a
            href="#booking"
            tabIndex={showMobileBar ? 0 : -1}
            className="inline-flex items-center justify-center gap-1.5 border border-sandstone/45 text-sandstone hover:bg-sandstone/10 px-3 py-2.5 text-[10px] uppercase tracking-[0.14em] font-medium shrink-0 transition-colors"
          >
            <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
            Enquire
          </a>

          <motion.button
            type="button"
            whileTap={prefersReduced ? undefined : { scale: 0.97 }}
            onClick={openWhatsAppGeneralEnquiry}
            aria-label="Enquire with Hotel Nomadic Haveli on WhatsApp"
            tabIndex={showMobileBar ? 0 : -1}
            className="flex-1 inline-flex items-center justify-center gap-2 bg-sandstone hover:bg-desert-gold text-deep-charcoal px-3.5 py-2.5 text-[10px] uppercase tracking-[0.16em] font-semibold cursor-pointer transition-colors whitespace-nowrap"
          >
            <WhatsAppGlyph className="w-4 h-4 text-deep-charcoal shrink-0" />
            WhatsApp Us
          </motion.button>
        </div>
      </motion.nav>

      {/* Desktop Floating WhatsApp Concierge FAB */}
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, y: 16, scale: 0.92 }}
        animate={{
          opacity: inBookingZone ? 0 : 1,
          y: inBookingZone ? 12 : 0,
          scale: inBookingZone ? 0.92 : 1,
        }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className={`hidden lg:block fixed bottom-6 right-6 z-30 ${
          inBookingZone ? 'pointer-events-none' : ''
        }`}
      >
        <button
          type="button"
          onClick={openWhatsAppGeneralEnquiry}
          aria-label="Enquire with Hotel Nomadic Haveli on WhatsApp"
          tabIndex={inBookingZone ? -1 : 0}
          className="group relative flex items-center justify-center w-13 h-13 rounded-full bg-sandstone hover:bg-desert-gold text-deep-charcoal border border-warm-ivory/40 shadow-[0_10px_28px_rgba(23,20,17,0.34)] transition-colors duration-200 cursor-pointer"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none hidden md:block absolute right-full mr-3 px-3.5 py-2 bg-deep-charcoal text-warm-ivory border border-sandstone/40 text-[11px] uppercase tracking-[0.16em] font-semibold whitespace-nowrap opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-200 shadow-lg"
          >
            Chat on WhatsApp
          </span>

          <WhatsAppGlyph className="w-[22px] h-[22px] text-deep-charcoal shrink-0" />
        </button>
      </motion.div>
    </>
  );
}
