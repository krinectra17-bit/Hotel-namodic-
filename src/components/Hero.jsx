import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { HOTEL_IMAGES } from '../data/hotelData';

export default function Hero() {
  const containerRef = useRef(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.25]);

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
      className="relative min-h-[600px] h-[100svh] max-h-[1040px] w-full flex items-end overflow-hidden bg-charcoal-deep"
    >
      {/* Full-bleed background photograph with subtle settle + scroll parallax */}
      <motion.div
        style={prefersReduced ? undefined : { y: bgY }}
        className="absolute inset-0 z-0 will-change-transform"
      >
        <motion.img
          src={HOTEL_IMAGES.heroFortRooftop}
          alt="Rooftop terrace of Hotel Nomadic Haveli with carved golden sandstone seating overlooking illuminated Jaisalmer Fort at dusk"
          initial={prefersReduced ? false : { scale: 1.07 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
          className="w-full h-full object-cover object-[64%_center] sm:object-center"
        />
      </motion.div>

      {/* Cinematic dark readability scrim preserving golden fort horizon */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-10 pointer-events-none"
        style={{
          background:
            'linear-gradient(180deg, rgba(23,20,17,0.68) 0%, rgba(23,20,17,0.20) 34%, rgba(23,20,17,0.74) 64%, rgba(23,20,17,0.96) 100%)',
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 z-10 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 20% 78%, rgba(23,20,17,0.82) 0%, rgba(23,20,17,0) 66%)',
        }}
      />

      {/* Editorial Hero Foreground */}
      <motion.div
        style={prefersReduced ? undefined : { opacity: contentOpacity }}
        className="relative z-20 w-full pb-8 pt-24 sm:pb-14 md:pb-16 lg:pb-20"
      >
        <div className="editorial-container flex flex-col lg:flex-row lg:items-end justify-between gap-8 lg:gap-12">
          <div className="max-w-3xl">
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-center gap-2.5 sm:gap-3 mb-3.5 sm:mb-5"
            >
              <span
                className="inline-block w-5 sm:w-8 h-px bg-sandstone shrink-0"
                aria-hidden="true"
              />
              <p className="text-[10px] sm:text-xs uppercase tracking-[0.15em] sm:tracking-[0.26em] text-sandstone font-semibold">
                A Heritage Stay Inside Jaisalmer Fort
              </p>
            </motion.div>

            <motion.h1
              initial={prefersReduced ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-[2.35rem] sm:text-5xl md:text-6xl lg:text-[4.25rem] xl:text-[4.65rem] leading-[1.03] tracking-[-0.015em] text-warm-ivory font-medium"
            >
              Where Golden History Meets the Spirit of Travel.
            </motion.h1>

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.26, ease: [0.22, 1, 0.36, 1] }}
              className="mt-3.5 sm:mt-5 max-w-xl text-sm sm:text-base md:text-[1.0625rem] leading-relaxed text-muted-beige/95 font-light"
            >
              Discover the timeless charm of Jaisalmer through authentic hospitality,
              heritage architecture and unforgettable desert experiences.
            </motion.p>

            {/* Mobile: clean 2-column button grid; Desktop: editorial inline buttons */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.36, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 sm:mt-8 grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-3 sm:gap-4"
            >
              <button
                type="button"
                onClick={() => scrollToSection('#accommodation')}
                className="inline-flex items-center justify-center gap-2 bg-sandstone hover:bg-desert-gold text-deep-charcoal text-[11px] sm:text-xs uppercase tracking-[0.14em] sm:tracking-[0.18em] font-semibold px-3.5 sm:px-7 py-3.5 sm:py-4 transition-colors duration-200 cursor-pointer whitespace-nowrap"
              >
                <span>Explore Stay</span>
                <ArrowDown className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('#booking')}
                className="inline-flex items-center justify-center gap-2 border border-warm-ivory/45 hover:border-sandstone bg-charcoal-deep/55 hover:bg-charcoal-deep/80 text-warm-ivory text-[11px] sm:text-xs uppercase tracking-[0.14em] sm:tracking-[0.18em] font-semibold px-3.5 sm:px-7 py-3.5 sm:py-4 transition-colors duration-200 cursor-pointer whitespace-nowrap"
              >
                <span>Book Stay</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-sandstone shrink-0" aria-hidden="true" />
              </button>
            </motion.div>

            {/* Subtle mobile scroll hint */}
            <div className="mt-6 flex items-center justify-center sm:hidden">
              <button
                type="button"
                onClick={() => scrollToSection('#story')}
                aria-label="Scroll to heritage story"
                className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.24em] text-muted-beige/70 py-1"
              >
                <span>Scroll to explore</span>
                <ArrowDown className="w-3 h-3 text-sandstone animate-bounce" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Subtle Desktop Scroll Indicator */}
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
              <span className="relative block w-px h-12 bg-warm-ivory/25 overflow-hidden">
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
      </motion.div>
    </section>
  );
}
