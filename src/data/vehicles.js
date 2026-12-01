// CJ Car Rentals fleet.
//
// Every vehicle below is verified from CJ Car Rentals' own posts on its official Facebook page
// (facebook.com/cjcarrentalsiligan: posts, Photos and Reels, reviewed December 2026) and/or its
// original website (cjcarrentals.com). See README.md for the full inventory and evidence.
//
// Rates: only the starting rates published on the original website are shown (per day, fuel not
// included). Vehicles without a published rate show "Contact for Rates" (rate: null).
// Specs: only verified values are shown. transmission: null means it was not stated by CJ.
//
// Photos: CJ Car Rentals' own photographs (Facebook or original website), cropped in
// scripts/optimize-images.mjs. Source posts are listed under `source`.

export const categories = [
  { id: 'sedan', label: 'Sedan', plural: 'Sedans' },
  { id: 'suv', label: 'SUV', plural: 'SUVs' },
  { id: 'mpv', label: 'MPV', plural: 'MPVs' },
  { id: 'pickup', label: 'Pickup', plural: 'Pickup Trucks' },
  { id: 'van', label: 'Van', plural: 'Vans' },
];

const fb = (n) => `https://www.facebook.com/reel/${n}/`;
const fbPhoto = (id) => `https://www.facebook.com/photo.php?fbid=${id}`;
const photo = (src, alt, w = 1024, h = 683) => ({ src, w, h, alt });

