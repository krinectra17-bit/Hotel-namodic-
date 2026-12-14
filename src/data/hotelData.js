import fortNightPanorama from '../assets/images/fort-night-panorama.webp';
import rooftopTerraceCafe from '../assets/images/rooftop-terrace-cafe.webp';
import roomStandardJharokha from '../assets/images/room-standard-jharokha.webp';
import roomDeluxeSuite from '../assets/images/room-deluxe-suite.webp';
import roomFamilyBunks from '../assets/images/room-family-bunks.webp';
import desertCampCampfire from '../assets/images/desert-camp-campfire.webp';
import desertCampDay from '../assets/images/desert-camp-day.webp';

export const HOTEL_IMAGES = {
  fortNightPanorama,
  rooftopTerraceCafe,
  roomStandardJharokha,
  roomDeluxeSuite,
  roomFamilyBunks,
  desertCampCampfire,
  desertCampDay,
};

export const HOTEL_INFO = {
  name: 'HOTEL NOMADIC HAVELI',
  shortName: 'Nomadic Haveli',
  tagline: 'A Heritage Stay Inside Jaisalmer Fort.',
  address:
    'Fort Road, Inside Jaisalmer Fort, Near Jain Temples, Khejer Para, Manak Chowk, Amar Sagar Pol, Jaisalmer, Rajasthan 345001, India',
  whatsappDisplay: '+91 63761 39686',
  whatsappNumber: '916376139686',
  hosts: 'Hanif and Nasir',
  hostingSince: '2019',
  instagramHandle: '@hotel_nomadic_haveli_',
  instagramUrl: 'https://www.instagram.com/hotel_nomadic_haveli_/',
  socialHubUrl: 'https://linktr.ee/hotelnomadic',
  googleMapsEmbedUrl:
    'https://www.google.com/maps?q=Hotel+Nomadic+Haveli,+Fort+Road,+Inside+Jaisalmer+Fort,+Khejer+Para,+Jaisalmer,+Rajasthan+345001,+India&output=embed',
  googleMapsLinkUrl:
    'https://www.google.com/maps/search/?api=1&query=Hotel+Nomadic+Haveli+Fort+Road+Inside+Jaisalmer+Fort+Jaisalmer+Rajasthan+345001',
};

export const ROOMS = [
  {
    number: '01',
    id: 'economy-double',
    name: 'Economy Double Room',
    subtitle: 'Intimate Fort Living',
    description:
      'A thoughtful retreat inside the living fort walls, designed for independent travellers seeking peaceful rest with immediate access to our panoramic rooftop terrace and dining hall.',
    bedConfiguration: 'One double bed',
    size: null,
    viewInfo: 'Fort lane ambiance & open rooftop terrace access',
    amenities: [
      'One double bed',
      'Private bathroom',
      'Terrace and dining access',
      'Free Wi-Fi',
      'A/C and non-A/C options',
    ],
    image: null,
    imageAlt: null,
    aspectClass: 'aspect-[4/3]',
    photoNote:
      'Authentic room photographs shared directly on WhatsApp upon enquiry.',
  },
  {
    number: '02',
    id: 'standard-double',
    name: 'Standard Double Room',
    subtitle: 'Jharokha Alcove & Golden Heritage Walls',
    description:
      'Adorned with warm golden plaster, a Rajasthani hand-carved window jharokha cushioned with ethnic bolsters, and glowing stained-glass lighting for restful fort living.',
    bedConfiguration: 'One double bed',
    size: null,
    viewInfo: 'Traditional haveli window seating alcove',
    amenities: [
      'Traditional Rajasthani interiors',
      'Private bathroom',
      'Seating area',
      'Free Wi-Fi',
    ],
    image: roomStandardJharokha,
    imageAlt:
      'Standard Double Room at Hotel Nomadic Haveli featuring golden heritage walls, a cushioned Rajasthani jharokha window seating nook, double bed, and mosaic pendant lamp',
    aspectClass: 'aspect-[4/3]',
  },
  {
    number: '03',
    id: 'deluxe-double',
    name: 'Deluxe Double Room',
    subtitle: 'Arched Windows, Double & Twin Quarters',
    description:
      'Generously proportioned with both a carved wooden double bed and an extra twin bed, triple-arched sunlit windows, heritage lounge armchairs, and glowing brass lanterns.',
    bedConfiguration: 'Double or twin-bed configuration',
    size: null,
    viewInfo: 'Balcony and available views',
    amenities: [
      'Double or twin-bed configuration',
      'A/C',
      'Private bathroom',
      'Electric kettle',
      'Balcony and available views',
    ],
    image: roomDeluxeSuite,
    imageAlt:
      'Deluxe Double Room at Hotel Nomadic Haveli with carved wooden double bed and twin bed, arched triple windows with golden curtains, carved wooden armchairs, and warm glass lanterns',
    aspectClass: 'aspect-[4/3]',
  },
  {
    number: '04',
    id: 'family-room',
    name: 'Family Room',
    subtitle: 'Generous Quarters for Families & Explorers',
    description:
      'Spacious quarters built for families and small groups travelling together, pairing a carved king bed with four wooden bunk beds, arched daylight windows, and heritage lantern accents.',
    bedConfiguration: 'One king bed and four bunk beds',
    size: 'Approximately 41 sq. m.',
    viewInfo: 'Balcony with fort and city views',
    amenities: [
      'One king bed and four bunk beds',
      'Approximately 41 sq. m.',
      'Balcony',
      'Fort and city views',
      'Suitable for families and groups',
    ],
    image: roomFamilyBunks,
    imageAlt:
      'Spacious Family Room at Hotel Nomadic Haveli with one carved king bed, four blue wooden bunk beds, arched triple windows, and emerald hanging lanterns',
    aspectClass: 'aspect-[16/10]',
  },
  {
    number: '05',
    id: 'rooftop-terrace-tent',
    name: 'Rooftop Terrace Tent',
    subtitle: 'Open-Sky Sleeping Above the Fort',
    description:
      'A quintessential desert-style solo sanctuary perched on the terrace, letting you fall asleep beneath Rajasthani stars and wake to golden morning light over Jaisalmer.',
    bedConfiguration: 'Single-bed accommodation',
    size: 'Approximately 7 sq. m.',
    viewInfo: 'City and landmark views',
    amenities: [
      'Single-bed accommodation',
      'Approximately 7 sq. m.',
      'Open-air terrace experience',
      'Shared bathroom',
      'City and landmark views',
    ],
    image: null,
    imageAlt: null,
    aspectClass: 'aspect-[4/3]',
    photoNote:
      'Terrace tent setup photos shared directly on WhatsApp upon enquiry.',
  },
];

