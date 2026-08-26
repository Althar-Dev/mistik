'use client';

import { useUser as useUserFromProvider } from '../provider';

/**
 * Hook to get the current authenticated user and loading state.
 * Now consumes from a persistent context to prevent re-fetching on every page mount.
 */
export function useUser() {
  return useUserFromProvider();
}
