import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Compass, ChevronDown } from 'lucide-react';
import { DESERT_EXPERIENCES, HOTEL_IMAGES } from '../data/hotelData';
import { openWhatsAppDesertEnquiry } from '../utils/whatsapp';

export default function Experiences() {
  const [activeIndex, setActiveIndex] = useState(2);
  const [manualPhotoMode, setManualPhotoMode] = useState(null);
  const prefersReduced = useReducedMotion();

  const currentExp = DESERT_EXPERIENCES[activeIndex] || DESERT_EXPERIENCES[2];
  const activeMode = manualPhotoMode || currentExp.photoVariant || 'campfire';
  const activePhoto =
    activeMode === 'day'
      ? HOTEL_IMAGES.desertCampDay
      : HOTEL_IMAGES.desertCampCampfire;

  const activeCaption =
    activeMode === 'day'
      ? 'Morning desert light across open Thar sand dunes — canopy lounge & tea table.'
      : 'Evening campfire, glowing brass lanterns & four-poster desert camp under the Thar sky.';

  const handleAccordionToggle = (idx) => {
    setManualPhotoMode(null);
    setActiveIndex(activeIndex === idx ? -1 : idx);
  };

  return (
    <section
      id="experiences"
      className="scroll-mt-20 bg-warm-ivory text-deep-charcoal py-14 sm:py-22 lg:py-32"
    >
      <div className="editorial-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-14 items-start">
          {/* Left Story & Tall Portrait Thar Desert Camp Showcase */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 space-y-6 min-w-0"
          >
            <div className="space-y-3 sm:space-y-4">
              <div className="flex items-center gap-3">
                <span className="inline-block w-7 h-px bg-antique-bronze" aria-hidden="true" />
                <p className="text-[11px] sm:text-xs uppercase tracking-[0.25em] text-antique-bronze font-semibold">
                  Desert Safari & Experiences
                </p>
              </div>
              <h2 className="font-display text-3xl sm:text-5xl lg:text-[3.4rem] leading-[1.06] text-deep-charcoal font-medium">
                Beyond the Fort. Into the Thar.
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-deep-charcoal/85 max-w-xl">
                Our desert family helps travellers step beyond the sandstone battlements
                into the living rhythms of the Thar Desert—guided personally with local
                knowledge rather than impersonal tour buses.
              </p>
            </div>

            {/* Fine-Art Matted Thar Desert Camp Figure */}
            <motion.div
              initial={prefersReduced ? false : { clipPath: 'inset(7% 0% 0% 0%)', opacity: 0.6 }}
              whileInView={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="gallery-mat max-w-[330px] sm:max-w-md mx-auto lg:mx-0"
            >
              <figure className="relative overflow-hidden border border-antique-bronze/20 bg-charcoal-deep">
                <div className="relative aspect-[4/5] sm:aspect-[3/4] overflow-hidden">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={activeMode}
                      src={activePhoto}
                      alt={
                        activeMode === 'day'
                          ? 'Daytime Thar Desert camp setup with draped wooden four-poster bed, woven rattan chairs, Persian rug, and sweeping golden dunes'
                          : 'Golden-hour Thar Desert camp with illuminated four-poster canopy bed, crackling campfire, glowing brass lanterns, and desert dunes'
                      }
                      initial={prefersReduced ? false : { opacity: 0.25 }}
                      animate={{ opacity: 1 }}
                      exit={prefersReduced ? undefined : { opacity: 0.25 }}
                      transition={{ duration: 0.35 }}
                      className="w-full h-full object-cover"
                    />
                  </AnimatePresence>
                </div>

                <figcaption className="bg-deep-charcoal text-muted-beige px-4 sm:px-5 py-4 space-y-3">
                  <div className="flex items-start justify-between gap-3 text-xs tracking-[0.03em] leading-relaxed">
                    <span>{activeCaption}</span>
                    <Compass className="w-4 h-4 text-sandstone shrink-0 mt-0.5" aria-hidden="true" />
                  </div>

                  {/* Visual Mini-Thumbnail Mood Switcher */}
                  <div className="grid grid-cols-2 gap-2.5 pt-2 border-t border-sandstone/15">
                    <button
                      type="button"
                      onClick={() => setManualPhotoMode('campfire')}
                      className={`flex items-center gap-2.5 p-1.5 text-left transition-colors cursor-pointer border ${
                        activeMode === 'campfire'
                          ? 'border-sandstone bg-charcoal-elevated text-warm-ivory'
                          : 'border-sandstone/20 text-muted-beige/80 hover:border-sandstone/50'
                      }`}
                    >
                      <img
                        src={HOTEL_IMAGES.desertCampCampfire}
                        alt=""
                        aria-hidden="true"
                        className="w-8 h-10 object-cover shrink-0"
                      />
                      <span className="text-[10px] uppercase tracking-[0.14em] font-semibold leading-tight">
                        Evening Campfire
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setManualPhotoMode('day')}
                      className={`flex items-center gap-2.5 p-1.5 text-left transition-colors cursor-pointer border ${
                        activeMode === 'day'
                          ? 'border-sandstone bg-charcoal-elevated text-warm-ivory'
                          : 'border-sandstone/20 text-muted-beige/80 hover:border-sandstone/50'
                      }`}
                    >
                      <img
                        src={HOTEL_IMAGES.desertCampDay}
                        alt=""
                        aria-hidden="true"
                        className="w-8 h-10 object-cover shrink-0"
                      />
                      <span className="text-[10px] uppercase tracking-[0.14em] font-semibold leading-tight">
                        Morning Dunes
                      </span>
                    </button>
                  </div>
                </figcaption>
              </figure>
            </motion.div>

            {/* Desktop CTA */}
            <div className="hidden lg:block">
              <button
                type="button"
                onClick={() => openWhatsAppDesertEnquiry()}
                className="group inline-flex items-center justify-center gap-2.5 bg-deep-charcoal hover:bg-antique-bronze text-warm-ivory text-xs uppercase tracking-[0.18em] font-semibold px-7 py-4 transition-colors duration-200 cursor-pointer"
              >
                <span>Plan Your Desert Experience</span>
                <ArrowUpRight
                  className="w-4 h-4 text-sandstone transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </button>
            </div>
          </motion.div>

          {/* Right Interactive Experience Folio */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 min-w-0"
          >
            <div className="border-t border-antique-bronze/30">
              {DESERT_EXPERIENCES.map((exp, idx) => {
                const isOpen = activeIndex === idx;
                return (
                  <div
                    key={exp.title}
                    className={`border-b border-antique-bronze/25 transition-colors duration-200 border-l-2 ${
                      isOpen
                        ? 'border-l-sandstone bg-ivory-surface/70 pl-4 pr-3'
                        : 'border-l-transparent pl-2 pr-2'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => handleAccordionToggle(idx)}
                      aria-expanded={isOpen}
                      className="w-full py-5 sm:py-6 flex items-center justify-between gap-4 text-left cursor-pointer group"
                    >
                      <div className="flex items-baseline gap-4 sm:gap-5 min-w-0">
                        <span
                          className={`font-display text-2xl sm:text-3xl font-medium shrink-0 transition-colors ${
                            isOpen ? 'text-sandstone' : 'text-antique-bronze/80'
                          }`}
                        >
                          {exp.number}
                        </span>
                        <h3 className="font-display text-2xl sm:text-3xl text-deep-charcoal group-hover:text-antique-bronze transition-colors font-medium tracking-[0.02em]">
                          {exp.title}
                        </h3>
                      </div>

                      <ChevronDown
                        className={`w-5 h-5 text-antique-bronze shrink-0 transition-transform duration-300 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={prefersReduced ? false : { opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={prefersReduced ? undefined : { opacity: 0, height: 0 }}
                          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="pl-9 sm:pl-12 pb-6 pr-2 space-y-3.5">
                            <p className="text-sm sm:text-base leading-relaxed text-deep-charcoal/85">
                              {exp.description}
                            </p>
                            <button
                              type="button"
                              onClick={() => openWhatsAppDesertEnquiry(exp.title)}
                              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-semibold text-antique-bronze hover:text-deep-charcoal transition-colors cursor-pointer py-1"
                            >
                              <span>Enquire on WhatsApp</span>
                              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                            </button>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>

            {/* Mobile CTA positioned right below the experiences list */}
            <div className="mt-6 lg:hidden">
              <button
                type="button"
                onClick={() => openWhatsAppDesertEnquiry()}
                className="w-full inline-flex items-center justify-center gap-2.5 bg-deep-charcoal hover:bg-antique-bronze text-warm-ivory text-xs uppercase tracking-[0.18em] font-semibold px-6 py-4 transition-colors duration-200 cursor-pointer"
              >
                <span>Plan Your Desert Experience</span>
                <ArrowUpRight className="w-4 h-4 text-sandstone" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-6 sm:mt-8 bg-ivory-surface border border-antique-bronze/25 p-5 sm:p-6">
              <p className="text-[11px] uppercase tracking-[0.2em] text-antique-bronze font-semibold">
                Tailored Directly With Our Hosts
              </p>
              <p className="mt-2 text-sm leading-relaxed text-deep-charcoal/80">
                Every Thar Desert route is arranged directly in conversation with Hanif
                and Nasir based on your travel dates, comfort preference, and time in
                Jaisalmer.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
