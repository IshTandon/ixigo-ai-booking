'use client';

import { useEffect, useState } from 'react';
import { useTripStore } from '@/store/tripStore';

/** Wait for Zustand persist to rehydrate from localStorage before route guards run. */
export function useTripStoreHydrated() {
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const persist = useTripStore.persist;
    if (!persist) {
      setHydrated(true);
      return;
    }

    const unsub = persist.onFinishHydration(() => {
      setHydrated(true);
    });

    setHydrated(persist.hasHydrated());

    return unsub;
  }, []);

  return hydrated;
}
