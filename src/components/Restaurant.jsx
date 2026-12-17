import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, UtensilsCrossed } from 'lucide-react';
import { HOTEL_IMAGES, RESTAURANT_HIGHLIGHTS } from '../data/hotelData';
import { openWhatsAppDiningEnquiry } from '../utils/whatsapp';

const DINING_RHYTHMS = [
  { label: 'Morning', detail: 'Chai & fresh breakfast' },
  { label: 'Dusk', detail: 'Golden hour baithak' },
  { label: 'Evening', detail: 'Indian & Continental dining' },
];

export default function Restaurant() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="dining"
      className="scroll-mt-20 relative overflow-hidden bg-deep-charcoal text-warm-ivory py-14 sm:py-22 lg:py-32 border-b border-sandstone/15"
    >
      {/* Subtle warm sandstone radial backdrop glow */}
      <div
        aria-hidden="true"
        className="absolute inset-y-0 left-0 w-full lg:w-2/3 sandstone-aura pointer-events-none"
      />

      <div className="relative z-10 editorial-container grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-16 items-center">
        {/* Matted Rooftop Dining Terrace Photography */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7 min-w-0"
        >
          <div className="relative">
            <div
              aria-hidden="true"
              className="hidden sm:block absolute -bottom-4 -left-4 w-3/4 h-3/4 border border-sandstone/30 pointer-events-none"
            />
            <div className="relative gallery-mat-dark">
              <motion.figure
                initial={prefersReduced ? false : { clipPath: 'inset(7% 0% 0% 0%)', opacity: 0.55 }}
                whileInView={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                className="relative photo-zoom-frame overflow-hidden border border-sandstone/20 bg-charcoal-deep"
              >
                <img
                  src={HOTEL_IMAGES.rooftopTerraceCafe}
                  alt="Rooftop restaurant at Hotel Nomadic Haveli featuring patterned dining tables, traditional Rajasthani cushioned parapet seats, low coffee tables, and panoramic views over Jaisalmer"
                  loading="lazy"
                  className="w-full aspect-[16/10] sm:aspect-[16/9] object-cover"
                />
              </motion.figure>
            </div>
          </div>
        </motion.div>

        {/* Culinary Narrative & Highlights */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 min-w-0 space-y-5 sm:space-y-6"
        >
          <div className="flex items-center gap-3">
            <span className="inline-block w-7 h-px bg-sandstone" aria-hidden="true" />
            <p className="text-[11px] sm:text-xs uppercase tracking-[0.25em] text-sandstone font-semibold">
              Rooftop Dining
            </p>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl leading-[1.06] text-warm-ivory font-medium">
            Flavours Above the Golden City.
          </h2>

          <p className="text-sm sm:text-base leading-[1.78] text-muted-beige/90">
            Enjoy memorable dining experiences surrounded by the golden architecture of
            Jaisalmer. From peaceful morning chai to beautiful sunset dinners, our
            rooftop brings together local flavours, warm hospitality and unforgettable
            views.
          </p>

          {/* 3-Part Editorial Dining Cadence */}
          <dl className="grid grid-cols-3 gap-3 py-4 border-y border-sandstone/20">
            {DINING_RHYTHMS.map((rhythm) => (
              <div key={rhythm.label}>
                <dt className="text-[10px] uppercase tracking-[0.2em] text-sandstone font-semibold">
                  {rhythm.label}
                </dt>
                <dd className="text-xs sm:text-[13px] text-warm-ivory/90 mt-1 leading-snug">
                  {rhythm.detail}
                </dd>
              </div>
            ))}
          </dl>

          {/* Culinary Highlights */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-sandstone font-semibold">
              <UtensilsCrossed className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Kitchen & Terrace Offerings</span>
            </div>
            <ul className="flex flex-wrap gap-2">
              {RESTAURANT_HIGHLIGHTS.map((item) => (
                <li
                  key={item}
                  className="border border-sandstone/30 hover:border-sandstone/65 bg-charcoal-elevated/85 px-3 py-1.5 sm:px-3.5 sm:py-2 text-xs tracking-[0.05em] text-warm-ivory/95 transition-colors duration-200"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-2">
            <button
              type="button"
              onClick={openWhatsAppDiningEnquiry}
              className="group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-sandstone hover:bg-desert-gold text-deep-charcoal text-xs uppercase tracking-[0.18em] font-semibold px-7 py-4 transition-colors duration-200 cursor-pointer"
            >
              <span>Enquire on WhatsApp</span>
              <ArrowUpRight
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
