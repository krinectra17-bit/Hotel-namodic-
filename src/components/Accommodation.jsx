import { useState } from 'react';
import { ROOMS } from '../data/hotelData';
import { FeaturedRoomSpread, ArchitecturalRoomPlaque } from './RoomShowcase';

export default function Accommodation({ onSelectRoom }) {
  const [activeJump, setActiveJump] = useState(ROOMS[0].id);

  const handleJump = (roomId) => {
    setActiveJump(roomId);
    const el = document.getElementById(`room-${roomId}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  let photoSpreadIndex = 0;

  return (
    <section
      id="accommodation"
      className="scroll-mt-20 bg-ivory-surface text-deep-charcoal py-20 sm:py-24 lg:py-32"
    >
      <div className="editorial-container">
        {/* Editorial Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-antique-bronze/25">
          <div className="max-w-2xl space-y-4">
            <div className="flex items-center gap-3">
              <span className="inline-block w-7 h-px bg-antique-bronze" aria-hidden="true" />
              <p className="text-[11px] sm:text-xs uppercase tracking-[0.25em] text-antique-bronze font-semibold">
                Heritage Accommodation
              </p>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl lg:text-[3.35rem] leading-[1.06] text-deep-charcoal font-medium">
              Five Sanctuary Categories Carved in Golden Stone.
            </h2>
          </div>

          <p className="max-w-md text-sm sm:text-base leading-relaxed text-deep-charcoal/80">
            Every stay at Hotel Nomadic Haveli is tailored through direct conversation
            with our family. Select your preferred room category to check dates and
            best available rates directly on WhatsApp.
          </p>
        </div>

        {/* Interactive Room Quick-Index Strip */}
        <nav
          aria-label="Room category index"
          className="flex items-center gap-2 overflow-x-auto py-5 border-b border-antique-bronze/20"
        >
          {ROOMS.map((room) => {
            const isActive = activeJump === room.id;
            return (
              <button
                key={room.id}
                type="button"
                onClick={() => handleJump(room.id)}
                className={`shrink-0 inline-flex items-center gap-2.5 px-4 py-2.5 text-xs uppercase tracking-[0.16em] transition-colors duration-200 cursor-pointer border ${
                  isActive
                    ? 'bg-deep-charcoal text-warm-ivory border-deep-charcoal'
                    : 'bg-transparent text-deep-charcoal/80 border-antique-bronze/25 hover:border-deep-charcoal hover:text-deep-charcoal'
                }`}
              >
                <span className="text-sandstone font-semibold">{room.number}</span>
                <span>{room.name}</span>
              </button>
            );
          })}
        </nav>

        {/* Sequential 01 -> 05 Editorial Room Presentations */}
        <div>
          {ROOMS.map((room) => {
            if (room.image) {
              const currentIdx = photoSpreadIndex++;
              return (
                <FeaturedRoomSpread
                  key={room.id}
                  room={room}
                  index={currentIdx}
                  onSelectForBooking={onSelectRoom}
                />
              );
            }
            return (
              <ArchitecturalRoomPlaque
                key={room.id}
                room={room}
                onSelectForBooking={onSelectRoom}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
