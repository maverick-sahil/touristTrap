import type { Verdict } from './verdict';

export type ScoringResult = {
  score: number;
  verdict: Verdict;
  reasons: string[]; // ≥2 required for non-UNKNOWN
  confidence?: 'HIGH' | 'MEDIUM'; // absent when review count < CONFIDENCE_MEDIUM_THRESHOLD
};
