import type { Verdict, CachedVerdict } from './verdict';
import type { ApiError, Result } from './api';
import type { SystemState } from './system';
import type { PlaceSignals } from './signals';
import type { UpgradeCandidate } from './upgrade';

// ── Verdict ──────────────────────────────────────────────────────────────────
describe('Verdict type', () => {
  it('accepts all four verdict literals', () => {
    const go: Verdict = 'GO';
    const maybe: Verdict = 'MAYBE';
    const avoid: Verdict = 'AVOID';
    const unknown: Verdict = 'UNKNOWN';
    expect([go, maybe, avoid, unknown]).toHaveLength(4);
  });
});

// ── CachedVerdict ─────────────────────────────────────────────────────────────
describe('CachedVerdict shape', () => {
  it('accepts a valid GO verdict', () => {
    const v: CachedVerdict = {
      placeId: 'place_123',
      score: 2.5,
      verdict: 'GO',
      reasons: ['Low crowd signals', 'Reasonable pricing'],
      distanceMeters: 120,
      computedAt: Date.now(),
      confidence: 'HIGH',
    };
    expect(v.verdict).toBe('GO');
    expect(v.reasons).toHaveLength(2);
  });

  it('accepts a valid UNKNOWN verdict with null score and empty reasons', () => {
    const v: CachedVerdict = {
      placeId: 'place_456',
      score: null,
      verdict: 'UNKNOWN',
      reasons: [],
      distanceMeters: 300,
      computedAt: Date.now(),
    };
    expect(v.score).toBeNull();
    expect(v.reasons).toHaveLength(0);
    expect(v.confidence).toBeUndefined();
  });

  it('confidence field is optional', () => {
    const v: CachedVerdict = {
      placeId: 'place_789',
      score: 5.0,
      verdict: 'MAYBE',
      reasons: ['Mixed reviews', 'High photo count'],
      distanceMeters: 500,
      computedAt: Date.now(),
    };
    expect(v.confidence).toBeUndefined();
  });
});

// ── Result<T> ─────────────────────────────────────────────────────────────────
describe('Result<T> type', () => {
  it('accepts ok: true with data', () => {
    const r: Result<string> = { ok: true, data: 'hello' };
    expect(r.ok).toBe(true);
    if (r.ok) expect(r.data).toBe('hello');
  });

  it('accepts ok: false with ApiError', () => {
    const errors: ApiError[] = ['timeout', 'network', 'quota', 'unknown'];
    errors.forEach((error) => {
      const r: Result<string> = { ok: false, error };
      expect(r.ok).toBe(false);
      if (!r.ok) expect(errors).toContain(r.error);
    });
  });
});

// ── SystemState ───────────────────────────────────────────────────────────────
describe('SystemState type', () => {
  it('accepts all five system states', () => {
    const states: SystemState[] = ['LOADING', 'READY', 'PARTIAL', 'DEGRADED', 'UNKNOWN'];
    expect(states).toHaveLength(5);
  });
});

// ── PlaceSignals ──────────────────────────────────────────────────────────────
describe('PlaceSignals shape', () => {
  it('accepts a valid signal object with all five normalised fields', () => {
    const s: PlaceSignals = {
      reviewCountPenalty: 0.4,
      priceVsRating: 0.6,
      regretKeywordRatio: 0.2,
      photoCountPenalty: 0.1,
      oneTimeReviewerPct: 0.3,
    };
    const fields = Object.keys(s);
    expect(fields).toHaveLength(5);
  });
});

// ── UpgradeCandidate ──────────────────────────────────────────────────────────
describe('UpgradeCandidate shape', () => {
  it('accepts a valid upgrade candidate with GO verdict and deltaScore', () => {
    const u: UpgradeCandidate = {
      placeId: 'upgrade_abc',
      verdict: 'GO',
      score: 1.5,
      reasons: ['Quiet atmosphere', 'Local favourite'],
      distanceMeters: 350,
      deltaScore: 4.5,
    };
    expect(u.verdict).toBe('GO');
    expect(u.deltaScore).toBeGreaterThanOrEqual(2.0);
  });
});
