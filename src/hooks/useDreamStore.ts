import { useSyncExternalStore } from 'react';
import { dreamStore } from '../state/dreamStore';
import type { DreamState } from '../state/types';

export function useDreamStore<T>(selector: (state: DreamState) => T): T {
  return useSyncExternalStore(
    (cb) => dreamStore.subscribe(cb),
    () => selector(dreamStore.getState())
  );
}
