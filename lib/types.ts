export interface Destination {
  name: string;
  country: string;
  heroImageDescription: string;
  estimatedCostPerPerson: number;
  visaType: 'Visa Free' | 'Visa on Arrival' | 'E-Visa' | 'Sticker Visa';
  visaComplexity: 'Easy' | 'Medium' | 'Hard';
  bestMonths: string;
  tripHighlights: string[];
  matchScore: number;
  whyThisDestination: string;
  visaProcessingDays: number | null;
}

export interface DiscoveryApiDestination {
  destination: string;
  country: string;
  estimatedCostPerPersonINR: number;
  visaType: Destination['visaType'];
  visaComplexity: Destination['visaComplexity'];
  matchScore: number;
  whyThisDestination: string;
  bestMonths: string;
  tripHighlights: string[];
  visaProcessingDays: number | null;
}

export interface ChecklistItem {
  id: string;
  title: string;
  description: string;
  deadline: string;
  status: 'pending' | 'done' | 'overdue';
  priority: 'high' | 'medium' | 'low';
  category: 'Documents' | 'Bookings' | 'Finances' | 'Preparation';
}

export interface ChecklistResponse {
  items: ChecklistItem[];
}

export interface FlightOption {
  id: string;
  airline: string;
  departureTime: string;
  arrivalTime: string;
  duration: string;
  stops: number;
  layoverAirports: string[];
  baseFare: number;
  trueTotalCost: number;
  baggageAllowance: string;
  mealIncluded: boolean;
  layoverQualityScore: number;
  layoverAmenities: string[];
  transitVisaRequired: boolean;
  transitVisaDetails: string;
  transitVisaFee: number;
  routeReliability: number;
  whyThisFlight: string;
}

export interface FlightsResponse {
  flights: FlightOption[];
}

export interface Traveler {
  id: string;
  name: string;
  passportStatus: 'valid' | 'expiring' | 'not_scanned';
  visaStatus: 'not_started' | 'applied' | 'approved';
  flightsBooked: boolean;
}

export interface BudgetCategory {
  name: string;
  estimated: number;
  booked: number;
}

export interface Ancillary {
  id: string;
  title: string;
  description: string;
  price: number;
}

export type PassportNationality =
  | 'Indian Passport'
  | 'US Passport'
  | 'UK Passport';

export interface TripState {
  query: string;
  passportNationality: PassportNationality;
  destination: Destination | null;
  travelDates: { start: string; end: string };
  travelers: number;
  travelerNames: string[];
  checklist: ChecklistItem[];
  passportScanned: boolean;
  passportData: {
    name: string;
    nationality: string;
    expiry: string;
    visaStatus: string;
  } | null;
  selectedFlight: FlightOption | null;
  assuredAdded: boolean;
  selectedAncillaries: string[];
}
