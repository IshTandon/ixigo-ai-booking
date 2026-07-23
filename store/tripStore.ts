'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type {
  Destination,
  ChecklistItem,
  FlightOption,
  PassportNationality,
  TripState,
} from '@/lib/types';
import { MOCK_CHECKLIST } from '@/lib/mockData';

interface TripStore extends TripState {
  setQuery: (query: string) => void;
  setPassportNationality: (nationality: PassportNationality) => void;
  setDestination: (destination: Destination) => void;
  setTravelDates: (start: string, end: string) => void;
  setTravelers: (count: number) => void;
  setChecklist: (items: ChecklistItem[]) => void;
  toggleChecklistItem: (id: string) => void;
  setPassportScanned: (data: TripState['passportData']) => void;
  setSelectedFlight: (flight: FlightOption) => void;
  toggleAssured: () => void;
  toggleAncillary: (id: string) => void;
  getReadinessScore: () => number;
  resetTrip: () => void;
}

const defaultDates = () => {
  const start = new Date();
  start.setDate(start.getDate() + 45);
  const end = new Date(start);
  end.setDate(end.getDate() + 7);
  return {
    start: start.toISOString().split('T')[0],
    end: end.toISOString().split('T')[0],
  };
};

const initialState: TripState = {
  query: '',
  passportNationality: 'Indian Passport',
  destination: null,
  travelDates: defaultDates(),
  travelers: 2,
  travelerNames: ['You', 'Partner'],
  checklist: MOCK_CHECKLIST,
  passportScanned: false,
  passportData: null,
  selectedFlight: null,
  assuredAdded: false,
  selectedAncillaries: [],
};

export const useTripStore = create<TripStore>()(
  persist(
    (set, get) => ({
      ...initialState,

      setQuery: (query) => set({ query }),

      setPassportNationality: (passportNationality) =>
        set({ passportNationality }),

      setDestination: (destination) => set({ destination }),

      setTravelDates: (start, end) =>
        set({ travelDates: { start, end } }),

      setTravelers: (count) => {
        const names = Array.from({ length: count }, (_, i) =>
          i === 0 ? 'You' : `Traveler ${i + 1}`
        );
        set({ travelers: count, travelerNames: names });
      },

      setChecklist: (items) => set({ checklist: items }),

      toggleChecklistItem: (id) =>
        set((state) => ({
          checklist: state.checklist.map((item) =>
            item.id === id
              ? {
                  ...item,
                  status: item.status === 'done' ? 'pending' : 'done',
                }
              : item
          ),
        })),

      setPassportScanned: (data) =>
        set({ passportScanned: true, passportData: data }),

      setSelectedFlight: (flight) => set({ selectedFlight: flight }),

      toggleAssured: () =>
        set((state) => ({ assuredAdded: !state.assuredAdded })),

      toggleAncillary: (id) =>
        set((state) => ({
          selectedAncillaries: state.selectedAncillaries.includes(id)
            ? state.selectedAncillaries.filter((a) => a !== id)
            : [...state.selectedAncillaries, id],
        })),

      getReadinessScore: () => {
        const { checklist } = get();
        if (checklist.length === 0) return 0;
        const done = checklist.filter((i) => i.status === 'done').length;
        return Math.round((done / checklist.length) * 100);
      },

      resetTrip: () => set({ ...initialState, travelDates: defaultDates() }),
    }),
    {
      name: 'ixigo-trip-store',
    }
  )
);
