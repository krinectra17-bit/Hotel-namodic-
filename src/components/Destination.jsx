import { motion, useReducedMotion } from 'framer-motion';
import { MapPin, ArrowUpRight } from 'lucide-react';
import { HOTEL_INFO, JAISALMER_DESTINATIONS } from '../data/hotelData';

export default function Destination() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="explore"
      className="scroll-mt-20 bg-deep-charcoal text-warm-ivory py-14 sm:py-22 lg:py-32 border-t border-sandstone/15"
    >
      <div className="editorial-container space-y-10 sm:space-y-14">
        {/* Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 sm:gap-6 pb-6 sm:pb-8 border-b border-sandstone/20">
          <div className="max-w-2xl space-y-3 sm:space-y-4">
            <div className="flex items-center gap-3">
              <span className="inline-block w-7 h-px bg-sandstone" aria-hidden="true" />
              <p className="text-[11px] sm:text-xs uppercase tracking-[0.25em] text-sandstone font-semibold">
                Explore Jaisalmer
              </p>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl leading-[1.08] text-warm-ivory font-medium">
              Your Gateway to the Golden City.
            </h2>
          </div>

          <p className="max-w-md text-sm sm:text-base text-muted-beige/85 leading-relaxed">
            Positioned inside Jaisalmer Fort near the historic Jain Temples, Hotel
            Nomadic Haveli places centuries of desert architecture and open dunes
            within seamless reach.
          </p>
        </div>

        {/* Three Destination Tiers — Swipeable snap carousel on mobile, 3-col grid on desktop */}
        <div>
          <div className="flex lg:grid lg:grid-cols-3 overflow-x-auto lg:overflow-visible snap-x snap-mandatory gap-4 sm:gap-6 lg:gap-10 -mx-5 px-5 lg:mx-0 lg:px-0 pb-2 lg:pb-0 no-scrollbar">
            {JAISALMER_DESTINATIONS.map((group, groupIdx) => (
              <motion.div
                key={group.zone}
                initial={prefersReduced ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.6,
                  delay: prefersReduced ? 0 : groupIdx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="w-[84vw] sm:w-[68vw] lg:w-auto shrink-0 snap-start border border-sandstone/20 bg-charcoal-elevated/45 p-6 sm:p-8 flex flex-col justify-between gap-5"
              >
                <div className="space-y-5">
                  <div className="border-b border-sandstone/20 pb-3.5">
                    <span className="text-[10px] uppercase tracking-[0.22em] text-sandstone font-semibold">
                      0{groupIdx + 1} · Neighbourhood & Region
                    </span>
                    <h3 className="font-display text-2xl sm:text-3xl text-warm-ivory mt-1 font-medium">
                      {group.zone}
                    </h3>
                    <p className="text-xs text-muted-beige/80 mt-1">{group.subtitle}</p>
                  </div>

                  <ul className="space-y-4">
                    {group.places.map((place) => (
                      <li key={place.name} className="space-y-1">
                        <h4 className="font-display text-lg sm:text-xl text-sandstone font-medium">
                          {place.name}
                        </h4>
                        <p className="text-xs sm:text-sm leading-relaxed text-muted-beige/85">
                          {place.note}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
          <p className="mt-2 lg:hidden text-center text-[10px] uppercase tracking-[0.2em] text-sandstone/80">
            Swipe to explore Fort · Old City · Desert Dunes
          </p>
        </div>

        {/* Interactive Google Maps Location Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 border border-sandstone/25 bg-charcoal-deep">
          <div className="lg:col-span-4 p-6 sm:p-9 flex flex-col justify-between gap-5 border-b lg:border-b-0 lg:border-r border-sandstone/20">
            <div className="space-y-3 sm:space-y-4">
              <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-sandstone font-semibold">
                <MapPin className="w-4 h-4" aria-hidden="true" />
                <span>Exact Location</span>
              </div>
              <h3 className="font-display text-2xl sm:text-3xl text-warm-ivory font-medium leading-tight">
                Find Us Inside Jaisalmer Fort
              </h3>
              <p className="text-xs sm:text-sm leading-relaxed text-muted-beige/90">
                {HOTEL_INFO.address}
              </p>
              <p className="text-xs leading-relaxed text-muted-beige/70 pt-2 border-t border-sandstone/15">
                Complimentary railway station and bus stand pickup is available upon prior
                request—simply mention your arrival details in your WhatsApp enquiry.
              </p>
            </div>

            <a
              href={HOTEL_INFO.googleMapsLinkUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-sandstone hover:bg-desert-gold text-deep-charcoal text-xs uppercase tracking-[0.18em] font-semibold px-6 py-3.5 transition-colors duration-200"
            >
              <span>Open in Google Maps</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          <div className="lg:col-span-8 min-h-[260px] sm:min-h-[380px] bg-charcoal-elevated">
            <iframe
              title="Hotel Nomadic Haveli Location inside Jaisalmer Fort on Google Maps"
              src={HOTEL_INFO.googleMapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full min-h-[260px] sm:min-h-[380px] border-0 grayscale-[18%] contrast-[1.03]"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}
