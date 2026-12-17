import { useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { ROOMS } from '../data/hotelData';
import { FeaturedRoomSpread, MobileRoomCard } from './RoomShowcase';

export default function Accommodation({ onSelectRoom }) {
  const [activeJump, setActiveJump] = useState(ROOMS[0].id);
  const carouselRef = useRef(null);
  const prefersReduced = useReducedMotion();

  const handleJump = (roomId) => {
    setActiveJump(roomId);
    const isMobile = typeof window !== 'undefined' && window.innerWidth < 1024;
    if (isMobile) {
      const card = document.getElementById(`m-room-${roomId}`);
      if (card) {
        card.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      }
      return;
    }
    const el = document.getElementById(`room-${roomId}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleCarouselStep = (dir) => {
    const idx = ROOMS.findIndex((r) => r.id === activeJump);
    const nextIdx = (idx + dir + ROOMS.length) % ROOMS.length;
    handleJump(ROOMS[nextIdx].id);
  };

  const handleCarouselScroll = () => {
    const el = carouselRef.current;
    if (!el) return;
    const center = el.scrollLeft + el.clientWidth / 2;
    let closestId = ROOMS[0].id;
    let minDist = Infinity;
    for (const room of ROOMS) {
      const child = document.getElementById(`m-room-${room.id}`);
      if (!child) continue;
      const childCenter = child.offsetLeft + child.offsetWidth / 2;
      const dist = Math.abs(center - childCenter);
      if (dist < minDist) {
        minDist = dist;
        closestId = room.id;
      }
    }
    if (closestId !== activeJump) {
      setActiveJump(closestId);
    }
  };

  return (
    <section
      id="accommodation"
      className="scroll-mt-20 bg-ivory-surface text-deep-charcoal py-14 sm:py-22 lg:py-32"
    >
      <div className="editorial-container">
        {/* Editorial Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 sm:gap-8 pb-7 sm:pb-10 border-b border-antique-bronze/25">
          <div className="max-w-2xl space-y-3 sm:space-y-4">
            <div className="flex items-center gap-3">
              <span className="inline-block w-7 h-px bg-antique-bronze" aria-hidden="true" />
              <p className="text-[11px] sm:text-xs uppercase tracking-[0.25em] text-antique-bronze font-semibold">
                Heritage Accommodation
              </p>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl lg:text-[3.35rem] leading-[1.06] text-deep-charcoal font-medium">
              Heritage Rooms Carved in Golden Stone.
            </h2>
          </div>

          <p className="max-w-md text-sm sm:text-base leading-relaxed text-deep-charcoal/80">
            Every stay at Hotel Nomadic Haveli is tailored through direct conversation
            with our family. Select your preferred room category to check dates and
            best available rates directly on WhatsApp.
          </p>
        </div>

        {/* Interactive Room Quick-Index Strip with smooth Framer layoutId pill */}
        <div className="flex items-center justify-between gap-3 py-4 border-b border-antique-bronze/20">
          <nav
            aria-label="Room category index"
            className="flex items-center gap-2 overflow-x-auto no-scrollbar py-0.5 flex-1"
          >
            {ROOMS.map((room) => {
              const isActive = activeJump === room.id;
              return (
                <button
                  key={room.id}
                  type="button"
                  onClick={() => handleJump(room.id)}
                  className={`relative shrink-0 inline-flex items-center gap-2 px-3.5 py-2 text-[11px] sm:text-xs uppercase tracking-[0.14em] transition-colors duration-200 cursor-pointer border ${
                    isActive
                      ? 'text-warm-ivory border-deep-charcoal'
                      : 'bg-transparent text-deep-charcoal/80 border-antique-bronze/25 hover:border-deep-charcoal hover:text-deep-charcoal'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId={prefersReduced ? undefined : 'activeRoomPill'}
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className="absolute inset-0 bg-deep-charcoal z-0"
                    />
                  )}
                  <span className="relative z-10 text-sandstone font-semibold">
                    {room.number}
                  </span>
                  <span className="relative z-10">{room.name}</span>
                </button>
              );
            })}
          </nav>

          {/* Mobile Prev/Next Quick Arrows */}
          <div className="flex lg:hidden items-center gap-1.5 shrink-0">
            <motion.button
              whileTap={prefersReduced ? undefined : { scale: 0.92 }}
              type="button"
              onClick={() => handleCarouselStep(-1)}
              aria-label="Previous room category"
              className="inline-flex items-center justify-center w-9 h-9 border border-antique-bronze/35 bg-warm-ivory text-deep-charcoal hover:border-deep-charcoal cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            </motion.button>
            <motion.button
              whileTap={prefersReduced ? undefined : { scale: 0.92 }}
              type="button"
              onClick={() => handleCarouselStep(1)}
              aria-label="Next room category"
              className="inline-flex items-center justify-center w-9 h-9 border border-antique-bronze/35 bg-warm-ivory text-deep-charcoal hover:border-deep-charcoal cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </motion.button>
          </div>
        </div>

        {/* Mobile (<lg): Horizontal Edge-Peeking Snap Carousel */}
        <div className="lg:hidden pt-6">
          <div
            ref={carouselRef}
            onScroll={handleCarouselScroll}
            className="flex overflow-x-auto snap-x snap-mandatory gap-4 -mx-5 px-5 pb-3 no-scrollbar"
          >
            {ROOMS.map((room) => (
              <MobileRoomCard
                key={room.id}
                room={room}
                onSelectForBooking={onSelectRoom}
              />
            ))}
          </div>

          <div className="mt-3 flex items-center justify-center gap-2">
            {ROOMS.map((room) => (
              <button
                key={room.id}
                type="button"
                onClick={() => handleJump(room.id)}
                aria-label={`Jump to ${room.name}`}
                className={`h-1.5 w-6 transition-colors duration-200 cursor-pointer ${
                  activeJump === room.id
                    ? 'bg-antique-bronze'
                    : 'bg-antique-bronze/25 hover:bg-antique-bronze/45'
                }`}
              />
            ))}
          </div>
          <p className="mt-2 text-center text-[10px] uppercase tracking-[0.2em] text-antique-bronze font-medium">
            Swipe rooms · {ROOMS.find((r) => r.id === activeJump)?.number} of{' '}
            {String(ROOMS.length).padStart(2, '0')}
          </p>
        </div>

        {/* Desktop (lg+): Sequential Editorial Monograph */}
        <div className="hidden lg:block">
          {ROOMS.map((room, index) => (
            <FeaturedRoomSpread
              key={room.id}
              room={room}
              index={index}
              onSelectForBooking={onSelectRoom}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
