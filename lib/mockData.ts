import type {
  Destination,
  ChecklistItem,
  FlightOption,
  FlightsResponse,
  BudgetCategory,
  PassportNationality,
} from './types';
import { formatINR } from './formatINR';

export const VISA_DATA_LAST_VERIFIED = 'July 2026';

export const MOCK_DESTINATIONS: Destination[] = [
  {
    name: 'Thailand',
    country: 'Thailand',
    heroImageDescription: 'thailand beach temples bangkok',
    estimatedCostPerPerson: 65000,
    visaType: 'Visa Free',
    visaComplexity: 'Easy',
    bestMonths: 'November to February',
    tripHighlights: [
      'Visa-free entry for Indian passport holders',
      'Bangkok street food and island hopping',
      'Excellent value for beach and city combos',
    ],
    matchScore: 92,
    whyThisDestination:
      'Affordable beaches, vibrant culture, and zero visa hassle for Indian travelers',
    visaProcessingDays: null,
  },
  {
    name: 'Bali',
    country: 'Indonesia',
    heroImageDescription: 'tropical beach sunset bali',
    estimatedCostPerPerson: 72000,
    visaType: 'Visa on Arrival',
    visaComplexity: 'Easy',
    bestMonths: 'April to June, September',
    tripHighlights: [
      'Stunning rice terraces in Ubud',
      'World-class surf at Uluwatu',
      'Affordable luxury villas',
    ],
    matchScore: 89,
    whyThisDestination:
      'Perfect tropical escape with easy visa on arrival and strong value for money',
    visaProcessingDays: 0,
  },
  {
    name: 'Dubai',
    country: 'UAE',
    heroImageDescription: 'dubai skyline desert luxury',
    estimatedCostPerPerson: 95000,
    visaType: 'E-Visa',
    visaComplexity: 'Easy',
    bestMonths: 'October to March',
    tripHighlights: [
      'Iconic Burj Khalifa and desert safaris',
      'Tax-free shopping and luxury experiences',
      'Short flight from major Indian cities',
    ],
    matchScore: 85,
    whyThisDestination:
      'Quick e-visa turnaround with premium experiences and ideal winter weather',
    visaProcessingDays: 3,
  },
  {
    name: 'Sri Lanka',
    country: 'Sri Lanka',
    heroImageDescription: 'sri lanka tea plantations beaches',
    estimatedCostPerPerson: 58000,
    visaType: 'E-Visa',
    visaComplexity: 'Easy',
    bestMonths: 'December to March',
    tripHighlights: [
      'Scenic train rides through tea country',
      'Pristine beaches on the south coast',
      'Rich heritage sites and wildlife safaris',
    ],
    matchScore: 87,
    whyThisDestination:
      'Close to India with affordable travel, easy e-visa, and diverse landscapes',
    visaProcessingDays: 2,
  },
];

export const MOCK_CHECKLIST: ChecklistItem[] = [
  {
    id: 'doc-1',
    title: 'Check passport validity',
    description: 'Ensure passport is valid for at least 6 months beyond travel date',
    deadline: '30 days before travel',
    status: 'pending',
    priority: 'high',
    category: 'Documents',
  },
  {
    id: 'doc-2',
    title: 'Apply for visa',
    description: 'Submit visa application with required documents',
    deadline: '21 days before travel',
    status: 'pending',
    priority: 'high',
    category: 'Documents',
  },
  {
    id: 'doc-3',
    title: 'Purchase travel insurance',
    description: 'Get comprehensive international travel insurance coverage',
    deadline: '14 days before travel',
    status: 'pending',
    priority: 'high',
    category: 'Documents',
  },
  {
    id: 'book-1',
    title: 'Book flights',
    description: 'Compare and book international flights with true cost analysis',
    deadline: '45 days before travel',
    status: 'pending',
    priority: 'high',
    category: 'Bookings',
  },
  {
    id: 'book-2',
    title: 'Book accommodation',
    description: 'Reserve hotels or resorts for the entire stay',
    deadline: '30 days before travel',
    status: 'pending',
    priority: 'medium',
    category: 'Bookings',
  },
  {
    id: 'book-3',
    title: 'Arrange airport transfers',
    description: 'Book pickup from destination airport to hotel',
    deadline: '7 days before travel',
    status: 'pending',
    priority: 'low',
    category: 'Bookings',
  },
  {
    id: 'fin-1',
    title: 'Get forex / travel card',
    description: 'Load international travel card or exchange currency',
    deadline: '7 days before travel',
    status: 'pending',
    priority: 'medium',
    category: 'Finances',
  },
  {
    id: 'fin-2',
    title: 'Set travel budget',
    description: 'Plan daily spending allowance and emergency fund',
    deadline: '14 days before travel',
    status: 'pending',
    priority: 'medium',
    category: 'Finances',
  },
  {
    id: 'prep-1',
    title: 'Get destination SIM card',
    description: 'Order international roaming SIM or eSIM for data',
    deadline: '3 days before travel',
    status: 'pending',
    priority: 'low',
    category: 'Preparation',
  },
  {
    id: 'prep-2',
    title: 'Prepare packing list',
    description: 'Pack according to destination weather and activities',
    deadline: '2 days before travel',
    status: 'pending',
    priority: 'low',
    category: 'Preparation',
  },
  {
    id: 'prep-3',
    title: 'Save emergency contacts',
    description: 'Note embassy, local emergency numbers, and hotel contacts',
    deadline: '1 day before travel',
    status: 'pending',
    priority: 'medium',
    category: 'Preparation',
  },
];

