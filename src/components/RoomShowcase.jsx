import { motion, useReducedMotion } from 'framer-motion';
import {
  BedDouble,
  Bath,
  Wifi,
  Wind,
  Coffee,
  Eye,
  Users,
  Sun,
  Check,
  ArrowUpRight,
  MessageSquare,
} from 'lucide-react';
import { openWhatsAppRoomEnquiry } from '../utils/whatsapp';

function getAmenityIcon(text) {
  const lower = text.toLowerCase();
  if (lower.includes('bed')) return BedDouble;
  if (lower.includes('bathroom')) return Bath;
  if (lower.includes('wi-fi')) return Wifi;
  if (lower.includes('a/c')) return Wind;
  if (lower.includes('kettle')) return Coffee;
  if (lower.includes('view') || lower.includes('balcony')) return Eye;
  if (lower.includes('families')) return Users;
  if (lower.includes('terrace') || lower.includes('open-air')) return Sun;
  return Check;
}

/**
 * Architectural Rajasthani Jharokha vector crest for rooms without separate interior photos.
 * Keeps proportions matched to 4:3 photography while honoring zero stock/invented photos.
 */
function ArchitecturalRoomVisual({ room }) {
  return (
    <div className="relative w-full aspect-[4/3] bg-deep-charcoal text-warm-ivory flex flex-col items-center justify-center p-6 text-center overflow-hidden border border-sandstone/25">
      {/* Subtle architectural corner frame */}
      <div
        aria-hidden="true"
        className="absolute inset-3 border border-sandstone/25 pointer-events-none"
      />
      <svg
        width="68"
        height="76"
        viewBox="0 0 68 76"
        fill="none"
        aria-hidden="true"
        className="text-sandstone/85 mb-3"
      >
        <path
          d="M8 72V30C8 17 34 6 34 6C34 6 60 17 60 30V72"
          stroke="currentColor"
          strokeWidth="1.4"
        />
        <path
          d="M17 72V34C17 24.5 34 16 34 16C34 16 51 24.5 51 34V72"
          stroke="currentColor"
          strokeWidth="1.1"
          strokeOpacity="0.65"
        />
        <path
          d="M25 72V39C25 32.5 34 27 34 27C34 27 43 32.5 43 39V72"
          stroke="currentColor"
          strokeWidth="1"
          strokeOpacity="0.4"
        />
        <line x1="4" y1="72" x2="64" y2="72" stroke="currentColor" strokeWidth="1.4" />
      </svg>

      <span className="text-[10px] uppercase tracking-[0.24em] text-sandstone font-semibold">
        {room.number} · {room.subtitle}
      </span>
      <p className="font-display text-2xl text-warm-ivory mt-1">
        {room.name}
      </p>
      <p className="mt-2 max-w-[260px] text-[11px] leading-relaxed text-muted-beige/80">
        {room.photoNote}
      </p>
    </div>
  );
}

/**
 * Mobile swipeable room card (86vw snap-center) rendered inside the mobile carousel.
 */
