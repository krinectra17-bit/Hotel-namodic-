import { ArrowUpRight, Instagram, MapPin, Phone, ExternalLink } from 'lucide-react';
import { DESERT_EXPERIENCES, HOTEL_INFO, ROOMS } from '../data/hotelData';
import {
  openWhatsAppDesertEnquiry,
  openWhatsAppGeneralEnquiry,
  openWhatsAppRoomEnquiry,
} from '../utils/whatsapp';

export default function Footer() {
  const scrollTo = (e, id) => {
    e.preventDefault();
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <footer
      id="contact"
      className="scroll-mt-20 bg-charcoal-deep text-warm-ivory border-t border-sandstone/20 pt-14 sm:pt-20 pb-24 lg:pb-10"
    >
      <div className="editorial-container space-y-10 sm:space-y-14">
        {/* Top Masthead */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 sm:gap-8 pb-8 sm:pb-10 border-b border-sandstone/20">
          <div className="space-y-2.5">
            <h2 className="font-display text-3xl sm:text-5xl tracking-[0.06em] uppercase text-warm-ivory font-medium leading-tight">
              {HOTEL_INFO.name}
            </h2>
            <p className="text-sm sm:text-base text-sandstone tracking-[0.05em]">
              {HOTEL_INFO.tagline}
            </p>
          </div>

          <button
            type="button"
            onClick={openWhatsAppGeneralEnquiry}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-sandstone hover:bg-desert-gold text-deep-charcoal text-[11px] sm:text-xs uppercase tracking-[0.1em] sm:tracking-[0.16em] font-semibold px-4 sm:px-6 py-4 transition-colors duration-200 cursor-pointer whitespace-nowrap"
          >
            <span>WhatsApp Booking · {HOTEL_INFO.whatsappDisplay}</span>
            <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </button>
        </div>

        {/* Columns — clean 2-col pairing for Navigation & Accommodation on mobile */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 lg:gap-8">
          {/* Column 1: Location & Hosts */}
          <div className="space-y-3 sm:space-y-4">
            <h3 className="text-xs uppercase tracking-[0.22em] text-sandstone font-semibold">
              Property Address
            </h3>
            <div className="flex items-start gap-2.5 text-sm leading-relaxed text-muted-beige/90">
              <MapPin className="w-4 h-4 text-sandstone shrink-0 mt-1" aria-hidden="true" />
              <address className="not-italic">{HOTEL_INFO.address}</address>
            </div>
            <p className="text-xs text-muted-beige/75 leading-relaxed pt-1">
              Family-run hospitality hosted by {HOTEL_INFO.hosts}, welcoming guests
              since {HOTEL_INFO.hostingSince}.
            </p>
          </div>

          {/* Mobile paired Nav + Rooms OR standard desktop cols */}
          <div className="grid grid-cols-2 gap-6 sm:contents">
            {/* Column 2: Quick Navigation */}
            <div className="space-y-3 sm:space-y-4">
              <h3 className="text-xs uppercase tracking-[0.2em] text-sandstone font-semibold">
                Navigation
              </h3>
              <ul className="space-y-2.5 text-sm text-muted-beige/90">
                {[
                  { label: 'Explore Story', href: '#story' },
                  { label: 'Accommodation', href: '#accommodation' },
                  { label: 'Rooftop Dining', href: '#dining' },
                  { label: 'Desert Experiences', href: '#experiences' },
                  { label: 'Photo Gallery', href: '#gallery' },
                  { label: 'Explore Jaisalmer', href: '#explore' },
                  { label: 'Booking & Policies', href: '#booking' },
                ].map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={(e) => scrollTo(e, link.href)}
                      className="hover:text-sandstone transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Rooms & Desert */}
            <div className="space-y-6">
              <div className="space-y-3">
                <h3 className="text-xs uppercase tracking-[0.2em] text-sandstone font-semibold">
                  Accommodation
                </h3>
                <ul className="space-y-2 text-sm text-muted-beige/90">
                  {ROOMS.map((room) => (
                    <li key={room.id}>
                      <button
                        type="button"
                        onClick={() => openWhatsAppRoomEnquiry(room.name)}
                        className="text-left hover:text-sandstone transition-colors cursor-pointer"
                      >
                        {room.name}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2.5 pt-2 border-t border-sandstone/15 hidden sm:block">
                <h3 className="text-xs uppercase tracking-[0.2em] text-sandstone font-semibold">
                  Thar Experiences
                </h3>
                <ul className="space-y-2 text-sm text-muted-beige/90">
                  {DESERT_EXPERIENCES.map((exp) => (
                    <li key={exp.title}>
                      <button
                        type="button"
                        onClick={() => openWhatsAppDesertEnquiry(exp.title)}
                        className="text-left hover:text-sandstone transition-colors cursor-pointer"
                      >
                        {exp.title}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Column 4: Direct Contact & Social */}
          <div className="space-y-3 sm:space-y-4">
            <h3 className="text-xs uppercase tracking-[0.22em] text-sandstone font-semibold">
              Connect Directly
            </h3>
            <ul className="space-y-3.5 text-sm text-muted-beige/90">
              <li>
                <button
                  type="button"
                  onClick={openWhatsAppGeneralEnquiry}
                  className="inline-flex items-center gap-2.5 hover:text-sandstone transition-colors cursor-pointer"
                >
                  <Phone className="w-4 h-4 text-sandstone shrink-0" aria-hidden="true" />
                  <span>WhatsApp: {HOTEL_INFO.whatsappDisplay}</span>
                </button>
              </li>
              <li>
                <a
                  href={HOTEL_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 hover:text-sandstone transition-colors"
                >
                  <Instagram
                    className="w-4 h-4 text-sandstone shrink-0"
                    aria-hidden="true"
                  />
                  <span>Instagram: {HOTEL_INFO.instagramHandle}</span>
                </a>
              </li>
              <li>
                <a
                  href={HOTEL_INFO.socialHubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 hover:text-sandstone transition-colors"
                >
                  <ExternalLink
                    className="w-4 h-4 text-sandstone shrink-0"
                    aria-hidden="true"
                  />
                  <span>Official Social Hub (Linktree)</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-7 border-t border-sandstone/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 sm:gap-4 text-xs text-muted-beige/65">
          <p>
            © {new Date().getFullYear()} Hotel Nomadic Haveli. All rights reserved.
          </p>
          <p>Inside Jaisalmer Fort, Rajasthan 345001, India</p>
        </div>
      </div>
    </footer>
  );
}
