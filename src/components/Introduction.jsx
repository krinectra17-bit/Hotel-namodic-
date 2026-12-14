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
    value: `Hosting guests since ${HOTEL_INFO.hostingSince}`,
  },
  {
    label: 'Experiences',
    value: 'Authentic local desert & fort culture',
  },
];

export default function Introduction() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="story"
      className="scroll-mt-20 bg-warm-ivory text-deep-charcoal py-20 sm:py-24 lg:py-32 border-b border-antique-bronze/15"
    >
      <div className="editorial-container grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Editorial Narrative Column */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 space-y-6 min-w-0"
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

          <p className="text-base sm:text-[1.0625rem] leading-[1.75] text-deep-charcoal/85 font-normal">
            Nestled within the timeless walls of Jaisalmer Fort, Hotel Nomadic Haveli
            offers an opportunity to experience the Golden City from within its living
            heritage. Hosted by a local desert family, we bring together traditional
            Rajasthani warmth, authentic hospitality and the spirit of exploration.
          </p>

          {/* Heritage Provenance Ledger */}
          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-5 pt-6 border-t border-antique-bronze/25">
            {HERITAGE_FACTS.map((fact) => (
              <div key={fact.label} className="space-y-1">
                <dt className="text-[11px] uppercase tracking-[0.2em] text-antique-bronze font-semibold">
                  {fact.label}
                </dt>
                <dd className="font-display text-xl sm:text-[1.35rem] text-deep-charcoal leading-snug font-medium">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        </motion.div>

        {/* Asymmetric Heritage Architecture Photography */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7 min-w-0"
        >
          <div className="relative">
            {/* Subtle architectural sandstone corner offset frame */}
            <div
              aria-hidden="true"
              className="hidden sm:block absolute -top-4 -right-4 w-2/3 h-2/3 border border-sandstone/45 pointer-events-none"
            />

            <figure className="relative photo-zoom-frame overflow-hidden bg-muted-beige/40">
              <img
                src={HOTEL_IMAGES.exteriorTower}
                alt="Carved golden sandstone upper jharokha gallery and balconies of heritage haveli architecture in Jaisalmer"
                loading="lazy"
                className="w-full aspect-[4/3] object-cover"
              />
            </figure>

            {/* Editorial caption card docked cleanly below/corner */}
            <div className="mt-4 sm:mt-0 sm:relative sm:z-10 sm:-mt-12 sm:ml-6 sm:max-w-md bg-deep-charcoal text-warm-ivory p-5 sm:p-6 border border-sandstone/25">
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
