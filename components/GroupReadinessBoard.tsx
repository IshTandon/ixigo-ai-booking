'use client';

import { useTripStore } from '@/store/tripStore';

function TrafficLight({ status }: { status: 'red' | 'yellow' | 'green' }) {
  const colors = {
    red: 'bg-red-500',
    yellow: 'bg-yellow-400',
    green: 'bg-green-500',
  };
  return (
    <div className={`h-3 w-3 rounded-full ${colors[status]}`} />
  );
}

function getOverallStatus(
  passport: string,
  visa: string,
  flights: boolean
): 'red' | 'yellow' | 'green' {
  if (passport === 'not_scanned' || visa === 'not_started') return 'red';
  if (passport === 'expiring' || visa === 'applied') return 'yellow';
  if (flights) return 'green';
  return 'yellow';
}

export default function GroupReadinessBoard() {
  const travelers = useTripStore((s) => s.travelers);
  const travelerNames = useTripStore((s) => s.travelerNames);
  const passportScanned = useTripStore((s) => s.passportScanned);

  if (travelers < 2) return null;

  const statuses = travelerNames.map((name, i) => {
    const passportStatus =
      i === 0 && passportScanned ? 'valid' : i === 0 ? 'not_scanned' : 'valid';
    const visaStatus = i === 0 ? 'not_started' : 'applied';
    const flightsBooked = false;
    return {
      name,
      passportStatus,
      visaStatus,
      flightsBooked,
      overall: getOverallStatus(passportStatus, visaStatus, flightsBooked),
    };
  });

  return (
    <div className="rounded-card bg-white p-4 shadow-card">
      <h3 className="text-sm font-bold text-ixigo-dark">
        Group Readiness Board
      </h3>
      <p className="mt-1 text-xs text-ixigo-gray">
        Track each traveler&apos;s preparation status
      </p>

      <div className="mt-4 flex gap-3 overflow-x-auto pb-2">
        {statuses.map((t) => (
          <div
            key={t.name}
            className="min-w-[160px] flex-shrink-0 rounded-lg border bg-ixigo-bg p-3"
          >
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-ixigo-dark">
                {t.name}
              </span>
              <TrafficLight status={t.overall} />
            </div>
            <div className="mt-3 space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-ixigo-gray">Passport</span>
                <span className="font-medium capitalize">
                  {t.passportStatus.replace('_', ' ')}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-ixigo-gray">Visa</span>
                <span className="font-medium capitalize">
                  {t.visaStatus.replace('_', ' ')}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-ixigo-gray">Flights</span>
                <span className="font-medium">
                  {t.flightsBooked ? 'Booked' : 'Pending'}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