export const MOCK_FLIGHTS: FlightOption[] = [
  {
    id: 'fl-1',
    airline: 'Singapore Airlines',
    departureTime: '02:30',
    arrivalTime: '14:45',
    duration: '12h 15m',
    stops: 1,
    layoverAirports: ['Singapore Changi'],
    baseFare: 28500,
    trueTotalCost: 34200,
    baggageAllowance: '30kg checked included',
    mealIncluded: true,
    layoverQualityScore: 5,
    layoverAmenities: ['Lounge access', 'Sleeping pods', 'Free WiFi', 'Butterfly garden'],
    transitVisaRequired: false,
    transitVisaDetails: '',
    transitVisaFee: 0,
    routeReliability: 94,
    whyThisFlight:
      'Best layover experience at world-rated Changi with all-inclusive pricing',
  },
  {
    id: 'fl-2',
    airline: 'IndiGo',
    departureTime: '06:15',
    arrivalTime: '16:30',
    duration: '10h 15m',
    stops: 1,
    layoverAirports: ['Bangkok Suvarnabhumi'],
    baseFare: 22400,
    trueTotalCost: 28900,
    baggageAllowance: 'No checked baggage. Add-on: ₹2,500',
    mealIncluded: false,
    layoverQualityScore: 3,
    layoverAmenities: ['Paid lounge', 'Free WiFi'],
    transitVisaRequired: false,
    transitVisaDetails: '',
    transitVisaFee: 0,
    routeReliability: 78,
    whyThisFlight:
      'Lowest base fare but true cost rises with baggage and meals',
  },
  {
    id: 'fl-3',
    airline: 'Air India',
    departureTime: '23:45',
    arrivalTime: '08:20+1',
    duration: '8h 35m',
    stops: 0,
    layoverAirports: [],
    baseFare: 31200,
    trueTotalCost: 35600,
    baggageAllowance: '23kg checked included',
    mealIncluded: true,
    layoverQualityScore: 0,
    layoverAmenities: [],
    transitVisaRequired: false,
    transitVisaDetails: '',
    transitVisaFee: 0,
    routeReliability: 71,
    whyThisFlight:
      'Direct flight saves time but reliability is lower on this route',
  },
  {
    id: 'fl-4',
    airline: 'Emirates',
    departureTime: '04:00',
    arrivalTime: '18:30',
    duration: '14h 30m',
    stops: 1,
    layoverAirports: ['Dubai International'],
    baseFare: 35800,
    trueTotalCost: 38900,
    baggageAllowance: '30kg checked included',
    mealIncluded: true,
    layoverQualityScore: 4,
    layoverAmenities: ['Lounge access', 'Duty free', 'Free WiFi'],
    transitVisaRequired: false,
    transitVisaDetails: '',
    transitVisaFee: 0,
    routeReliability: 91,
    whyThisFlight:
      'Premium experience with excellent Dubai layover amenities',
  },
  {
    id: 'fl-5',
    airline: 'Malaysia Airlines',
    departureTime: '01:20',
    arrivalTime: '13:50',
    duration: '12h 30m',
    stops: 1,
    layoverAirports: ['Kuala Lumpur'],
    baseFare: 24800,
    trueTotalCost: 33400,
    baggageAllowance: '20kg checked included',
    mealIncluded: true,
    layoverQualityScore: 4,
    layoverAmenities: ['KLIA lounge', 'Free WiFi', 'Transit hotel'],
    transitVisaRequired: true,
    transitVisaDetails:
      'Transit visa required for Indian passport holders at Kuala Lumpur if layover exceeds 8 hours',
    transitVisaFee: 2500,
    routeReliability: 85,
    whyThisFlight:
      'Competitive pricing but transit visa may add cost and complexity',
  },
  {
    id: 'fl-6',
    airline: 'Thai Airways',
    departureTime: '08:45',
    arrivalTime: '19:15',
    duration: '10h 30m',
    stops: 1,
    layoverAirports: ['Bangkok Suvarnabhumi'],
    baseFare: 26900,
    trueTotalCost: 30100,
    baggageAllowance: '23kg checked included',
    mealIncluded: true,
    layoverQualityScore: 3,
    layoverAmenities: ['Paid lounge', 'Free WiFi'],
    transitVisaRequired: false,
    transitVisaDetails: '',
    transitVisaFee: 0,
    routeReliability: 82,
    whyThisFlight:
      'Cheapest all-inclusive option with top-rated layover at Bangkok Suvarnabhumi',
  },
];

