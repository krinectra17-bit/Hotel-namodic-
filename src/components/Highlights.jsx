import { motion, useReducedMotion } from 'framer-motion';
import { PROPERTY_HIGHLIGHTS } from '../data/hotelData';

export default function Highlights() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="highlights"
      className="scroll-mt-20 bg-deep-charcoal text-warm-ivory py-20 sm:py-24 lg:py-28 border-y border-sandstone/15"
    >
      <div className="editorial-container space-y-12 sm:space-y-16">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-sandstone/20">
          <div className="max-w-2xl space-y-3">
            <div className="flex items-center gap-3">
              <span className="inline-block w-7 h-px bg-sandstone" aria-hidden="true" />
              <p className="text-[11px] sm:text-xs uppercase tracking-[0.25em] text-sandstone font-semibold">
                Why Stay With Us
              </p>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl leading-[1.08] text-warm-ivory font-medium">
              Rooted in Location, Architecture & Family Warmth.
            </h2>
          </div>

          <p className="max-w-md text-sm sm:text-base text-muted-beige/85 leading-relaxed">
            Rather than manufactured resort theatrics, Hotel Nomadic Haveli stands on
            living fort walls, sunlit rooftop views, and genuine hosts.
          </p>
        </div>

        {/* 6 Architectural Advantages Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-sandstone/20">
          {PROPERTY_HIGHLIGHTS.map((item, idx) => (
            <motion.div
              key={item.number}
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.55,
                delay: prefersReduced ? 0 : idx * 0.05,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="p-7 sm:p-9 border-r border-b border-sandstone/20 flex flex-col justify-between gap-5 bg-deep-charcoal hover:bg-charcoal-elevated/60 transition-colors duration-300"
            >
              <span className="font-display text-4xl sm:text-[2.75rem] text-sandstone leading-none font-medium">
                {item.number}
              </span>
              <div className="space-y-2">
                <h3 className="text-xs sm:text-sm uppercase tracking-[0.18em] text-warm-ivory font-semibold">
                  {item.title}
                </h3>
                <p className="text-sm sm:text-base leading-relaxed text-muted-beige/85">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
