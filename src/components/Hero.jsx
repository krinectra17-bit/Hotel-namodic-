import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Compass, MapPin } from 'lucide-react';
import { HOTEL_IMAGES, HOTEL_INFO } from '../data/hotelData';

export default function Hero() {
  const containerRef = useRef(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '16%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.78], [1, 0.2]);

  const scrollToSection = (selector) => {
    const el = document.querySelector(selector);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative min-h-[600px] h-[100svh] max-h-[1040px] w-full flex flex-col justify-between overflow-hidden bg-charcoal-deep"
    >
      {/* Full-bleed twilight panorama: native 9:16 portrait on mobile (zero zoom tearing) and clean 16:9 landscape on desktop */}
      <motion.div
        style={prefersReduced ? undefined : { y: bgY }}
        className="absolute inset-0 z-0 will-change-transform"
      >
        <motion.picture
          initial={prefersReduced ? false : { scale: 1.03 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="block w-full h-full will-change-transform"
        >
          <source media="(max-width: 767px)" srcSet={HOTEL_IMAGES.fortNightMobile} />
          <img
            src={HOTEL_IMAGES.fortNightPanorama}
            alt="Illuminated golden bastions of Jaisalmer Fort and glowing Golden City skyline under a deep twilight sky"
            decoding="async"
            fetchPriority="high"
            className="w-full h-full object-cover object-center"
          />
        </motion.picture>
      </motion.div>

      {/* Mobile vertical blend scrim: keeps fort ramparts bright at center-upper frame while melting smoothly behind lower typography */}
      <div
        aria-hidden="true"
        className="md:hidden absolute inset-0 z-10 pointer-events-none"
        style={{
          background:
            'linear-gradient(180deg, rgba(16,14,12,0.5) 0%, rgba(16,14,12,0.06) 22%, rgba(16,14,12,0) 44%, rgba(16,14,12,0.56) 58%, rgba(16,14,12,0.88) 76%, rgba(16,14,12,0.98) 100%)',
        }}
      />

      {/* Desktop & tablet dark luxury readability scrim */}
      <div
        aria-hidden="true"
        className="hidden md:block absolute inset-0 z-10 pointer-events-none"
        style={{
          background:
            'linear-gradient(180deg, rgba(16,14,12,0.48) 0%, rgba(16,14,12,0.06) 24%, rgba(16,14,12,0.08) 52%, rgba(16,14,12,0.9) 100%)',
        }}
      />
      <div
        aria-hidden="true"
        className="hidden md:block absolute inset-0 z-10 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 20% 80%, rgba(16,14,12,0.82) 0%, rgba(16,14,12,0.44) 42%, rgba(16,14,12,0) 72%)',
        }}
      />

      {/* Top Subtle Heritage Coordinates Strip (compact on mobile, wide on desktop) */}
      <div className="relative z-20 pt-20 sm:pt-24 md:pt-28 editorial-container flex items-center justify-between text-[9px] sm:text-[10px] uppercase tracking-[0.18em] sm:tracking-[0.26em] text-muted-beige/75">
        <span className="inline-flex items-center gap-1.5 sm:gap-2">
          <MapPin className="w-3 h-3 text-sandstone shrink-0" aria-hidden="true" />
          <span className="sm:hidden">Sonar Quila · Jaisalmer Fort</span>
          <span className="hidden sm:inline">Sonar Quila · Jaisalmer Fort · Rajasthan</span>
        </span>
        <span className="inline-flex items-center gap-1.5 sm:gap-2">
          <Compass className="w-3 h-3 text-sandstone shrink-0" aria-hidden="true" />
          <span className="sm:hidden text-sandstone">Since {HOTEL_INFO.hostingSince}</span>
          <span className="hidden sm:inline">26.9126° N · 70.9125° E</span>
        </span>
      </div>

      {/* Unified Blended Editorial Foreground */}
      <motion.div
        style={prefersReduced ? undefined : { opacity: contentOpacity }}
        className="relative z-20 w-full pb-5 sm:pb-10 md:pb-12"
      >
        <div className="editorial-container space-y-5 sm:space-y-6 md:space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 lg:gap-12">
            <div className="max-w-3xl">
              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="flex items-center gap-2.5 sm:gap-3 mb-2.5 sm:mb-4"
              >
                <motion.span
                  initial={prefersReduced ? false : { scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.6, delay: 0.12 }}
                  className="inline-block w-6 sm:w-8 h-px bg-sandstone origin-left shrink-0"
                  aria-hidden="true"
                />
                <p className="text-[10px] sm:text-xs uppercase tracking-[0.16em] sm:tracking-[0.26em] text-sandstone font-semibold">
                  A Heritage Stay Inside Jaisalmer Fort
                </p>
              </motion.div>

              <motion.h1
                initial={prefersReduced ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
                className="font-display text-[2.2rem] sm:text-5xl md:text-6xl lg:text-[4.25rem] xl:text-[4.65rem] leading-[1.03] tracking-[-0.015em] text-warm-ivory font-medium"
              >
                Where Golden History Meets the Spirit of Travel.
              </motion.h1>

              <motion.p
                initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="mt-3 sm:mt-4 max-w-xl text-[13.5px] sm:text-base md:text-[1.0625rem] leading-relaxed text-muted-beige/95 font-light"
              >
                Discover the timeless charm of Jaisalmer through authentic hospitality,
                heritage architecture and unforgettable desert experiences.
              </motion.p>

              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
                className="mt-5 sm:mt-7 grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-4"
              >
                <motion.button
                  whileTap={prefersReduced ? undefined : { scale: 0.97 }}
                  type="button"
                  onClick={() => scrollToSection('#accommodation')}
                  className="group inline-flex items-center justify-center gap-2 sm:gap-2.5 bg-sandstone hover:bg-desert-gold text-deep-charcoal text-[11px] sm:text-xs uppercase tracking-[0.13em] sm:tracking-[0.18em] font-semibold px-3 sm:px-7 py-3.5 sm:py-4 transition-colors duration-200 cursor-pointer whitespace-nowrap"
                >
                  <span className="sm:hidden">Explore Stay</span>
                  <span className="hidden sm:inline">Explore Our Stay</span>
                  <ArrowDown
                    className="w-3.5 h-3.5 shrink-0 transition-transform duration-200 group-hover:translate-y-0.5"
                    aria-hidden="true"
                  />
                </motion.button>

                <motion.button
                  whileTap={prefersReduced ? undefined : { scale: 0.97 }}
                  type="button"
                  onClick={() => scrollToSection('#booking')}
                  className="group inline-flex items-center justify-center gap-2 sm:gap-2.5 border border-warm-ivory/45 hover:border-sandstone bg-charcoal-deep/55 hover:bg-charcoal-deep/85 text-warm-ivory text-[11px] sm:text-xs uppercase tracking-[0.13em] sm:tracking-[0.18em] font-semibold px-3 sm:px-7 py-3.5 sm:py-4 transition-colors duration-200 cursor-pointer whitespace-nowrap"
                >
                  <span className="sm:hidden">Book Stay</span>
                  <span className="hidden sm:inline">Book Your Stay</span>
                  <ArrowUpRight
                    className="w-3.5 h-3.5 text-sandstone shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </motion.button>
              </motion.div>

              {/* Mobile Quick Provenance & Scroll Bar */}
              <div className="mt-4 pt-3 border-t border-warm-ivory/20 flex items-center justify-between text-[10px] uppercase tracking-[0.15em] text-muted-beige/80 md:hidden">
                <span>Hosts: {HOTEL_INFO.hosts}</span>
                <button
                  type="button"
                  onClick={() => scrollToSection('#story')}
                  aria-label="Scroll to heritage story"
                  className="inline-flex items-center gap-1.5 text-sandstone py-0.5 cursor-pointer"
                >
                  <span>Scroll</span>
                  <ArrowDown className="w-3 h-3 animate-bounce" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Desktop Vertical Scroll Hairline */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="hidden md:flex flex-col items-end gap-3 shrink-0 pb-1"
            >
              <button
                type="button"
                onClick={() => scrollToSection('#story')}
                className="group inline-flex flex-col items-end gap-2 text-right cursor-pointer"
                aria-label="Scroll down to discover Hotel Nomadic Haveli"
              >
                <span className="text-[10px] uppercase tracking-[0.26em] text-muted-beige/80 group-hover:text-sandstone transition-colors">
                  Scroll to Discover
                </span>
                <span className="relative block w-px h-11 bg-warm-ivory/25 overflow-hidden">
                  <motion.span
                    aria-hidden="true"
                    animate={prefersReduced ? undefined : { y: ['-100%', '100%'] }}
                    transition={{
                      duration: 2.1,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                    className="absolute inset-x-0 top-0 h-1/2 bg-sandstone"
                  />
                </span>
              </button>
            </motion.div>
          </div>

          {/* Refined Luxury Editorial Provenance Strip on Tablet/Desktop */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.45 }}
            className="hidden md:grid grid-cols-4 border-t border-warm-ivory/20 pt-4 gap-6 text-xs"
          >
            <div>
              <span className="block text-[9px] uppercase tracking-[0.22em] text-sandstone/90">
                Location
              </span>
              <span className="text-warm-ivory/90 font-medium">
                Inside Jaisalmer Fort Walls
              </span>
            </div>
            <div>
              <span className="block text-[9px] uppercase tracking-[0.22em] text-sandstone/90">
                Family Hosts
              </span>
              <span className="text-warm-ivory/90 font-medium">
                {HOTEL_INFO.hosts} · Since {HOTEL_INFO.hostingSince}
              </span>
            </div>
            <div>
              <span className="block text-[9px] uppercase tracking-[0.22em] text-sandstone/90">
                Dining & Views
              </span>
              <span className="text-warm-ivory/90 font-medium">
                Panoramic Rooftop Terrace
              </span>
            </div>
            <div>
              <span className="block text-[9px] uppercase tracking-[0.22em] text-sandstone/90">
                Direct Concierge
              </span>
              <span className="text-warm-ivory/90 font-medium">
                WhatsApp {HOTEL_INFO.whatsappDisplay}
              </span>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