export const MOCK_BUDGET: BudgetCategory[] = [
  { name: 'Flights', estimated: 35000, booked: 0 },
  { name: 'Hotels', estimated: 28000, booked: 0 },
  { name: 'Visa', estimated: 3500, booked: 0 },
  { name: 'Insurance', estimated: 2500, booked: 0 },
  { name: 'Forex', estimated: 15000, booked: 0 },
  { name: 'Activities', estimated: 12000, booked: 0 },
];

export const DISCOVERY_SYSTEM_PROMPT = `You are ixigo's destination intelligence engine. Given the user's travel preferences and passport nationality, return exactly 4 destination recommendations as a JSON array. Each object must have: destination (string), country (string), estimatedCostPerPersonINR (number), visaType (one of: 'Visa Free', 'Visa on Arrival', 'E-Visa', 'Sticker Visa'), visaComplexity (one of: 'Easy', 'Medium', 'Hard'), matchScore (number 0-100), whyThisDestination (string, one sentence), bestMonths (string), tripHighlights (array of 2-3 strings), visaProcessingDays (number or null). Respond ONLY with valid JSON. No markdown, no backticks, no preamble.`;

export const CHECKLIST_SYSTEM_PROMPT = `You are a travel preparation agent for ixigo. Given a destination, travel dates, and number of travelers, generate a comprehensive pre-trip checklist for Indian international travelers.

Return items grouped by category: Documents, Bookings, Finances, Preparation.

Each item needs:
- id: unique string like "doc-1"
- title: short action title
- description: helpful detail
- deadline: relative to travel date (e.g., "30 days before travel")
- status: always "pending"
- priority: "high", "medium", or "low"
- category: one of "Documents", "Bookings", "Finances", "Preparation"

Generate 10-14 items covering passport, visa, insurance, flights, hotels, transfers, forex, SIM, packing, emergency contacts.

Return JSON: { "items": [...] }

Respond ONLY with valid JSON. No markdown, no backticks, no preamble.`;

export function getFlightsSystemPrompt(passport: PassportNationality): string {
  const holderLabel = getPassportHolderLabel(passport);
  return `You are ixigo's flight intelligence engine. Generate 6 flight options from Delhi to the given destination for the given dates. Return JSON object: { "flights": [...] }.

Each flight object must have:
- id: unique string
- airline: string
- departureTime: string HH:MM
- arrivalTime: string HH:MM (add +1 if next day)
- duration: string e.g. "8h 30m"
- stops: number
- layoverAirports: array of strings or empty
- baseFare: number (base ticket price INR per person)
- trueTotalCost: number (always >= baseFare; includes baggage + meals + transit visa fees)
- baggageAllowance: string e.g. "23kg checked included" or "No checked baggage. Add for ₹2,500"
- mealIncluded: boolean
- transitVisaRequired: boolean for ${holderLabel}
- transitVisaDetails: string or null (e.g. "Transit visa required for ${holderLabel} at Kuala Lumpur")
- transitVisaFee: number in INR (0 if not required)
- layoverQualityScore: number 1-5 (0 if direct)
- layoverAmenities: array of amenity strings (empty if direct)
- routeReliability: number 50-99 (percent on-time)
- whyThisFlight: string, one sentence

Tailor transit visa requirements to ${holderLabel}. Make costs realistic for the Indian market. Include a mix of direct and connecting flights.

Respond ONLY with valid JSON. No markdown, no backticks, no preamble.`;
}

