export const WHATSAPP_NUMBER = '916376139686';
export const WHATSAPP_DISPLAY = '+91 63761 39686';

/**
 * Builds an official wa.me URL with properly URI-encoded message text.
 */
export function buildWhatsAppUrl(message) {
  const encoded = encodeURIComponent(message.trim());
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`;
}

/**
 * Opens a pre-filled WhatsApp chat in a new browser tab safely.
 * Returns the generated URL so UI can also expose a direct fallback anchor if needed.
 */
export function openWhatsAppChat(message) {
  const url = buildWhatsAppUrl(message);
  window.open(url, '_blank', 'noopener,noreferrer');
  return url;
}

/**
 * Formats the structured reservation inquiry message specified for Hotel Nomadic Haveli.
 */
export function formatBookingEnquiryMessage({
  guestName,
  checkIn,
  checkOut,
  adults,
  children,
  roomCategory,
  additionalRequirements,
  contactPreference,
}) {
  const lines = [
    'Hello Hotel Nomadic Haveli!',
    '',
    'I would like to enquire about a reservation.',
    '',
    `Guest Name: ${guestName.trim()}`,
    `Check-in: ${checkIn}`,
    `Check-out: ${checkOut}`,
    `Adults: ${adults}`,
    `Children: ${children}`,
    `Preferred Stay: ${roomCategory}`,
    `Additional Requirements: ${
      additionalRequirements && additionalRequirements.trim()
        ? additionalRequirements.trim()
        : 'None specified'
    }`,
  ];

  if (contactPreference && contactPreference.trim()) {
    lines.push(`Contact Preference: ${contactPreference.trim()}`);
  }

  lines.push(
    '',
    'Please share availability, room details and the best available pricing.',
    '',
    'Thank you!'
  );

  return lines.join('\n');
}

export function openWhatsAppBookingEnquiry(formData) {
  const message = formatBookingEnquiryMessage(formData);
  return openWhatsAppChat(message);
}

export function buildRoomEnquiryMessage(roomName) {
  return [
    'Hello Hotel Nomadic Haveli!',
    '',
    `I would like to check availability for the ${roomName}.`,
    'Could you please share room details, available dates, and the best available pricing?',
    '',
    'Thank you!',
  ].join('\n');
}

export function openWhatsAppRoomEnquiry(roomName) {
  return openWhatsAppChat(buildRoomEnquiryMessage(roomName));
}

export function buildDiningEnquiryMessage() {
  return [
    'Hello Hotel Nomadic Haveli!',
    '',
    'I would like to enquire about dining at your Rooftop Restaurant inside Jaisalmer Fort.',
    'Please let me know about sunset terrace seating and dining timings.',
    '',
    'Thank you!',
  ].join('\n');
}

export function openWhatsAppDiningEnquiry() {
  return openWhatsAppChat(buildDiningEnquiryMessage());
}

export function buildDesertEnquiryMessage(experienceName) {
  const topic = experienceName
    ? `the ${experienceName} in the Thar Desert`
    : 'Thar Desert Safari & Experiences';

  return [
    'Hello Hotel Nomadic Haveli!',
    '',
    `I would like to plan ${topic} with your local guides.`,
    'Please share details and how we can arrange this during our visit to Jaisalmer.',
    '',
    'Thank you!',
  ].join('\n');
}

export function openWhatsAppDesertEnquiry(experienceName) {
  return openWhatsAppChat(buildDesertEnquiryMessage(experienceName));
}

export function buildGeneralEnquiryMessage() {
  return [
    'Hello Hotel Nomadic Haveli!',
    '',
    'I am exploring a stay inside Jaisalmer Fort and would love to enquire about rooms, rooftop dining, or desert experiences.',
    '',
    'Thank you!',
  ].join('\n');
}

export function openWhatsAppGeneralEnquiry() {
  return openWhatsAppChat(buildGeneralEnquiryMessage());
}