export const RESTAURANT_HIGHLIGHTS = [
  'Rooftop dining',
  'Indian cuisine',
  'Continental cuisine',
  'Vegetarian options',
  'Halal meals',
  'Breakfast',
  'Sunset terrace',
];

export const DESERT_EXPERIENCES = [
  {
    number: '01',
    title: 'CAMEL SAFARI',
    description: 'Discover the golden dunes through authentic camel rides.',
    photoVariant: 'day',
  },
  {
    number: '02',
    title: 'JEEP SAFARI',
    description: 'Explore the desert landscape with local guides.',
    photoVariant: 'day',
  },
  {
    number: '03',
    title: 'DESERT CAMPING',
    description: 'Experience an unforgettable evening under the stars.',
    photoVariant: 'campfire',
  },
  {
    number: '04',
    title: 'SUNSET EXPERIENCES',
    description: 'Witness the beauty of the Thar Desert at sunset.',
    photoVariant: 'campfire',
  },
  {
    number: '05',
    title: 'CAMPFIRE DINING',
    description: 'Enjoy authentic food and memorable evenings.',
    photoVariant: 'campfire',
  },
];

export const PROPERTY_HIGHLIGHTS = [
  {
    number: '01',
    title: 'INSIDE JAISALMER FORT',
    description: 'Stay within the historic golden sandstone fort.',
  },
  {
    number: '02',
    title: 'PANORAMIC ROOFTOP',
    description: 'Enjoy beautiful views of the city and fort.',
  },
  {
    number: '03',
    title: 'LOCAL HOSPITALITY',
    description: 'Experience genuine family-run hospitality.',
  },
  {
    number: '04',
    title: 'DESERT ADVENTURES',
    description: 'Explore the Thar Desert with local guides.',
  },
  {
    number: '05',
    title: 'COMPLIMENTARY STATION PICKUP',
    description: 'Free railway station and bus stand pickup upon prior request.',
  },
  {
    number: '06',
    title: 'AUTHENTIC HERITAGE',
    description: 'Experience traditional Rajasthani architecture.',
  },
];

export const GALLERY_CATEGORIES = [
  'All',
  'Fort & City Views',
  'Accommodation',
  'Rooftop Dining',
  'Desert Experiences',
];

