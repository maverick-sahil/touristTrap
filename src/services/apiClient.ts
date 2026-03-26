// TODO: implement in Epic 2 Story 2.1 / Epic 3 Story 3.1
import type { Result } from '@/types/api';

export async function fetchPlaceDetails(_placeId: string): Promise<Result<unknown>> {
  // stub — implemented in Epic 2/3
  return { ok: false, error: 'unknown' };
}

export async function searchNearby(
  _lat: number,
  _lng: number,
  _radiusMeters: number,
): Promise<Result<unknown[]>> {
  // stub — implemented in Epic 2
  return { ok: false, error: 'unknown' };
}
