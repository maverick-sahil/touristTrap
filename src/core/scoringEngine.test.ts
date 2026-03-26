import { computeScore, classifyVerdict } from './scoringEngine';
import type { PlaceSignals } from '@/types/signals';

// ── Fixtures ─────────────────────────────────────────────────────────────────

const ALL_LOW: PlaceSignals = {
  reviewCountPenalty: 0,
  priceVsRating: 0,
  regretKeywordRatio: 0,
  photoCountPenalty: 0,
  oneTimeReviewerPct: 0,
}; // raw = 0.0 → score = 0.0 → GO

const ALL_HIGH: PlaceSignals = {
  reviewCountPenalty: 1,
  priceVsRating: 1,
  regretKeywordRatio: 1,
  photoCountPenalty: 1,
  oneTimeReviewerPct: 1,
}; // raw = 1.0 → score = 10.0 → AVOID

// raw = 0.5 * (0.20+0.25+0.35+0.10+0.10) = 0.5 * 1.0 = 0.5 → score = 5.0 → MAYBE
const MID: PlaceSignals = {
  reviewCountPenalty: 0.5,
  priceVsRating: 0.5,
  regretKeywordRatio: 0.5,
  photoCountPenalty: 0.5,
  oneTimeReviewerPct: 0.5,
};

// Fixture designed for boundary GO/MAYBE: raw = 0.3 → score = 3.0 → GO
// (0.3/0.20)*0.20 + (0.3/0.25)*0.25 + ... all fields at 0.3 → weighted sum = 0.3
const BOUNDARY_GO: PlaceSignals = {
  reviewCountPenalty: 0.3,
  priceVsRating: 0.3,
  regretKeywordRatio: 0.3,
  photoCountPenalty: 0.3,
  oneTimeReviewerPct: 0.3,
}; // raw = 0.3 → score = 3.0 → GO

// ── classifyVerdict ───────────────────────────────────────────────────────────

describe('classifyVerdict', () => {
  it('returns GO for score ≤ 3.0 (THRESHOLD_GO_MAX)', () => {
    expect(classifyVerdict(0.0)).toBe('GO');
    expect(classifyVerdict(1.5)).toBe('GO');
    expect(classifyVerdict(3.0)).toBe('GO');
  });

  it('returns MAYBE for score > 3.0 and ≤ 6.0 (THRESHOLD_MAYBE_MAX)', () => {
    expect(classifyVerdict(3.1)).toBe('MAYBE');
    expect(classifyVerdict(4.0)).toBe('MAYBE');
    expect(classifyVerdict(6.0)).toBe('MAYBE');
  });

  it('returns AVOID for score > 6.0', () => {
    expect(classifyVerdict(6.1)).toBe('AVOID');
    expect(classifyVerdict(7.0)).toBe('AVOID');
    expect(classifyVerdict(10.0)).toBe('AVOID');
  });

  // AC4: exact boundary values
  it('AC4 — boundary: 3.0 → GO', () => expect(classifyVerdict(3.0)).toBe('GO'));
  it('AC4 — boundary: 4.0 → MAYBE', () => expect(classifyVerdict(4.0)).toBe('MAYBE'));
  it('AC4 — boundary: 7.0 → AVOID', () => expect(classifyVerdict(7.0)).toBe('AVOID'));
});

// ── computeScore ─────────────────────────────────────────────────────────────

describe('computeScore', () => {
  it('AC1 — returns score 0.0 for all-zero signals', () => {
    const result = computeScore(ALL_LOW);
    expect(result.score).toBe(0.0);
    expect(result.verdict).toBe('GO');
  });

  it('AC1 — returns score 10.0 for all-one signals', () => {
    const result = computeScore(ALL_HIGH);
    expect(result.score).toBe(10.0);
    expect(result.verdict).toBe('AVOID');
  });

  it('AC1 — returns score 5.0 for all-0.5 signals (MAYBE)', () => {
    const result = computeScore(MID);
    expect(result.score).toBe(5.0);
    expect(result.verdict).toBe('MAYBE');
  });

  it('AC1 — score is rounded to exactly 1 decimal place', () => {
    const result = computeScore(MID);
    // Verify score * 10 is an integer (i.e. at most 1 decimal place)
    expect(Number.isInteger(result.score * 10)).toBe(true);
  });

  it('AC2 — determinism: two calls with identical inputs return identical results', () => {
    const r1 = computeScore(MID);
    const r2 = computeScore(MID);
    expect(r1.score).toBe(r2.score);
    expect(r1.verdict).toBe(r2.verdict);
  });

  it('boundary GO: score 3.0 → GO verdict', () => {
    const result = computeScore(BOUNDARY_GO);
    expect(result.score).toBe(3.0);
    expect(result.verdict).toBe('GO');
  });

  it('returns reasons: [] in this story (Story 1.4 placeholder)', () => {
    expect(computeScore(ALL_LOW).reasons).toEqual([]);
    expect(computeScore(MID).reasons).toEqual([]);
  });

  it('returns confidence: undefined in this story (Story 1.4 placeholder)', () => {
    expect(computeScore(ALL_LOW).confidence).toBeUndefined();
    expect(computeScore(MID).confidence).toBeUndefined();
  });

  it('weighted formula: regretKeywordRatio (0.35) dominates heavy signal', () => {
    // Only regretKeywordRatio = 1.0, rest = 0 → raw = 0.35 → score = 3.5 → MAYBE
    const signals: PlaceSignals = {
      reviewCountPenalty: 0,
      priceVsRating: 0,
      regretKeywordRatio: 1,
      photoCountPenalty: 0,
      oneTimeReviewerPct: 0,
    };
    const result = computeScore(signals);
    expect(result.score).toBe(3.5);
    expect(result.verdict).toBe('MAYBE');
  });

  it('weighted formula: priceVsRating (0.25) only → score 2.5 → GO', () => {
    const signals: PlaceSignals = {
      reviewCountPenalty: 0,
      priceVsRating: 1,
      regretKeywordRatio: 0,
      photoCountPenalty: 0,
      oneTimeReviewerPct: 0,
    };
    const result = computeScore(signals);
    expect(result.score).toBe(2.5);
    expect(result.verdict).toBe('GO');
  });
});
