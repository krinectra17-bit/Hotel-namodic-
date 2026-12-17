import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, MapPin } from 'lucide-react';
import { HOTEL_INFO } from '../data/hotelData';

const HERITAGE_FACTS = [
  {
    label: 'Hospitality',
    value: 'Family-Run Heritage',
  },
  {
    label: 'Your Hosts',
    value: HOTEL_INFO.hosts,
  },
  {
    label: 'Established',
    value: `Since ${HOTEL_INFO.hostingSince}`,
  },
  {
    label: 'Experiences',
    value: 'Authentic local desert culture',
  },
];

const EDITORIAL_RIBBON = [
  'Living Fort Heritage',
  'Hosted by Hanif & Nasir',
  'Rooftop Dining Over Jaisalmer',
  'Thar Desert Expeditions',
  'Complimentary Station Pickup',
];

export default function Introduction() {
  const prefersReduced = useReducedMotion();

  const scrollTo = (selector) => {
    const el = document.querySelector(selector);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="story"
      className="scroll-mt-20 bg-warm-ivory text-deep-charcoal border-b border-antique-bronze/20"
    >
      {/* Seamless Animated Heritage Marquee Ticker */}
      <div className="marquee-wrapper border-b border-antique-bronze/20 bg-ivory-surface/80 py-3.5 overflow-hidden">
        <div className="marquee-track text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-antique-bronze font-semibold">
          {[0, 1].map((dup) => (
            <div
              key={dup}
              aria-hidden={dup === 1}
              className="flex items-center gap-6 sm:gap-10 pr-6 sm:pr-10 shrink-0"
            >
              {EDITORIAL_RIBBON.map((item) => (
                <div key={`${dup}-${item}`} className="flex items-center gap-6 sm:gap-10 shrink-0">
                  <span>{item}</span>
                  <span
                    className="inline-block w-1.5 h-1.5 rotate-45 border border-sandstone shrink-0"
                    aria-hidden="true"
                  />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="editorial-container py-14 sm:py-22 lg:py-32 grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-16 items-center">
        {/* Editorial Narrative Column */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6 space-y-5 sm:space-y-6 min-w-0"
        >
          <div className="flex items-center gap-3">
            <span className="inline-block w-7 h-px bg-antique-bronze" aria-hidden="true" />
            <p className="text-[11px] sm:text-xs uppercase tracking-[0.25em] text-antique-bronze font-semibold">
              The Story of Nomadic
            </p>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl leading-[1.06] tracking-[-0.01em] text-deep-charcoal font-medium">
            Not Just a Place to Stay. A Story to Experience.
          </h2>

          <p className="text-sm sm:text-[1.0625rem] leading-[1.78] text-deep-charcoal/85 font-normal">
            Nestled within the timeless walls of Jaisalmer Fort, Hotel Nomadic Haveli
            offers an opportunity to experience the Golden City from within its living
            heritage. Hosted by a local desert family, we bring together traditional
            Rajasthani warmth, authentic hospitality and the spirit of exploration.
          </p>

          {/* Compact 2x2 Heritage Provenance Ledger */}
          <dl className="grid grid-cols-2 gap-x-4 sm:gap-x-6 gap-y-4 pt-5 border-t border-antique-bronze/25">
            {HERITAGE_FACTS.map((fact) => (
              <div key={fact.label} className="space-y-1">
                <dt className="text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-antique-bronze font-semibold">
                  {fact.label}
                </dt>
                <dd className="font-display text-lg sm:text-[1.35rem] text-deep-charcoal leading-snug font-medium">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        </motion.div>

        {/* Sculpted Heritage Jharokha Architectural Provenance Monolith */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6 min-w-0"
        >
          <div className="relative">
            <div
              aria-hidden="true"
              className="hidden sm:block absolute -top-3.5 -right-3.5 w-full h-full border border-sandstone/50 pointer-events-none"
            />

            <div className="relative overflow-hidden bg-deep-charcoal text-warm-ivory p-7 sm:p-10 lg:p-12 border border-sandstone/35 shadow-[0_28px_60px_-24px_rgba(33,29,25,0.4)] flex flex-col items-center text-center space-y-6">
              <div aria-hidden="true" className="absolute inset-0 sandstone-aura pointer-events-none" />
              <div
                aria-hidden="true"
                className="absolute inset-3 border border-sandstone/20 pointer-events-none"
              />

              <span
                aria-hidden="true"
                className="font-display text-6xl sm:text-7xl text-sandstone/[0.07] tracking-widest absolute top-4 right-6 select-none pointer-events-none"
              >
                2019
              </span>

              {/* Animated Stroke-Drawing Triple-Arch Rajasthani Jharokha Crest */}
              <svg
                width="108"
                height="92"
                viewBox="0 0 108 92"
                fill="none"
                aria-hidden="true"
                className="relative z-10 text-sandstone"
              >
                <motion.path
                  d="M14 84V44C14 31 24 22 24 22C24 22 34 31 34 44V84"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  strokeOpacity="0.65"
                  initial={prefersReduced ? false : { pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                />
                <motion.path
                  d="M40 84V34C40 19 54 8 54 8C54 8 68 19 68 34V84"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  initial={prefersReduced ? false : { pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
                />
                <motion.path
                  d="M47 84V39C47 28 54 21 54 21C54 21 61 28 61 39V84"
                  stroke="currentColor"
                  strokeWidth="1"
                  strokeOpacity="0.5"
                  initial={prefersReduced ? false : { pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
                />
                <motion.path
                  d="M74 84V44C74 31 84 22 84 22C84 22 94 31 94 44V84"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  strokeOpacity="0.65"
                  initial={prefersReduced ? false : { pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                />
                <line
                  x1="6"
                  y1="84"
                  x2="102"
                  y2="84"
                  stroke="currentColor"
                  strokeWidth="1.4"
                />
                <circle cx="54" cy="4" r="2" fill="currentColor" />
              </svg>

              <div className="relative z-10 space-y-3 max-w-md">
                <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.26em] text-sandstone font-semibold">
                  Inside Sonar Quila · Living Fort
                </p>
                <h3 className="font-display text-2xl sm:text-3xl text-warm-ivory font-medium leading-snug">
                  “A home inside golden sandstone walls, shared by our family since 2019.”
                </h3>
                <p className="flex items-start justify-center gap-2 text-xs sm:text-sm text-muted-beige/85 leading-relaxed pt-1">
                  <MapPin className="w-4 h-4 text-sandstone shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    Fort Road, Near Jain Temples, Khejer Para, Manak Chowk, Amar Sagar Pol
                  </span>
                </p>
              </div>

              <div className="relative z-10 pt-2 flex flex-wrap items-center justify-center gap-3">
                <motion.button
                  whileTap={prefersReduced ? undefined : { scale: 0.97 }}
                  type="button"
                  onClick={() => scrollTo('#accommodation')}
                  className="inline-flex items-center gap-2 bg-sandstone hover:bg-desert-gold text-deep-charcoal text-[11px] uppercase tracking-[0.18em] font-semibold px-5 py-3 transition-colors cursor-pointer"
                >
                  <span>Explore Rooms</span>
                  <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
                </motion.button>
                <motion.button
                  whileTap={prefersReduced ? undefined : { scale: 0.97 }}
                  type="button"
                  onClick={() => scrollTo('#gallery')}
                  className="inline-flex items-center gap-2 border border-sandstone/40 hover:border-sandstone text-warm-ivory text-[11px] uppercase tracking-[0.18em] font-semibold px-5 py-3 transition-colors cursor-pointer"
                >
                  <span>View Gallery</span>
                </motion.button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