export const GALLERY_ITEMS = [
  {
    id: 'fort-night-view',
    src: fortNightPanorama,
    category: 'Fort & City Views',
    title: 'Jaisalmer Fort After Dusk',
    caption:
      'Illuminated golden ramparts of Sonar Quila overlooking the glowing streets of the Golden City at night.',
    aspectClass: 'aspect-[16/9]',
    spanClass: 'md:col-span-7',
  },
  {
    id: 'rooftop-baithak-cafe',
    src: rooftopTerraceCafe,
    category: 'Rooftop Dining',
    title: 'Panoramic Rooftop Terrace',
    caption:
      'Traditional low baithak bolsters, patterned dining tables, and breezy parapet seating above Jaisalmer.',
    aspectClass: 'aspect-[16/10]',
    spanClass: 'md:col-span-5',
  },
  {
    id: 'desert-campfire-evening',
    src: desertCampCampfire,
    category: 'Desert Experiences',
    title: 'Dusk Campfire on the Dunes',
    caption:
      'Open-sky four-poster canopy bed, glowing brass lanterns, and crackling campfire in the Thar Desert.',
    aspectClass: 'aspect-[3/4]',
    spanClass: 'md:col-span-4',
  },
  {
    id: 'deluxe-arched-room',
    src: roomDeluxeSuite,
    category: 'Accommodation',
    title: 'Deluxe Double & Twin Quarters',
    caption:
      'Sunlit arched triple windows, carved wooden seating, and warm Rajasthani lantern glow.',
    aspectClass: 'aspect-[4/3]',
    spanClass: 'md:col-span-4',
  },
  {
    id: 'desert-morning-dunes',
    src: desertCampDay,
    category: 'Desert Experiences',
    title: 'Morning Tea in the Thar',
    caption:
      'Serene daytime sand dunes with woven rattan chairs, Persian rug, and draped canopy lounging.',
    aspectClass: 'aspect-[3/4]',
    spanClass: 'md:col-span-4',
  },
  {
    id: 'standard-jharokha-room',
    src: roomStandardJharokha,
    category: 'Accommodation',
    title: 'Standard Double Jharokha Nook',
    caption:
      'Carved window seating alcove with Rajasthani bolsters beside golden heritage interiors.',
    aspectClass: 'aspect-[4/3]',
    spanClass: 'md:col-span-5',
  },
  {
    id: 'family-bunk-room',
    src: roomFamilyBunks,
    category: 'Accommodation',
    title: 'Spacious Family Room',
    caption:
      'King bed and four bunk beds thoughtfully arranged for families and group journeys.',
    aspectClass: 'aspect-[16/10]',
    spanClass: 'md:col-span-7',
  },
];

export const JAISALMER_DESTINATIONS = [
  {
    zone: 'Inside the Fort',
    subtitle: 'Living heritage just steps from your doorway',
    places: [
      {
        name: 'Jain Temples',
        note: 'Exquisitely carved 12th–15th century yellow sandstone temples inside the fort.',
      },
      {
        name: 'Jaisalmer Fort Palace',
        note: 'The historic royal palace museum rising above Manak Chowk.',
      },
      {
        name: 'Cannon Point',
        note: 'Elevated fort bastion offering sweeping views over the Golden City.',
      },
    ],
  },
  {
    zone: 'Old City',
    subtitle: 'Famed merchant havelis of intricate latticework',
    places: [
      {
        name: 'Salim Singh Ki Haveli',
        note: 'Distinctive peacock-arched roof and sculpted sandstone brackets.',
      },
      {
        name: 'Patwon Ki Haveli',
        note: 'Cluster of five grand 19th-century merchant mansions in fine stonework.',
      },
      {
        name: 'Nathmal Ki Haveli',
        note: 'Twin-carved facade adorned with miniature motifs and royal stone artistry.',
      },
    ],
  },
  {
    zone: 'Nearby Experiences',
    subtitle: 'Lakes, cenotaphs, and the open Thar dunes',
    places: [
      {
        name: 'Gadisar Lake',
        note: 'Historic rainwater reservoir framed by sandstone chhatris and ghats.',
      },
      {
        name: 'Bada Bagh',
        note: 'Royal desert garden of golden stone cenotaphs against open horizons.',
      },
      {
        name: 'Kuldhara',
        note: 'Quiet abandoned sandstone village nestled in the arid plains.',
      },
      {
        name: 'Sam Sand Dunes',
        note: 'Sweeping golden dunes popular for camel rides and desert sunsets.',
      },
      {
        name: 'Khuri Desert',
        note: 'Serene, uncrowded dunes bordered by traditional mud-and-thatch hamlets.',
      },
    ],
  },
];

export const CHECK_IN_POLICIES = [
  { label: 'Front desk', value: '24 hours' },
  {
    label: 'Standard check-in',
    value: '11:00 AM onwards, subject to booking arrangements',
  },
  { label: 'Standard check-out', value: '10:00–10:30 AM' },
  { label: 'Early check-in', value: 'Subject to availability' },
  { label: 'Identification', value: 'Valid government ID required' },
  {
    label: 'Pets',
    value: 'Allowed on request, additional charges may apply',
  },
  { label: 'Room policy', value: 'Smoke-free rooms' },
];
