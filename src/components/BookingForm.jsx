import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  Clock,
  Info,
  MessageCircle,
  Minus,
  Plus,
  Users,
} from 'lucide-react';
import { CHECK_IN_POLICIES, HOTEL_INFO, ROOMS } from '../data/hotelData';
import {
  buildWhatsAppUrl,
  formatBookingEnquiryMessage,
  openWhatsAppBookingEnquiry,
} from '../utils/whatsapp';

function getLocalDateString(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export default function BookingForm({ selectedRoom }) {
  const prefersReduced = useReducedMotion();
  const todayStr = getLocalDateString();

  const [formData, setFormData] = useState({
    guestName: '',
    checkIn: '',
    checkOut: '',
    adults: 2,
    children: 0,
    roomCategory: ROOMS[1]?.name || ROOMS[0].name, // Deluxe Double Room default
    additionalRequirements: '',
    contactPreference: '',
  });

  const [errors, setErrors] = useState({});
  const [submittedUrl, setSubmittedUrl] = useState('');
  const [showPreview, setShowPreview] = useState(false);

  useEffect(() => {
    if (selectedRoom) {
      setFormData((prev) => ({
        ...prev,
        roomCategory: selectedRoom,
      }));
    }
  }, [selectedRoom]);

  const handleFieldChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
    if (submittedUrl) setSubmittedUrl('');
  };

  const stepCount = (field, delta, min, max) => {
    const current = Number(formData[field]) || 0;
    const next = Math.min(max, Math.max(min, current + delta));
    handleFieldChange(field, next);
  };

  const validate = () => {
    const nextErrors = {};
    const currentToday = getLocalDateString();

    if (!formData.guestName.trim()) {
      nextErrors.guestName = 'Please enter your name.';
    }

    if (!formData.checkIn) {
      nextErrors.checkIn = 'Please choose a check-in date.';
    } else if (formData.checkIn < currentToday) {
      nextErrors.checkIn = 'Check-in date cannot be in the past.';
    }

    if (!formData.checkOut) {
      nextErrors.checkOut = 'Please choose a check-out date.';
    } else if (formData.checkIn && formData.checkOut <= formData.checkIn) {
      nextErrors.checkOut = 'Check-out date must be after check-in date.';
    }

    const adultsNum = Number(formData.adults);
    const childrenNum = Number(formData.children);

    if (!Number.isInteger(adultsNum) || adultsNum < 1 || adultsNum > 20) {
      nextErrors.adults = 'Please enter at least 1 adult (up to 20).';
    }

    if (!Number.isInteger(childrenNum) || childrenNum < 0 || childrenNum > 15) {
      nextErrors.children = 'Children count must be 0 or greater.';
    }

    if (!formData.roomCategory) {
      nextErrors.roomCategory = 'Please select a preferred accommodation.';
    }

    return nextErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const message = formatBookingEnquiryMessage(formData);
    const url = buildWhatsAppUrl(message);
    openWhatsAppBookingEnquiry(formData);
    setSubmittedUrl(url);
  };

  const previewText = formatBookingEnquiryMessage({
    ...formData,
    guestName: formData.guestName || '[Your Name]',
    checkIn: formData.checkIn || '[Check-in Date]',
    checkOut: formData.checkOut || '[Check-out Date]',
  });

  // Compute stay nights cleanly from chosen dates (informational only, no pricing)
  let stayNights = 0;
  if (formData.checkIn && formData.checkOut && formData.checkOut > formData.checkIn) {
    const startMs = new Date(`${formData.checkIn}T00:00:00`).getTime();
    const endMs = new Date(`${formData.checkOut}T00:00:00`).getTime();
    stayNights = Math.round((endMs - startMs) / (1000 * 60 * 60 * 24));
  }

  return (
    <section
      id="booking"
      className="scroll-mt-20 bg-warm-ivory text-deep-charcoal py-14 sm:py-22 lg:py-32"
    >
      <div className="editorial-container space-y-10 sm:space-y-14">
        {/* Mobile Header (shown cleanly above the booking form on mobile) */}
        <div className="lg:hidden space-y-3">
          <div className="flex items-center gap-3">
            <span className="inline-block w-7 h-px bg-antique-bronze" aria-hidden="true" />
            <p className="text-[11px] uppercase tracking-[0.25em] text-antique-bronze font-semibold">
              Direct Reservations
            </p>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl leading-[1.08] text-deep-charcoal font-medium">
            Enquire Directly With Our Family.
          </h2>
          <p className="text-sm leading-relaxed text-deep-charcoal/85">
            Confirm availability and best direct pricing personally with Hanif & Nasir
            on WhatsApp ({HOTEL_INFO.whatsappDisplay}).
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-14 items-start">
          {/* Custom WhatsApp Booking Form — FIRST on mobile, RIGHT on desktop */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="order-1 lg:order-2 lg:col-span-7 min-w-0 bg-ivory-surface border border-antique-bronze/35 shadow-[0_24px_56px_-28px_rgba(33,29,25,0.22)] p-5 sm:p-10 relative"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-5 mb-6 border-b border-antique-bronze/20">
              <div>
                <p className="text-[11px] uppercase tracking-[0.22em] text-antique-bronze font-semibold">
                  WhatsApp Reservation Request
                </p>
                <h3 className="font-display text-2xl sm:text-3xl text-deep-charcoal mt-1 font-medium">
                  Prepare Your Stay Enquiry
                </h3>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {stayNights > 0 && (
                  <span className="bg-deep-charcoal text-sandstone text-[11px] uppercase tracking-[0.16em] font-semibold px-3 py-1">
                    {stayNights} {stayNights === 1 ? 'Night' : 'Nights'}
                  </span>
                )}
                <span className="inline-flex items-center gap-1.5 text-xs text-antique-bronze font-medium">
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Direct to {HOTEL_INFO.whatsappDisplay}</span>
                </span>
              </div>
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-5 sm:space-y-6">
              {/* 1. Guest Name */}
              <div>
                <label
                  htmlFor="booking-guest-name"
                  className="block text-xs uppercase tracking-[0.16em] text-deep-charcoal font-semibold mb-2"
                >
                  Guest Name <span className="text-antique-bronze">*</span>
                </label>
                <input
                  id="booking-guest-name"
                  name="guestName"
                  type="text"
                  required
                  value={formData.guestName}
                  onChange={(e) => handleFieldChange('guestName', e.target.value)}
                  placeholder="Enter your full name"
                  aria-invalid={Boolean(errors.guestName)}
                  aria-describedby={errors.guestName ? 'err-guest-name' : undefined}
                  className="w-full bg-warm-ivory border border-antique-bronze/35 focus:border-deep-charcoal px-4 py-3.5 text-sm text-deep-charcoal placeholder:text-deep-charcoal/45"
                />
                {errors.guestName && (
                  <p
                    id="err-guest-name"
                    role="alert"
                    className="mt-1.5 text-xs text-[#9E2A2B] font-medium"
                  >
                    {errors.guestName}
                  </p>
                )}
              </div>

              {/* 2 & 3. Check-in & Check-out Dates */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                <div>
                  <label
                    htmlFor="booking-checkin"
                    className="flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-deep-charcoal font-semibold mb-2"
                  >
                    <Calendar className="w-3.5 h-3.5 text-antique-bronze" aria-hidden="true" />
                    <span>
                      Check-in Date <span className="text-antique-bronze">*</span>
                    </span>
                  </label>
                  <input
                    id="booking-checkin"
                    name="checkIn"
                    type="date"
                    min={todayStr}
                    required
                    value={formData.checkIn}
                    onChange={(e) => handleFieldChange('checkIn', e.target.value)}
                    aria-invalid={Boolean(errors.checkIn)}
                    aria-describedby={errors.checkIn ? 'err-checkin' : undefined}
                    className="w-full bg-warm-ivory border border-antique-bronze/35 focus:border-deep-charcoal px-4 py-3.5 text-sm text-deep-charcoal"
                  />
                  {errors.checkIn && (
                    <p
                      id="err-checkin"
                      role="alert"
                      className="mt-1.5 text-xs text-[#9E2A2B] font-medium"
                    >
                      {errors.checkIn}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="booking-checkout"
                    className="flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-deep-charcoal font-semibold mb-2"
                  >
                    <Calendar className="w-3.5 h-3.5 text-antique-bronze" aria-hidden="true" />
                    <span>
                      Check-out Date <span className="text-antique-bronze">*</span>
                    </span>
                  </label>
                  <input
                    id="booking-checkout"
                    name="checkOut"
                    type="date"
                    min={formData.checkIn || todayStr}
                    required
                    value={formData.checkOut}
                    onChange={(e) => handleFieldChange('checkOut', e.target.value)}
                    aria-invalid={Boolean(errors.checkOut)}
                    aria-describedby={errors.checkOut ? 'err-checkout' : undefined}
                    className="w-full bg-warm-ivory border border-antique-bronze/35 focus:border-deep-charcoal px-4 py-3.5 text-sm text-deep-charcoal"
                  />
                  {errors.checkOut && (
                    <p
                      id="err-checkout"
                      role="alert"
                      className="mt-1.5 text-xs text-[#9E2A2B] font-medium"
                    >
                      {errors.checkOut}
                    </p>
                  )}
                </div>
              </div>

              {/* 4 & 5. Adults & Children with Touch Steppers */}
              <div className="grid grid-cols-2 gap-4 sm:gap-5">
                <div>
                  <label
                    htmlFor="booking-adults"
                    className="flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] text-deep-charcoal font-semibold mb-2"
                  >
                    <Users className="w-3.5 h-3.5 text-antique-bronze" aria-hidden="true" />
                    <span>
                      Adults <span className="text-antique-bronze">*</span>
                    </span>
                  </label>
                  <div className="flex items-stretch bg-warm-ivory border border-antique-bronze/35">
                    <button
                      type="button"
                      onClick={() => stepCount('adults', -1, 1, 20)}
                      aria-label="Decrease adults"
                      className="w-11 flex items-center justify-center text-deep-charcoal hover:bg-muted-beige/50 transition-colors cursor-pointer"
                    >
                      <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                    <input
                      id="booking-adults"
                      name="adults"
                      type="number"
                      min={1}
                      max={20}
                      required
                      value={formData.adults}
                      onChange={(e) =>
                        handleFieldChange(
                          'adults',
                          e.target.value === '' ? '' : parseInt(e.target.value, 10)
                        )
                      }
                      aria-invalid={Boolean(errors.adults)}
                      aria-describedby={errors.adults ? 'err-adults' : undefined}
                      className="w-full text-center bg-transparent py-3 text-sm font-medium text-deep-charcoal focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => stepCount('adults', 1, 1, 20)}
                      aria-label="Increase adults"
                      className="w-11 flex items-center justify-center text-deep-charcoal hover:bg-muted-beige/50 transition-colors cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                  {errors.adults && (
                    <p
                      id="err-adults"
                      role="alert"
                      className="mt-1.5 text-xs text-[#9E2A2B] font-medium"
                    >
                      {errors.adults}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="booking-children"
                    className="flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] text-deep-charcoal font-semibold mb-2"
                  >
                    <Users className="w-3.5 h-3.5 text-antique-bronze" aria-hidden="true" />
                    <span>Children</span>
                  </label>
                  <div className="flex items-stretch bg-warm-ivory border border-antique-bronze/35">
                    <button
                      type="button"
                      onClick={() => stepCount('children', -1, 0, 15)}
                      aria-label="Decrease children"
                      className="w-11 flex items-center justify-center text-deep-charcoal hover:bg-muted-beige/50 transition-colors cursor-pointer"
                    >
                      <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                    <input
                      id="booking-children"
                      name="children"
                      type="number"
                      min={0}
                      max={15}
                      value={formData.children}
                      onChange={(e) =>
                        handleFieldChange(
                          'children',
                          e.target.value === '' ? 0 : parseInt(e.target.value, 10)
                        )
                      }
                      aria-invalid={Boolean(errors.children)}
                      aria-describedby={errors.children ? 'err-children' : undefined}
                      className="w-full text-center bg-transparent py-3 text-sm font-medium text-deep-charcoal focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => stepCount('children', 1, 0, 15)}
                      aria-label="Increase children"
                      className="w-11 flex items-center justify-center text-deep-charcoal hover:bg-muted-beige/50 transition-colors cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                  {errors.children && (
                    <p
                      id="err-children"
                      role="alert"
                      className="mt-1.5 text-xs text-[#9E2A2B] font-medium"
                    >
                      {errors.children}
                    </p>
                  )}
                </div>
              </div>

              {/* 6 & 8. Preferred Accommodation & Contact Preference */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                <div>
                  <label
                    htmlFor="booking-room"
                    className="block text-xs uppercase tracking-[0.16em] text-deep-charcoal font-semibold mb-2"
                  >
                    Preferred Accommodation{' '}
                    <span className="text-antique-bronze">*</span>
                  </label>
                  <select
                    id="booking-room"
                    name="roomCategory"
                    value={formData.roomCategory}
                    onChange={(e) => handleFieldChange('roomCategory', e.target.value)}
                    aria-invalid={Boolean(errors.roomCategory)}
                    className="w-full bg-warm-ivory border border-antique-bronze/35 focus:border-deep-charcoal px-4 py-3.5 text-sm text-deep-charcoal cursor-pointer"
                  >
                    {ROOMS.map((room) => (
                      <option key={room.id} value={room.name}>
                        {room.number}. {room.name}
                      </option>
                    ))}
                    <option value="Flexible — Need Recommendation">
                      Flexible — Recommend Best Fit
                    </option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="booking-contact-pref"
                    className="block text-xs uppercase tracking-[0.16em] text-deep-charcoal font-semibold mb-2"
                  >
                    Contact Preference{' '}
                    <span className="text-deep-charcoal/50 font-normal lowercase">
                      (optional)
                    </span>
                  </label>
                  <select
                    id="booking-contact-pref"
                    name="contactPreference"
                    value={formData.contactPreference}
                    onChange={(e) =>
                      handleFieldChange('contactPreference', e.target.value)
                    }
                    className="w-full bg-warm-ivory border border-antique-bronze/35 focus:border-deep-charcoal px-4 py-3.5 text-sm text-deep-charcoal cursor-pointer"
                  >
                    <option value="">WhatsApp Chat (Default)</option>
                    <option value="WhatsApp Chat">WhatsApp Chat</option>
                    <option value="WhatsApp Call">WhatsApp Voice Call</option>
                    <option value="Either Chat or Call">Either Chat or Call</option>
                  </select>
                </div>
              </div>

              {/* 7. Additional Requirements */}
              <div>
                <label
                  htmlFor="booking-requirements"
                  className="block text-xs uppercase tracking-[0.16em] text-deep-charcoal font-semibold mb-2"
                >
                  Additional Requirements{' '}
                  <span className="text-deep-charcoal/50 font-normal lowercase">
                    (optional)
                  </span>
                </label>
                <textarea
                  id="booking-requirements"
                  name="additionalRequirements"
                  rows={3}
                  value={formData.additionalRequirements}
                  onChange={(e) =>
                    handleFieldChange('additionalRequirements', e.target.value)
                  }
                  placeholder="Share A/C or non-A/C preference, free railway/bus pickup request, early arrival, pet request, or Thar Desert safari interest..."
                  className="w-full bg-warm-ivory border border-antique-bronze/35 focus:border-deep-charcoal px-4 py-3.5 text-sm text-deep-charcoal placeholder:text-deep-charcoal/45 resize-y"
                />
              </div>

              {/* Message Preview Toggle */}
              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => setShowPreview((p) => !p)}
                  className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] text-antique-bronze hover:text-deep-charcoal font-semibold cursor-pointer py-1"
                >
                  <Info className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>
                    {showPreview
                      ? 'Hide WhatsApp Message Preview'
                      : 'Preview Formatted WhatsApp Message'}
                  </span>
                </button>

                {showPreview && (
                  <pre className="mt-3 p-4 bg-warm-ivory border border-antique-bronze/25 text-xs leading-relaxed text-deep-charcoal/85 whitespace-pre-wrap font-body">
                    {previewText}
                  </pre>
                )}
              </div>

              {/* Submit Button */}
              <div className="pt-2 space-y-4">
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2.5 bg-deep-charcoal hover:bg-antique-bronze text-warm-ivory text-xs sm:text-sm uppercase tracking-[0.18em] font-semibold py-4 px-6 transition-colors duration-200 cursor-pointer"
                >
                  <span>Submit Booking Enquiry</span>
                  <ArrowUpRight className="w-4 h-4 text-sandstone" aria-hidden="true" />
                </button>

                {submittedUrl && (
                  <div
                    role="status"
                    className="p-4 bg-warm-ivory border border-sandstone text-sm text-deep-charcoal flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="w-5 h-5 text-antique-bronze shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>
                        Your enquiry message has been prepared for WhatsApp. If a new tab
                        did not open automatically, use the direct link.
                      </span>
                    </div>
                    <a
                      href={submittedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="shrink-0 inline-flex items-center justify-center gap-1.5 bg-sandstone text-deep-charcoal text-xs uppercase tracking-[0.16em] font-semibold px-4 py-2.5 hover:bg-desert-gold transition-colors"
                    >
                      <span>Open WhatsApp</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                )}
              </div>
            </form>
          </motion.div>

          {/* Left Desktop / Second Mobile Column: Narrative & Check-in Policies */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="order-2 lg:order-1 lg:col-span-5 space-y-8 min-w-0"
          >
            <div className="hidden lg:block space-y-4">
              <div className="flex items-center gap-3">
                <span className="inline-block w-7 h-px bg-antique-bronze" aria-hidden="true" />
                <p className="text-[11px] sm:text-xs uppercase tracking-[0.25em] text-antique-bronze font-semibold">
                  Direct Reservations
                </p>
              </div>
              <h2 className="font-display text-3xl sm:text-5xl leading-[1.08] text-deep-charcoal font-medium">
                Enquire Directly With Our Family.
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-deep-charcoal/85">
                Every stay at Hotel Nomadic Haveli is confirmed personally by Hanif
                and Nasir via WhatsApp ({HOTEL_INFO.whatsappDisplay}). Share your
                preferred dates and room category to receive live availability,
                room details, and the best direct pricing.
              </p>
            </div>

            {/* Check-In Information Section */}
            <div
              id="checkin-info"
              className="bg-ivory-surface border border-antique-bronze/25 p-5 sm:p-8 space-y-4 sm:space-y-5"
            >
              <div className="flex items-center gap-2.5 border-b border-antique-bronze/20 pb-3.5">
                <Clock className="w-4 h-4 text-antique-bronze shrink-0" aria-hidden="true" />
                <h3 className="text-xs uppercase tracking-[0.2em] text-deep-charcoal font-semibold">
                  Check-In Information & House Notes
                </h3>
              </div>

              <dl className="divide-y divide-antique-bronze/15">
                {CHECK_IN_POLICIES.map((policy) => (
                  <div
                    key={policy.label}
                    className="py-3 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-0.5 sm:gap-4"
                  >
                    <dt className="text-[11px] uppercase tracking-[0.14em] text-antique-bronze font-semibold shrink-0">
                      {policy.label}
                    </dt>
                    <dd className="text-sm text-deep-charcoal/90 sm:text-right">
                      {policy.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
