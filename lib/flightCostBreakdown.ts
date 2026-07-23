import type { FlightOption } from './types';

export interface FlightCostLineItem {
  label: string;
  amount: number;
}

const DEFAULT_MEAL_COST = 1200;

function parseBaggageCostFromAllowance(allowance: string): number | null {
  const inrMatch = allowance.match(/₹\s*([\d,]+)/);
  if (inrMatch) {
    return parseInt(inrMatch[1].replace(/,/g, ''), 10);
  }
  if (allowance.toLowerCase().includes('no checked')) {
    return 2500;
  }
  return null;
}

export function getFlightCostBreakdown(
  flight: FlightOption
): FlightCostLineItem[] {
  const transitVisa = flight.transitVisaRequired ? flight.transitVisaFee : 0;
  const meal = flight.mealIncluded ? 0 : DEFAULT_MEAL_COST;
  const baggageFromText = parseBaggageCostFromAllowance(flight.baggageAllowance);
  const remainder = flight.trueTotalCost - flight.baseFare - transitVisa - meal;
  const baggage =
    baggageFromText ?? (remainder > 0 && !flight.baggageAllowance.toLowerCase().includes('included') ? remainder : 0);

  const items: FlightCostLineItem[] = [
    { label: 'Base fare', amount: flight.baseFare },
  ];

  if (baggage > 0) {
    items.push({ label: 'Baggage', amount: baggage });
  }
  if (meal > 0) {
    items.push({ label: 'Meals', amount: meal });
  }
  if (transitVisa > 0) {
    items.push({ label: 'Transit visa', amount: transitVisa });
  }

  const sum = items.reduce((total, item) => total + item.amount, 0);
  if (sum < flight.trueTotalCost) {
    items.push({
      label: 'Fees & surcharges',
      amount: flight.trueTotalCost - sum,
    });
  }

  return items;
}
