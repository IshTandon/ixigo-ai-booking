import { parseJsonResponse } from '@/lib/claude';
import type { Destination, DiscoveryApiDestination } from '@/lib/types';

function normalizeDestination(raw: DiscoveryApiDestination): Destination {
  return {
    name: raw.destination,
    country: raw.country,
    heroImageDescription: `${raw.destination} ${raw.country}`,
    estimatedCostPerPerson: raw.estimatedCostPerPersonINR,
    visaType: raw.visaType,
    visaComplexity: raw.visaComplexity,
    bestMonths: raw.bestMonths,
    tripHighlights: raw.tripHighlights,
    matchScore: raw.matchScore,
    whyThisDestination: raw.whyThisDestination,
    visaProcessingDays: raw.visaProcessingDays,
  };
}

function isDiscoveryApiDestination(value: unknown): value is DiscoveryApiDestination {
  if (!value || typeof value !== 'object') return false;
  const item = value as Record<string, unknown>;
  return (
    typeof item.destination === 'string' &&
    typeof item.country === 'string' &&
    typeof item.estimatedCostPerPersonINR === 'number' &&
    typeof item.visaType === 'string' &&
    typeof item.visaComplexity === 'string' &&
    typeof item.matchScore === 'number' &&
    typeof item.whyThisDestination === 'string' &&
    typeof item.bestMonths === 'string' &&
    Array.isArray(item.tripHighlights) &&
    (typeof item.visaProcessingDays === 'number' || item.visaProcessingDays === null)
  );
}

function normalizeLegacyDestination(raw: Record<string, unknown>): Destination | null {
  const name =
    typeof raw.destination === 'string'
      ? raw.destination
      : typeof raw.name === 'string'
        ? raw.name
        : null;
  if (!name) return null;

  const cost =
    typeof raw.estimatedCostPerPersonINR === 'number'
      ? raw.estimatedCostPerPersonINR
      : typeof raw.estimatedCostPerPerson === 'number'
        ? raw.estimatedCostPerPerson
        : null;
  if (cost === null) return null;

  const bestMonths = Array.isArray(raw.bestMonths)
    ? raw.bestMonths.join(', ')
    : typeof raw.bestMonths === 'string'
      ? raw.bestMonths
      : '';

  return {
    name,
    country: typeof raw.country === 'string' ? raw.country : '',
    heroImageDescription:
      typeof raw.heroImageDescription === 'string'
        ? raw.heroImageDescription
        : `${name} ${raw.country ?? ''}`.trim(),
    estimatedCostPerPerson: cost,
    visaType: raw.visaType as Destination['visaType'],
    visaComplexity: raw.visaComplexity as Destination['visaComplexity'],
    bestMonths,
    tripHighlights: Array.isArray(raw.tripHighlights)
      ? raw.tripHighlights.filter((h): h is string => typeof h === 'string')
      : [],
    matchScore: typeof raw.matchScore === 'number' ? raw.matchScore : 0,
    whyThisDestination:
      typeof raw.whyThisDestination === 'string' ? raw.whyThisDestination : '',
    visaProcessingDays:
      typeof raw.visaProcessingDays === 'number' ? raw.visaProcessingDays : null,
  };
}

export function parseDiscoveryResponse(content: string): Destination[] {
  const parsed = parseJsonResponse<unknown>(content);
  const items = Array.isArray(parsed)
    ? parsed
    : parsed &&
        typeof parsed === 'object' &&
        Array.isArray((parsed as { destinations?: unknown[] }).destinations)
      ? (parsed as { destinations: unknown[] }).destinations
      : null;

  if (!items?.length) {
    throw new Error('Discovery response contained no destinations');
  }

  const destinations = items
    .map((item) => {
      if (isDiscoveryApiDestination(item)) {
        return normalizeDestination(item);
      }
      if (item && typeof item === 'object') {
        return normalizeLegacyDestination(item as Record<string, unknown>);
      }
      return null;
    })
    .filter((item): item is Destination => item !== null);

  if (!destinations.length) {
    throw new Error('Discovery response could not be parsed');
  }

  return destinations;
}
