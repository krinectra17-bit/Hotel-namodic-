import { motion, useReducedMotion } from 'framer-motion';
import {
  Castle,
  Sun,
  HeartHandshake,
  Compass,
  TrainFront,
  Landmark,
} from 'lucide-react';
import { PROPERTY_HIGHLIGHTS } from '../data/hotelData';

const HIGHLIGHT_ICONS = [
  Castle,
  Sun,
  HeartHandshake,
  Compass,
  TrainFront,
  Landmark,
];

export default function Highlights() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="highlights"
      className="scroll-mt-20 relative overflow-hidden bg-deep-charcoal text-warm-ivory py-14 sm:py-22 lg:py-28 border-y border-sandstone/15"
    >
      <div className="editorial-container space-y-10 sm:space-y-14">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 sm:gap-6 pb-6 sm:pb-8 border-b border-sandstone/20">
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
        <div className="grid grid-cols-2 lg:grid-cols-3 border-t border-l border-sandstone/20">
          {PROPERTY_HIGHLIGHTS.map((item, idx) => {
            const Icon = HIGHLIGHT_ICONS[idx] || Compass;
            return (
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
                className="group p-4 sm:p-7 lg:p-9 border-r border-b border-sandstone/20 flex flex-col justify-between gap-4 sm:gap-6 bg-deep-charcoal hover:bg-charcoal-elevated/70 transition-colors duration-300"
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] text-sandstone leading-none font-medium">
                    {item.number}
                  </span>
                  <Icon
                    className="w-4 h-4 sm:w-5 sm:h-5 text-sandstone/55 group-hover:text-sandstone transition-colors shrink-0 mt-1"
                    strokeWidth={1.4}
                    aria-hidden="true"
                  />
                </div>
                <div className="space-y-1.5 sm:space-y-2">
                  <h3 className="text-[11px] sm:text-xs lg:text-sm uppercase tracking-[0.12em] sm:tracking-[0.18em] text-warm-ivory font-semibold leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm lg:text-base leading-relaxed text-muted-beige/85">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