export function MobileRoomCard({ room, onSelectForBooking }) {
  return (
    <article
      id={`m-room-${room.id}`}
      className="w-[86vw] sm:w-[74vw] max-w-[420px] shrink-0 snap-center bg-warm-ivory border border-antique-bronze/25 flex flex-col justify-between overflow-hidden"
    >
      <div>
        {room.image ? (
          <div className="relative overflow-hidden bg-muted-beige/40">
            <img
              src={room.image}
              alt={room.imageAlt}
              loading="eager"
              className={`w-full ${room.aspectClass || 'aspect-[4/3]'} object-cover`}
            />
            <div className="absolute top-3 left-3 bg-deep-charcoal/90 text-sandstone px-3 py-1 text-[10px] uppercase tracking-[0.2em] font-semibold">
              {room.number} / Heritage Stay
            </div>
          </div>
        ) : (
          <ArchitecturalRoomVisual room={room} />
        )}

        <div className="p-5 space-y-4">
          <div>
            <p className="text-[10px] uppercase tracking-[0.2em] text-antique-bronze font-semibold">
              {room.number}. {room.subtitle}
            </p>
            <h3 className="font-display text-[1.65rem] text-deep-charcoal leading-tight mt-1 font-medium">
              {room.name}
            </h3>
            <p className="text-[13px] leading-relaxed text-deep-charcoal/85 mt-2">
              {room.description}
            </p>
          </div>

          <dl className="grid grid-cols-2 gap-3 py-3 border-y border-antique-bronze/20 text-xs">
            <div>
              <dt className="text-[9px] uppercase tracking-[0.18em] text-antique-bronze font-semibold">
                Bed Setup
              </dt>
              <dd className="font-medium text-deep-charcoal mt-0.5">
                {room.bedConfiguration}
              </dd>
            </div>
            <div>
              <dt className="text-[9px] uppercase tracking-[0.18em] text-antique-bronze font-semibold">
                {room.size ? 'Area' : 'Outlook'}
              </dt>
              <dd className="font-medium text-deep-charcoal mt-0.5">
                {room.size || room.viewInfo}
              </dd>
            </div>
          </dl>

          <ul className="space-y-1.5">
            {room.amenities.map((amenity) => {
              const Icon = getAmenityIcon(amenity);
              return (
                <li
                  key={amenity}
                  className="flex items-center gap-2 text-[13px] text-deep-charcoal/90"
                >
                  <Icon className="w-3.5 h-3.5 text-antique-bronze shrink-0" aria-hidden="true" />
                  <span>{amenity}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      <div className="p-5 pt-0 grid grid-cols-2 gap-2.5">
        <button
          type="button"
          onClick={() => openWhatsAppRoomEnquiry(room.name)}
          className="inline-flex items-center justify-center gap-1.5 bg-deep-charcoal hover:bg-antique-bronze text-warm-ivory text-[10px] uppercase tracking-[0.14em] font-semibold px-3 py-3.5 transition-colors cursor-pointer whitespace-nowrap"
        >
          <span>Availability</span>
          <ArrowUpRight className="w-3 h-3 text-sandstone shrink-0" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={() => onSelectForBooking(room.name)}
          className="inline-flex items-center justify-center border border-antique-bronze/40 hover:border-deep-charcoal text-deep-charcoal text-[10px] uppercase tracking-[0.14em] font-semibold px-3 py-3.5 transition-colors cursor-pointer whitespace-nowrap"
        >
          Enquire Form
        </button>
      </div>
    </article>
  );
}

export function FeaturedRoomSpread({ room, index, onSelectForBooking }) {
  const prefersReduced = useReducedMotion();
  const isReversed = index % 2 === 1;

  return (
    <motion.article
      id={`room-${room.id}`}
      initial={prefersReduced ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center py-14 border-b border-antique-bronze/20"
    >
      {/* Room Photography */}
      <div
        className={`lg:col-span-7 min-w-0 ${
          isReversed ? 'lg:order-2' : 'lg:order-1'
        }`}
      >
        <div className="relative group photo-zoom-frame overflow-hidden bg-muted-beige/40 border border-antique-bronze/20">
          <img
            src={room.image}
            alt={room.imageAlt}
            loading="lazy"
            className={`w-full ${room.aspectClass || 'aspect-[4/3]'} object-cover`}
          />
          <div className="absolute top-4 left-4 bg-deep-charcoal/90 text-sandstone px-3.5 py-1.5 text-[11px] uppercase tracking-[0.22em] font-semibold">
            {room.number} / Heritage Stay
          </div>
        </div>
      </div>

      {/* Editorial Room Details */}
      <div
        className={`lg:col-span-5 min-w-0 space-y-5 ${
          isReversed ? 'lg:order-1' : 'lg:order-2'
        }`}
      >
        <div className="space-y-2">
          <div className="flex items-baseline gap-3">
            <span className="font-display text-3xl text-antique-bronze/80 font-medium">
              {room.number}.
            </span>
            <p className="text-[11px] uppercase tracking-[0.22em] text-antique-bronze font-semibold">
              {room.subtitle}
            </p>
          </div>
          <h3 className="font-display text-3xl sm:text-4xl text-deep-charcoal leading-[1.1] font-medium">
            {room.name}
          </h3>
        </div>

        <p className="text-sm sm:text-base leading-relaxed text-deep-charcoal/85">
          {room.description}
        </p>

        {/* Key Room Specs */}
        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-4 border-y border-antique-bronze/20">
          <div>
            <dt className="text-[10px] uppercase tracking-[0.2em] text-antique-bronze font-semibold">
              Bed Configuration
            </dt>
            <dd className="text-sm font-medium text-deep-charcoal mt-1">
              {room.bedConfiguration}
            </dd>
          </div>
          {room.size && (
            <div>
              <dt className="text-[10px] uppercase tracking-[0.2em] text-antique-bronze font-semibold">
                Room Area
              </dt>
              <dd className="text-sm font-medium text-deep-charcoal mt-1">
                {room.size}
              </dd>
            </div>
          )}
          <div className={room.size ? 'sm:col-span-2' : ''}>
            <dt className="text-[10px] uppercase tracking-[0.2em] text-antique-bronze font-semibold">
              Outlook & View
            </dt>
            <dd className="text-sm font-medium text-deep-charcoal mt-1">
              {room.viewInfo}
            </dd>
          </div>
        </dl>

        {/* Amenities */}
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2.5">
          {room.amenities.map((amenity) => {
            const Icon = getAmenityIcon(amenity);
            return (
              <li
                key={amenity}
                className="flex items-center gap-2.5 text-sm text-deep-charcoal/90"
              >
                <Icon
                  className="w-4 h-4 text-antique-bronze shrink-0"
                  aria-hidden="true"
                />
                <span>{amenity}</span>
              </li>
            );
          })}
        </ul>

        {/* Actions */}
        <div className="pt-2 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => openWhatsAppRoomEnquiry(room.name)}
            className="inline-flex items-center justify-center gap-2 bg-deep-charcoal hover:bg-antique-bronze text-warm-ivory text-xs uppercase tracking-[0.18em] font-semibold px-6 py-3.5 transition-colors duration-200 cursor-pointer"
          >
            <span>Check Availability</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-sandstone" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => onSelectForBooking(room.name)}
            className="inline-flex items-center justify-center gap-2 border border-antique-bronze/40 hover:border-deep-charcoal text-deep-charcoal text-xs uppercase tracking-[0.16em] font-semibold px-5 py-3.5 transition-colors duration-200 cursor-pointer"
          >
            <span>Enquire via Form</span>
          </button>
        </div>
      </div>
    </motion.article>
  );
}

export function ArchitecturalRoomPlaque({ room, onSelectForBooking }) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.article
      id={`room-${room.id}`}
      initial={prefersReduced ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="scroll-mt-24 py-12 sm:py-14 border-b border-antique-bronze/20 last:border-b-0"
    >
      <div className="bg-warm-ivory border border-antique-bronze/25 p-8 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Left: Architectural Visual + Number, Title & Description */}
        <div className="lg:col-span-6 space-y-4">
          <div className="flex items-baseline gap-3">
            <span className="font-display text-4xl sm:text-5xl text-antique-bronze leading-none font-medium">
              {room.number}.
            </span>
            <p className="text-[11px] uppercase tracking-[0.22em] text-antique-bronze font-semibold">
              {room.subtitle}
            </p>
          </div>
          <h3 className="font-display text-3xl sm:text-4xl text-deep-charcoal leading-tight font-medium">
            {room.name}
          </h3>
          <p className="text-sm sm:text-base leading-relaxed text-deep-charcoal/85">
            {room.description}
          </p>
          <p className="flex items-center gap-2 text-xs text-antique-bronze pt-1">
            <MessageSquare className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{room.photoNote}</span>
          </p>
        </div>

        {/* Right: Specs, Amenities & Actions */}
        <div className="lg:col-span-6 space-y-6 lg:border-l lg:border-antique-bronze/20 lg:pl-10">
          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 pb-5 border-b border-antique-bronze/20">
            <div>
              <dt className="text-[10px] uppercase tracking-[0.2em] text-antique-bronze font-semibold">
                Bed Configuration
              </dt>
              <dd className="text-sm font-medium text-deep-charcoal mt-1">
                {room.bedConfiguration}
              </dd>
            </div>
            {room.size && (
              <div>
                <dt className="text-[10px] uppercase tracking-[0.2em] text-antique-bronze font-semibold">
                  Approximate Area
                </dt>
                <dd className="text-sm font-medium text-deep-charcoal mt-1">
                  {room.size}
                </dd>
              </div>
            )}
            <div className={room.size ? 'sm:col-span-2' : ''}>
              <dt className="text-[10px] uppercase tracking-[0.2em] text-antique-bronze font-semibold">
                Outlook & View
              </dt>
              <dd className="text-sm font-medium text-deep-charcoal mt-1">
                {room.viewInfo}
              </dd>
            </div>
          </dl>

          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2.5">
            {room.amenities.map((amenity) => {
              const Icon = getAmenityIcon(amenity);
              return (
                <li
                  key={amenity}
                  className="flex items-center gap-2.5 text-sm text-deep-charcoal/90"
                >
                  <Icon
                    className="w-4 h-4 text-antique-bronze shrink-0"
                    aria-hidden="true"
                  />
                  <span>{amenity}</span>
                </li>
              );
            })}
          </ul>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => openWhatsAppRoomEnquiry(room.name)}
              className="inline-flex items-center justify-center gap-2 bg-deep-charcoal hover:bg-antique-bronze text-warm-ivory text-xs uppercase tracking-[0.18em] font-semibold px-6 py-3.5 transition-colors duration-200 cursor-pointer"
            >
              <span>Check Availability</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-sandstone" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => onSelectForBooking(room.name)}
              className="inline-flex items-center justify-center gap-2 border border-antique-bronze/40 hover:border-deep-charcoal text-deep-charcoal text-xs uppercase tracking-[0.16em] font-semibold px-5 py-3.5 transition-colors duration-200 cursor-pointer"
            >
              <span>Enquire via Form</span>
            </button>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
