import { motion, useReducedMotion } from 'framer-motion';
import { HOTEL_IMAGES, HOTEL_INFO } from '../data/hotelData';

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

export default function Introduction() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="story"
      className="scroll-mt-20 bg-warm-ivory text-deep-charcoal py-14 sm:py-22 lg:py-32 border-b border-antique-bronze/15"
    >
      <div className="editorial-container grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-16 items-center">
        {/* Editorial Narrative Column */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 space-y-5 sm:space-y-6 min-w-0 order-1"
        >
          <div className="flex items-center gap-3">
            <span className="inline-block w-7 h-px bg-antique-bronze" aria-hidden="true" />
            <p className="text-[11px] sm:text-xs uppercase tracking-[0.25em] text-antique-bronze font-semibold">
              The Story of Nomadic
            </p>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl leading-[1.08] tracking-[-0.01em] text-deep-charcoal font-medium">
            Not Just a Place to Stay. A Story to Experience.
          </h2>

          {/* Mobile-only inline photo preview so mobile readers immediately see architecture alongside title */}
          <div className="lg:hidden pt-1">
            <figure className="relative overflow-hidden border border-antique-bronze/20 bg-muted-beige/40">
              <img
                src={HOTEL_IMAGES.exteriorTower}
                alt="Carved golden sandstone upper jharokha gallery and balconies of heritage haveli architecture in Jaisalmer"
                loading="lazy"
                className="w-full aspect-[4/3] object-cover"
              />
              <figcaption className="bg-deep-charcoal text-warm-ivory px-4 py-3 text-xs leading-relaxed">
                <span className="text-sandstone uppercase tracking-[0.18em] font-semibold block text-[10px]">
                  Inside Sonar Quila · Living Fort
                </span>
                Hand-chiseled golden sandstone jharokhas near the historic Jain Temples.
              </figcaption>
            </figure>
          </div>

          <p className="text-sm sm:text-[1.0625rem] leading-[1.75] text-deep-charcoal/85 font-normal">
            Nestled within the timeless walls of Jaisalmer Fort, Hotel Nomadic Haveli
            offers an opportunity to experience the Golden City from within its living
            heritage. Hosted by a local desert family, we bring together traditional
            Rajasthani warmth, authentic hospitality and the spirit of exploration.
          </p>

          {/* Compact 2x2 Heritage Provenance Ledger even on 360px mobile */}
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

        {/* Desktop Asymmetric Heritage Architecture Photography */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="hidden lg:block lg:col-span-7 min-w-0 order-2"
        >
          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute -top-4 -right-4 w-2/3 h-2/3 border border-sandstone/45 pointer-events-none"
            />

            <figure className="relative photo-zoom-frame overflow-hidden bg-muted-beige/40">
              <img
                src={HOTEL_IMAGES.exteriorTower}
                alt="Carved golden sandstone upper jharokha gallery and balconies of heritage haveli architecture in Jaisalmer"
                loading="lazy"
                className="w-full aspect-[4/3] object-cover"
              />
            </figure>

            <div className="relative z-10 -mt-12 ml-6 max-w-md bg-deep-charcoal text-warm-ivory p-6 border border-sandstone/25">
              <p className="text-[10px] uppercase tracking-[0.24em] text-sandstone font-semibold">
                Inside Sonar Quila · Living Fort
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-beige/90">
                Hand-chiseled golden sandstone jharokhas, quiet fort lanes near the historic
                Jain Temples, and genuine desert hospitality passed down locally.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