export const vehicles = [
  /* ---------------- Sedans ---------------- */
  {
    slug: 'toyota-vios-sedan',
    name: 'Toyota Vios XLE',
    type: 'Sedan',
    category: 'sedan',
    color: 'Red',
    rate: 1500,
    seats: 5,
    transmission: 'Automatic',
    summary:
      'The go-to sedan for a smooth, worry-free drive around Iligan City. Fuel efficient and easy to park, it suits city trips, business travel and casual rides.',
    why: [
      'Compact and easy to maneuver in city traffic',
      'Excellent fuel efficiency for budget-friendly trips',
      'Comfortable cabin for everyday travel',
      'Stylish yet practical design trusted by Filipinos',
    ],
    features: [
      'Automatic transmission',
      'Air-conditioning',
      'Touchscreen infotainment with Bluetooth',
      'Spacious trunk for luggage',
      'Airbags, ABS and rear sensors',
    ],
    idealFor: ['Daily city driving', 'Business meetings and client visits', 'Solo or couple travelers', 'Small families on short trips'],
    photos: [photo('fleet-toyota-vios-xle-red', 'Red Toyota Vios XLE from the CJ Car Rentals fleet')],
    source: { label: 'Facebook reels "Toyota Vios Red" and "Vios XLE" posts', url: fb('1576635324475280') },
  },
  {
    slug: 'toyota-vios-mica-sedan',
    name: 'Toyota Vios',
    type: 'Sedan',
    category: 'sedan',
    color: 'Dark mica',
    rate: null,
    seats: 5,
    transmission: null,
    summary:
      'Simple, clean and ready for the road. A practical sedan for everyday trips, business errands, airport transfers or out-of-town travel.',
    why: [],
    features: [],
    idealFor: ['Everyday trips around Iligan City', 'Business errands', 'Airport transfers', 'Out-of-town travel'],
    photos: [photo('fleet-toyota-vios-mica', 'Dark mica Toyota Vios from the CJ Car Rentals fleet')],
    source: { label: 'Facebook reel "Toyota Vios Mica"', url: fb('1441709547292181') },
  },
  {
    slug: 'mitsubishi-mirage-g4-sedan',
    name: 'Mitsubishi Mirage G4',
    type: 'Sedan',
    category: 'sedan',
    color: 'White',
    rate: null,
    seats: 5,
    transmission: null,
    summary: 'A compact sedan from the CJ Car Rentals fleet for city driving, errands and everyday travel around Iligan.',
    why: [],
    features: [],
    idealFor: ['City driving and errands', 'Solo or couple travelers', 'Everyday travel'],
    photos: [photo('fleet-mitsubishi-mirage-g4-white', 'White Mitsubishi Mirage G4 sedan from the CJ Car Rentals fleet')],
    source: { label: 'Facebook reel "Mitsubishi Mirage G4"', url: fb('2115720262409060') },
  },

  /* ---------------- SUVs ---------------- */
  {
    slug: 'toyota-rush-suv',
    name: 'Toyota Rush',
    type: 'SUV',
    category: 'suv',
    color: 'White',
    rate: null,
    seats: 7,
    transmission: 'Automatic',
    summary: 'A seven-seat SUV with an automatic transmission, for families and small groups who want the space and ride height of an SUV.',
    why: [],
    features: ['Automatic transmission', 'Seats 7'],
    idealFor: ['Family trips', 'Small group travel', 'Out-of-town drives'],
    photos: [photo('fleet-toyota-rush-white', 'White Toyota Rush SUV from the CJ Car Rentals fleet')],
    source: { label: 'Facebook reel "Toyota Rush A/T (7 Seaters) FOR RENT"', url: 'https://www.facebook.com/cjcarrentalsiligan/reels' },
  },
  {
    slug: 'toyota-fortuner-suv',
    name: 'Toyota Fortuner',
    type: 'SUV',
    category: 'suv',
    color: 'White',
    rate: null,
    seats: 7,
    transmission: null,
    summary: 'A full-size SUV for long drives, out-of-town trips and travel that calls for extra space and road presence.',
    why: [],
    features: [],
    idealFor: ['Out-of-town and provincial trips', 'Family travel', 'Business travel'],
    photos: [photo('fleet-toyota-fortuner-white', 'White Toyota Fortuner in the CJ Car Rentals fleet line-up', 600, 400)],
    source: { label: 'CJ fleet line-up photo (original website), Facebook fleet graphic and car wash reel', url: 'https://www.facebook.com/cjcarrentalsiligan/reels' },
  },

  /* ---------------- MPVs ---------------- */
  {
    slug: 'mitsubishi-xpander-mpv',
    name: 'Mitsubishi Xpander',
    type: 'MPV',
    category: 'mpv',
    color: 'White',
    rate: 2200,
    seats: 7,
    transmission: 'Automatic',
    summary:
      'A blend of style, comfort and practicality, with seating for seven. Designed for family trips, group travel and business journeys around Iligan City and beyond.',
    why: [
      'Stylish yet practical for everyday or long-distance travel',
      'Comfortable ride with flexible seating arrangements',
      'Reliable performance and fuel efficiency',
      'A good balance of affordability and space',
    ],
    features: [
      'Automatic transmission',
      '7-seater cabin with foldable seats',
      'Air-conditioning with rear vents',
      'Touchscreen infotainment with Bluetooth',
      'Airbags, ABS and stability assist',
    ],
    idealFor: [
      'Family road trips and weekend getaways',
      'Airport transfers and business travel',
      'Group trips around Iligan City and Northern Mindanao',
      'Comfort and space without sacrificing fuel efficiency',
    ],
    photos: [
      photo('fleet-mitsubishi-xpander-white', 'White Mitsubishi Xpander from the CJ Car Rentals fleet'),
      { src: 'handover-mitsubishi-xpander', w: 1024, h: 759, alt: 'White Mitsubishi Xpander from the CJ Car Rentals fleet at vehicle handover' },
    ],
    source: { label: 'Facebook reel "MPV units" and Xpander posts; handover photo on original website', url: fb('1977521039578733') },
  },
  {
    slug: 'nissan-livina-mpv',
    name: 'Nissan Livina',
    type: 'MPV',
    category: 'mpv',
    color: 'Red',
    rate: 2200,
    seats: 7,
    transmission: 'Automatic',
    summary:
      'Comfort, efficiency and versatility for families or groups who need reliable transportation in Iligan City and nearby destinations.',
    why: [
      'Modern design with excellent fuel efficiency',
      'Comfortable seating for long drives',
      'Spacious cabin with a flexible seating layout',
      'Smooth handling for city and out-of-town travel',
    ],
    features: [
      'Automatic transmission',
      '7-seater interior',
      'Dual air-conditioning with rear vents',
      'Infotainment with Bluetooth',
      'Airbags, ABS and rear parking sensors',
    ],
    idealFor: [
      'Family outings and weekend getaways',
      'Small groups exploring Iligan City and Northern Mindanao',
      'Corporate trips and business travel',
      'Comfort and reliability on a budget',
    ],
    photos: [photo('fleet-nissan-livina-red', 'Red Nissan Livina from the CJ Car Rentals fleet')],
    source: { label: 'Facebook reels "CJ Car Rentals Nissan Livina" and Livina promo post', url: fb('1702890627967674') },
  },
  {
    slug: 'toyota-avanza-mpv',
    name: 'Toyota Avanza G',
    type: 'MPV',
    category: 'mpv',
    color: 'Red',
    rate: 2700,
    seats: 7,
    transmission: 'Automatic (CVT)',
    summary:
      'A trusted family vehicle offering space, reliability and fuel efficiency. Comfortable and practical for group travel in Iligan City.',
    why: [
      'Reliable Toyota performance for worry-free driving',
      'Spacious seating for family and group trips',
      'Easy to maneuver on city streets and highways',
      'Versatile option for any travel need',
    ],
    features: [
      'CVT automatic transmission',
      '1.5L Dual VVT-i engine (106 PS)',
      '7-seater flexible interior',
      'Dual air-conditioning with rear vents',
      'Infotainment with Bluetooth and USB',
    ],
    idealFor: ['Family vacations and weekend trips', 'Business or corporate group travel', 'Airport transfers and city tours', 'Long or short trips'],
    photos: [photo('fleet-toyota-avanza-g-red', 'Red Toyota Avanza G from the CJ Car Rentals fleet')],
    source: { label: 'Facebook reels "Toyota Avanza G" (caption: 1.5L Dual VVT-i, CVT, 7-seater)', url: fb('1710965756642311') },
  },
  {
    slug: 'mg-g50-plus-mpv',
    name: 'MG G50 Plus',
    type: 'MPV',
    category: 'mpv',
    color: 'Black',
    rate: null,
    seats: 7,
    seatsText: '7 to 8 passengers',
    transmission: 'Automatic',
    summary:
      'Designed to give you and your group a smooth, comfortable and enjoyable ride. More space, more comfort, more memories.',
    why: ['Spacious interior for families, barkadas and groups', 'Plenty of legroom and luggage space'],
    features: ['Automatic transmission', '7 to 8-seater', 'Powerful air-conditioning', 'Advanced safety features'],
    idealFor: ['Family and barkada trips', 'Group travel', 'Airport transfers and business trips'],
    photos: [
      photo('fleet-mg-g50-plus-black-2', 'Black MG G50 Plus MPV from the CJ Car Rentals fleet'),
      photo('fleet-mg-g50-plus-black', 'Front view of the black MG G50 Plus from the CJ Car Rentals fleet'),
      photo('fleet-mg-g50-plus-interior', 'Dashboard and cabin of the CJ Car Rentals MG G50 Plus'),
    ],
    source: { label: 'Facebook reel "MG G50 Plus MPV Automatic", MG G50 Plus promo and photo set', url: fbPhoto('1635816378548663') },
  },

  /* ---------------- Pickup trucks ---------------- */
  {
    slug: 'mitsubishi-triton-pickup',
    name: 'Mitsubishi Triton GLS',
    type: 'Pickup',
    category: 'pickup',
    color: 'White',
    rate: 2500,
    seats: 5,
    transmission: 'Automatic',
    summary:
      'Strength, reliability and comfort for city driving and out-of-town adventures. Built tough for any road, with power and safety for every journey.',
    why: [
      'Strong, durable build for long trips and heavy-duty use',
      'Spacious cabin with modern comfort features',
      'Suited to business, family or leisure travel',
      'Reliable on city streets and rough roads',
    ],
    features: ['Automatic transmission', '2WD', 'Air-conditioned cabin', 'Generous legroom and cargo space', 'ABS, airbags and stability control'],
    idealFor: [
      'Out-of-town trips and provincial travel',
      'Business and cargo transport',
      'Family or group adventures (5 passengers max)',
      'Anyone needing a tough, reliable vehicle',
    ],
    photos: [
      photo('fleet-mitsubishi-triton-white', 'White Mitsubishi Triton GLS pickup from the CJ Car Rentals fleet'),
      { src: 'handover-mitsubishi-triton', w: 1024, h: 759, alt: 'Mitsubishi Triton pickup from the CJ Car Rentals fleet at vehicle handover' },
    ],
    source: { label: 'Facebook reels "Mitsubishi Triton" and "Triton GLS 2WD" video', url: fb('2128641681061226') },
  },
  {
    slug: 'toyota-hilux-pickup',
    name: 'Toyota Hilux',
    type: 'Pickup',
    category: 'pickup',
    color: 'White',
    rate: null,
    seats: 5,
    transmission: null,
    summary: 'A double-cab pickup for out-of-town trips, rough roads and journeys that need extra cargo space.',
    why: [],
    features: [],
    idealFor: ['Out-of-town and provincial trips', 'Trips with extra cargo', 'Rough road conditions'],
    photos: [photo('fleet-toyota-hilux-white', 'White Toyota Hilux pickup at the CJ Car Rentals garage')],
    source: { label: 'Facebook reel (Hilux at CJ garage) and fleet graphic listing "Pick-up: Hilux"', url: 'https://www.facebook.com/cjcarrentalsiligan/reels' },
  },

  /* ---------------- Vans ---------------- */
  {
    slug: 'toyota-hiace-deluxe-van',
    name: 'Toyota Hiace Commuter Deluxe',
    type: 'Van',
    category: 'van',
    color: 'White',
    rate: 3200,
    seats: 15,
    transmission: 'Manual',
    summary:
      'Built for large groups who want a reliable, comfortable ride. Spacious seating and proven Toyota durability for family trips, corporate travel and special events.',
    why: [
      'Spacious van for group travel',
      'Comfortable for city and long-distance trips',
      'Trusted Toyota reliability and fuel efficiency',
      'Budget-friendly way to move a big group',
    ],
    features: ['Manual transmission', '15 seats', 'Dual air-conditioning with rear vents', 'Large luggage space', 'Seatbelts for all passengers'],
    idealFor: ['Family outings and reunions', 'Corporate staff transportation', 'Group airport transfers', 'Out-of-town trips with friends or colleagues'],
    photos: [
      photo('fleet-toyota-hiace-commuter-deluxe-white', 'White Toyota Hiace Commuter Deluxe van from the CJ Car Rentals fleet'),
      { src: 'group-trip-toyota-hiace', w: 1080, h: 800, alt: 'Family with luggage boarding a white Toyota Hiace van from CJ Car Rentals' },
      { src: 'handover-toyota-hiace', w: 1024, h: 759, alt: 'White Toyota Hiace van from the CJ Car Rentals fleet at vehicle handover' },
    ],
    source: { label: 'Facebook reels "Toyota Commuter Deluxe" and "Toyota Van Commuter Deluxe M/T (15 Seaters) FOR RENT"', url: fb('1364338295786764') },
  },
  {
    slug: 'toyota-hiace-gl-grandia-vip-van',
    name: 'Toyota Hiace GL Grandia',
    type: 'Van',
    category: 'van',
    color: 'Black',
    rate: 3800,
    seats: 12,
    transmission: 'Automatic',
    summary:
      'Premium comfort, spacious seating and a smooth ride for groups. Made for business, leisure and special occasions that call for a first-class trip.',
    why: [
      'VIP-level comfort for long or short trips',
      'Spacious, refined interior for group travel',
      'Toyota reliability and durability on the road',
      'Ideal for corporate events, weddings and family outings',
    ],
    features: [
      'Automatic transmission',
      'Premium captain seats and generous legroom',
      'Dual air-conditioning with multiple vents',
      'Audio system with Bluetooth',
      'Airbags, ABS and seatbelts for all passengers',
    ],
    idealFor: ['Corporate travel and executive transport', 'Weddings, family gatherings and special events', 'Out-of-town trips and vacations', 'VIP airport transfers'],
    photos: [photo('fleet-toyota-hiace-gl-grandia-black', 'Black Toyota Hiace GL Grandia van from the CJ Car Rentals fleet')],
    source: { label: 'Facebook reels "Toyota Hiace Grandia" and GL Grandia posts', url: fb('3542626875908633') },
  },
];

export const peso = (n) => '₱' + n.toLocaleString('en-PH');
export const vehicleBySlug = (slug) => vehicles.find((v) => v.slug === slug);
export const fullName = (v) => `${v.name} ${v.type}`;
export const seatsLabel = (v) => v.seatsText || `${v.seats} passengers`;
export const rateLabel = (v) => (v.rate ? `${peso(v.rate)}/day` : 'Contact for rates');
