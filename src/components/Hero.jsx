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
      className="relative min-h-[640px] md:h-[100svh] md:max-h-[1040px] w-full flex flex-col justify-between overflow-hidden bg-charcoal-deep"
    >
      {/* DESKTOP & TABLET (md+): Full-bleed twilight panorama */}
      <motion.div
        style={prefersReduced ? undefined : { y: bgY }}
        className="hidden md:block absolute inset-0 z-0 will-change-transform"
      >
        <motion.img
          src={HOTEL_IMAGES.fortNightPanorama}
          alt="Illuminated golden bastions of Jaisalmer Fort and glowing Golden City skyline under a deep twilight sky"
          initial={prefersReduced ? false : { scale: 1.035 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          className="w-full h-full object-cover object-center"
        />
      </motion.div>

      {/* DESKTOP Selective readability scrim */}
      <div
        aria-hidden="true"
        className="hidden md:block absolute inset-0 z-10 pointer-events-none"
        style={{
          background:
            'linear-gradient(180deg, rgba(23,20,17,0.42) 0%, rgba(23,20,17,0) 24%, rgba(23,20,17,0) 56%, rgba(23,20,17,0.86) 100%)',
        }}
      />
      <div
        aria-hidden="true"
        className="hidden md:block absolute inset-0 z-10 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 18% 82%, rgba(23,20,17,0.78) 0%, rgba(23,20,17,0.36) 40%, rgba(23,20,17,0) 70%)',
        }}
      />

      {/* MOBILE BACKGROUND AMBIENT GLOW */}
      <div
        aria-hidden="true"
        className="md:hidden absolute inset-0 z-0 sandstone-aura pointer-events-none"
      />

      {/* Desktop Top Coordinates Bar */}
      <div className="relative z-20 pt-28 editorial-container hidden md:flex items-center justify-between text-[10px] uppercase tracking-[0.26em] text-muted-beige/65">
        <span className="inline-flex items-center gap-2">
          <MapPin className="w-3 h-3 text-sandstone" aria-hidden="true" />
          <span>Sonar Quila · Jaisalmer Fort · Rajasthan</span>
        </span>
        <span className="inline-flex items-center gap-2">
          <Compass className="w-3 h-3 text-sandstone" aria-hidden="true" />
          <span>26.9126° N · 70.9125° E</span>
        </span>
      </div>

      {/* MOBILE-FIRST STAGE (<md): Uncropped 16:9 framed fort vista + tactile typography below */}
      <div className="relative z-20 md:hidden pt-20 pb-8 px-5 flex flex-col justify-between flex-1 gap-6">
        {/* Top Uncropped Panoramic Fort Frame */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="gallery-mat-dark mt-1"
        >
          <div className="relative overflow-hidden border border-sandstone/25 bg-charcoal-deep">
            <img
              src={HOTEL_IMAGES.fortNightPanorama}
              alt="Illuminated golden bastions of Jaisalmer Fort and glowing Golden City skyline under a deep twilight sky"
              className="w-full aspect-[16/10] object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-charcoal-deep/80 to-transparent pointer-events-none"
            />
            <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-[9px] uppercase tracking-[0.18em] text-warm-ivory/95 font-semibold">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3 h-3 text-sandstone" aria-hidden="true" />
                <span>Sonar Quila · Jaisalmer Fort</span>
              </span>
              <span className="text-sandstone">Since 2019</span>
            </div>
          </div>
        </motion.div>

        {/* Bottom Editorial Copy & Actions on crisp Deep Charcoal */}
        <div className="space-y-4">
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center gap-2.5"
          >
            <motion.span
              initial={prefersReduced ? false : { scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.55, delay: 0.12 }}
              className="inline-block w-6 h-px bg-sandstone origin-left shrink-0"
              aria-hidden="true"
            />
            <p className="text-[10px] uppercase tracking-[0.16em] text-sandstone font-semibold">
              A Heritage Stay Inside Jaisalmer Fort
            </p>
          </motion.div>

          <motion.h1
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-[2.2rem] leading-[1.03] tracking-[-0.015em] text-warm-ivory font-medium"
          >
            Where Golden History Meets the Spirit of Travel.
          </motion.h1>

          <motion.p
            initial={prefersReduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.26, ease: [0.22, 1, 0.36, 1] }}
            className="text-sm leading-relaxed text-muted-beige/90 font-light"
          >
            Discover the timeless charm of Jaisalmer through authentic hospitality,
            heritage architecture and unforgettable desert experiences.
          </motion.p>

          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
            className="pt-1 grid grid-cols-2 gap-3"
          >
            <motion.button
              whileTap={prefersReduced ? undefined : { scale: 0.97 }}
              type="button"
              onClick={() => scrollToSection('#accommodation')}
              className="inline-flex items-center justify-center gap-2 bg-sandstone hover:bg-desert-gold text-deep-charcoal text-[11px] uppercase tracking-[0.14em] font-semibold px-3.5 py-3.5 transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Explore Stay</span>
              <ArrowDown className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </motion.button>

            <motion.button
              whileTap={prefersReduced ? undefined : { scale: 0.97 }}
              type="button"
              onClick={() => scrollToSection('#booking')}
              className="inline-flex items-center justify-center gap-2 border border-sandstone/50 hover:border-sandstone bg-charcoal-elevated text-warm-ivory text-[11px] uppercase tracking-[0.14em] font-semibold px-3.5 py-3.5 transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Book Stay</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-sandstone shrink-0" aria-hidden="true" />
            </motion.button>
          </motion.div>

          {/* Mobile Quick Provenance Line */}
          <div className="pt-3 border-t border-sandstone/20 flex items-center justify-between text-[10px] uppercase tracking-[0.14em] text-muted-beige/75">
            <span>Hosts: {HOTEL_INFO.hosts}</span>
            <button
              type="button"
              onClick={() => scrollToSection('#story')}
              aria-label="Scroll to story"
              className="inline-flex items-center gap-1.5 text-sandstone"
            >
              <span>Scroll</span>
              <ArrowDown className="w-3 h-3 animate-bounce" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* DESKTOP HERO FOREGROUND (md+) */}
      <motion.div
        style={prefersReduced ? undefined : { opacity: contentOpacity }}
        className="hidden md:block relative z-20 w-full pb-12"
      >
        <div className="editorial-container space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-12">
            <div className="max-w-3xl">
              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="flex items-center gap-3 mb-4"
              >
                <motion.span
                  initial={prefersReduced ? false : { scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.65, delay: 0.1 }}
                  className="inline-block w-8 h-px bg-sandstone origin-left shrink-0"
                  aria-hidden="true"
                />
                <p className="text-xs uppercase tracking-[0.26em] text-sandstone font-semibold">
                  A Heritage Stay Inside Jaisalmer Fort
                </p>
              </motion.div>

              <motion.h1
                initial={prefersReduced ? false : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
                className="font-display text-5xl md:text-6xl lg:text-[4.25rem] xl:text-[4.65rem] leading-[1.02] tracking-[-0.015em] text-warm-ivory font-medium"
              >
                Where Golden History Meets the Spirit of Travel.
              </motion.h1>

              <motion.p
                initial={prefersReduced ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.26, ease: [0.22, 1, 0.36, 1] }}
                className="mt-4 max-w-xl text-base md:text-[1.0625rem] leading-relaxed text-muted-beige/95 font-light"
              >
                Discover the timeless charm of Jaisalmer through authentic hospitality,
                heritage architecture and unforgettable desert experiences.
              </motion.p>

              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.36, ease: [0.22, 1, 0.36, 1] }}
                className="mt-7 flex flex-wrap items-center gap-4"
              >
                <motion.button
                  whileTap={prefersReduced ? undefined : { scale: 0.98 }}
                  type="button"
                  onClick={() => scrollToSection('#accommodation')}
                  className="group inline-flex items-center justify-center gap-2.5 bg-sandstone hover:bg-desert-gold text-deep-charcoal text-xs uppercase tracking-[0.18em] font-semibold px-7 py-4 transition-colors duration-200 cursor-pointer whitespace-nowrap"
                >
                  <span>Explore Our Stay</span>
                  <ArrowDown
                    className="w-3.5 h-3.5 shrink-0 transition-transform duration-200 group-hover:translate-y-0.5"
                    aria-hidden="true"
                  />
                </motion.button>

                <motion.button
                  whileTap={prefersReduced ? undefined : { scale: 0.98 }}
                  type="button"
                  onClick={() => scrollToSection('#booking')}
                  className="group inline-flex items-center justify-center gap-2.5 border border-warm-ivory/45 hover:border-sandstone bg-charcoal-deep/55 hover:bg-charcoal-deep/85 text-warm-ivory text-xs uppercase tracking-[0.18em] font-semibold px-7 py-4 transition-colors duration-200 cursor-pointer whitespace-nowrap"
                >
                  <span>Book Your Stay</span>
                  <ArrowUpRight
                    className="w-3.5 h-3.5 text-sandstone shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </motion.button>
              </motion.div>
            </div>

            <motion.div
              initial={prefersReduced ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="flex flex-col items-end gap-3 shrink-0 pb-1"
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

          {/* Editorial Provenance Dock */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.45 }}
            className="grid grid-cols-4 border-t border-warm-ivory/20 pt-4 gap-6 text-xs"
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
