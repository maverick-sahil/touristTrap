// TODO: implement in Epic 2 Story 2.1
import type { LatLng } from '@/types/location';

export type { LatLng };

export async function requestLocationPermission(): Promise<boolean> {
  // stub — implemented in Story 2.1
  return false;
}

export async function getCurrentLocation(): Promise<LatLng | null> {
  // stub — implemented in Story 2.1
  return null;
}
