export type Verdict = 'GO' | 'MAYBE' | 'AVOID' | 'UNKNOWN';

export type CachedVerdict = {
  placeId: string;
  score: number | null; // null only for UNKNOWN
  verdict: Verdict;
  reasons: string[]; // [] for UNKNOWN; ≥2 for all others
  distanceMeters: number;
  computedAt: number; // Unix timestamp ms
  confidence?: 'HIGH' | 'MEDIUM'; // absent for UNKNOWN
};