/** Normalize Claude API field names to internal FlightOption shape. */
export function normalizeFlightOption(
  raw: Record<string, unknown>,
  index: number
): FlightOption {
  const layoverAirports = Array.isArray(raw.layoverAirports)
    ? (raw.layoverAirports as string[])
    : [];
  const layoverAmenities = Array.isArray(raw.layoverAmenities)
    ? (raw.layoverAmenities as string[])
    : [];

  return {
    id: String(raw.id ?? `fl-${index + 1}`),
    airline: String(raw.airline ?? 'Unknown Airline'),
    departureTime: String(raw.departureTime ?? '00:00'),
    arrivalTime: String(raw.arrivalTime ?? '00:00'),
    duration: String(raw.duration ?? '0h 0m'),
    stops: Number(raw.stops ?? 0),
    layoverAirports,
    baseFare: Number(raw.baseFare ?? raw.baseFareINR ?? 0),
    trueTotalCost: Number(
      raw.trueTotalCost ?? raw.trueCostINR ?? raw.baseFare ?? 0
    ),
    baggageAllowance: String(
      raw.baggageAllowance ?? raw.baggageIncluded ?? 'Standard allowance'
    ),
    mealIncluded: Boolean(raw.mealIncluded),
    layoverQualityScore: Number(raw.layoverQualityScore ?? 0),
    layoverAmenities,
    transitVisaRequired: Boolean(raw.transitVisaRequired),
    transitVisaDetails: String(raw.transitVisaDetails ?? ''),
    transitVisaFee: Number(raw.transitVisaFee ?? 0),
    routeReliability: Number(
      raw.routeReliability ?? raw.airlineReliability ?? 80
    ),
    whyThisFlight: String(raw.whyThisFlight ?? 'Good value for this route'),
  };
}

export function normalizeFlightsResponse(
  data: FlightsResponse | FlightOption[] | Record<string, unknown>
): FlightOption[] {
  const flights = Array.isArray(data)
    ? data
    : Array.isArray((data as FlightsResponse).flights)
      ? (data as FlightsResponse).flights
      : [];

  return flights.map((flight, index) =>
    normalizeFlightOption(flight as unknown as Record<string, unknown>, index)
  );
}

export const COUNTRY_FLAGS: Record<string, string> = {
  Indonesia: '🇮🇩',
  Thailand: '🇹🇭',
  UAE: '🇦🇪',
  Maldives: '🇲🇻',
  Singapore: '🇸🇬',
  Malaysia: '🇲🇾',
  Vietnam: '🇻🇳',
  'Sri Lanka': '🇱🇰',
  Nepal: '🇳🇵',
  Japan: '🇯🇵',
  default: '🌍',
};

export function getCountryFlag(country: string): string {
  return COUNTRY_FLAGS[country] ?? COUNTRY_FLAGS.default;
}

export const QUICK_PICKS = [
  'First International Trip',
  'Visa-Free Destinations',
  'Under ₹50K Per Person',
  'Beach Holiday Abroad',
] as const;

export const QUICK_PICK_QUERIES: Record<(typeof QUICK_PICKS)[number], string> = {
  'First International Trip':
    'Easy first international trip from India, budget friendly, simple visa',
  'Visa-Free Destinations':
    'International destinations with no visa or visa on arrival for Indian passport',
  'Under ₹50K Per Person':
    'International trip under 50000 rupees per person including flights and hotel',
  'Beach Holiday Abroad':
    'Beach destination abroad for a week, easy visa, under 60000 per person',
};

export const PASSPORT_OPTIONS = [
  'Indian Passport',
  'US Passport',
  'UK Passport',
] as const;

export const PASSPORT_FLAGS: Record<PassportNationality, string> = {
  'Indian Passport': '🇮🇳',
  'US Passport': '🇺🇸',
  'UK Passport': '🇬🇧',
};

export function getPassportLabel(passport: PassportNationality): string {
  return `${passport} ${PASSPORT_FLAGS[passport]}`;
}

export function getPassportHolderLabel(passport: PassportNationality): string {
  const nationality = passport.replace(' Passport', '');
  return `${nationality} passport holders`;
}

export const DISCOVERY_LOADING_MESSAGES = [
  'Checking visa requirements for your passport...',
  'Comparing costs across 200+ airlines...',
  'Scoring destination matches...',
  'Calculating true trip costs...',
];

export function getFlightsLoadingMessages(destination: string): string[] {
  return [
    `Finding flights to ${destination}...`,
    'Computing true costs (baggage + meals + transit)...',
    'Checking transit visa requirements...',
    'Scoring layover quality...',
  ];
}

export const ANCILLARIES = [
  {
    id: 'insurance',
    title: 'Travel Insurance',
    description: 'Covers medical, trip cancellation, baggage loss',
    price: 499,
  },
  {
    id: 'forex',
    title: 'Forex Card',
    description: 'Zero markup on international spends. Load INR, spend in local currency',
    price: 0,
  },
  {
    id: 'lounge',
    title: 'Airport Lounge',
    description: 'Access at departure and layover airports',
    price: 899,
  },
  {
    id: 'sim',
    title: 'Destination SIM',
    description: 'Unlimited data for 7 days',
    price: 399,
  },
];
