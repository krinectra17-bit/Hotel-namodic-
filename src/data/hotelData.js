import heroFortRooftop from '../assets/images/hero-rooftop-fort.webp';
import exteriorTower from '../assets/images/exterior-tower.webp';
import exteriorFacade from '../assets/images/exterior-facade.webp';
import roomStandard from '../assets/images/room-standard.webp';
import roomDeluxe from '../assets/images/room-deluxe.webp';
import roomFamily from '../assets/images/room-family.webp';
import restaurantSunset from '../assets/images/restaurant-sunset.webp';
import guestsRooftop from '../assets/images/guests-rooftop.webp';

export const HOTEL_IMAGES = {
  heroFortRooftop,
  exteriorTower,
  exteriorFacade,
  roomStandard,
  roomDeluxe,
  roomFamily,
  restaurantSunset,
  guestsRooftop,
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
    photoNote:
      'Authentic room photographs shared directly on WhatsApp upon enquiry.',
  },
  {
    number: '02',
    id: 'standard-double',
    name: 'Standard Double Room',
    subtitle: 'Hand-Cut Stone & Traditional Woodcraft',
    description:
      'Wrapped in rough-hewn golden Jaisalmer sandstone, carved wooden furnishings, and warm desert textiles, our Standard Double Room balances traditional Rajasthani character with restful comfort.',
    bedConfiguration: 'One double bed',
    size: null,
    viewInfo: 'Heritage haveli setting',
    amenities: [
      'Traditional Rajasthani interiors',
      'Private bathroom',
      'Seating area',
      'Free Wi-Fi',
    ],
    image: roomStandard,
    imageAlt:
      'Standard Double Room at Hotel Nomadic Haveli featuring rough-hewn sandstone walls, a carved wooden armchair, and a traditional Rajasthani rug',
  },
  {
    number: '03',
    id: 'deluxe-double',
    name: 'Deluxe Double Room',
    subtitle: 'Carved Jharokha Alcoves & Haveli Views',
    description:
      'Framed by twin hand-carved sandstone jharokha window seats adorned with cushioned bolsters, the Deluxe Double Room invites slow mornings overlooking historic fort stonework with modern climate comfort.',
    bedConfiguration: 'Double or twin-bed configuration',
    size: null,
    viewInfo: 'Balcony and available fort views',
    amenities: [
      'Double or twin-bed configuration',
      'A/C',
      'Private bathroom',
      'Electric kettle',
      'Balcony and available views',
    ],
    image: roomDeluxe,
    imageAlt:
      'Deluxe Double Room at Hotel Nomadic Haveli with twin carved sandstone jharokha seating alcoves, camel cushions, A/C, and tea service tray',
  },
  {
    number: '04',
    id: 'family-room',
    name: 'Family Room',
    subtitle: 'Generous Quarters for Families & Explorers',
    description:
      'Generously proportioned for families and small groups travelling together, offering dedicated sleeping quarters, natural daylight, and private balcony views across the Golden City.',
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
    image: roomFamily,
    imageAlt:
      'Spacious Family Room at Hotel Nomadic Haveli with one king bed, four bunk beds, warm lighting, and hanging lanterns',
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
  },
  {
    number: '02',
    title: 'JEEP SAFARI',
    description: 'Explore the desert landscape with local guides.',
  },
  {
    number: '03',
    title: 'DESERT CAMPING',
    description: 'Experience an unforgettable evening under the stars.',
  },
  {
    number: '04',
    title: 'SUNSET EXPERIENCES',
    description: 'Witness the beauty of the Thar Desert at sunset.',
  },
  {
    number: '05',
    title: 'CAMPFIRE DINING',
    description: 'Enjoy authentic food and memorable evenings.',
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
  'Heritage Architecture',
  'Rooftop Views',
  'Accommodation',
  'Restaurant',
  'Experiences',
];

export const GALLERY_ITEMS = [
  {
    id: 'fort-terrace-dusk',
    src: heroFortRooftop,
    category: 'Rooftop Views',
    title: 'Twilight Over Jaisalmer Fort',
    caption:
      'Carved sandstone rooftop seating overlooking the illuminated ramparts of Sonar Quila at dusk.',
    aspectClass: 'aspect-[5/4]',
    spanClass: 'md:col-span-7',
  },
  {
    id: 'jharokha-tower',
    src: exteriorTower,
    category: 'Heritage Architecture',
    title: 'Carved Sandstone Jharokha',
    caption:
      'Intricately chiseled golden limestone colonnades and overhanging stone balconies.',
    aspectClass: 'aspect-[5/4]',
    spanClass: 'md:col-span-5',
  },
  {
    id: 'deluxe-alcove',
    src: roomDeluxe,
    category: 'Accommodation',
    title: 'Deluxe Double Jharokha Suite',
    caption:
      'Twin arched sandstone window alcoves dressed with camel cushions and serene fort views.',
    aspectClass: 'aspect-[5/4]',
    spanClass: 'md:col-span-5',
  },
  {
    id: 'rooftop-sunset-dining',
    src: restaurantSunset,
    category: 'Restaurant',
    title: 'Candlelit Sunset Terrace',
    caption:
      'Golden hour dining beside carved sandstone arches above the rooftops of Jaisalmer.',
    aspectClass: 'aspect-[5/4]',
    spanClass: 'md:col-span-7',
  },
  {
    id: 'haveli-facade',
    src: exteriorFacade,
    category: 'Heritage Architecture',
    title: 'Traditional Haveli Elevation',
    caption:
      'Symmetrical triple-bay sandstone windows and sculpted balconies in warm desert sunlight.',
    aspectClass: 'aspect-[5/4]',
    spanClass: 'md:col-span-4',
  },
  {
    id: 'standard-stone-room',
    src: roomStandard,
    category: 'Accommodation',
    title: 'Sandstone Heritage Quarters',
    caption:
      'Exposed stone masonry paired with hand-carved Rajasthani seating and traditional rugs.',
    aspectClass: 'aspect-[5/4]',
    spanClass: 'md:col-span-4',
  },
  {
    id: 'guests-gathering',
    src: guestsRooftop,
    category: 'Experiences',
    title: 'Mornings & Evenings Together',
    caption:
      'Travellers sharing meals, stories, and horizon views over the Golden City.',
    aspectClass: 'aspect-[10/7]',
    spanClass: 'md:col-span-4',
  },
  {
    id: 'family-quarters',
    src: roomFamily,
    category: 'Accommodation',
    title: 'Spacious Family Quarters',
    caption:
      'King bed and four bunk beds thoughtfully arranged for families and group journeys.',
    aspectClass: 'aspect-[5/4]',
    spanClass: 'md:col-span-6',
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
