# Story 1.2: Scoring Engine

Status: done

## Story

As a user,
I want the app to compute a deterministic Tourist Trap Score from place signals,
So that the same place always receives the same verdict and I can trust the result.

## Acceptance Criteria

1. **Given** valid signal inputs `{ reviewCountPenalty, priceVsRating, regretKeywordRatio, photoCountPenalty, oneTimeReviewerPct }` all normalised 0–1
   **When** `scoringEngine.computeScore(signals)` is called
   **Then** it returns a `ScoringResult` whose `score` is in the range 0.0–10.0, rounded to exactly 1 decimal place, computed as:
   `Math.round(((signals.reviewCountPenalty × 0.20) + (signals.priceVsRating × 0.25) + (signals.regretKeywordRatio × 0.35) + (signals.photoCountPenalty × 0.10) + (signals.oneTimeReviewerPct × 0.10)) × 10 × 10) / 10`
   — all weights sourced from `src/constants/scoring.ts`; no magic numbers in the function body

2. **Given** the same signal inputs are provided on two separate calls
   **When** `computeScore` executes
   **Then** both calls return `ScoringResult` objects with identical `score`, `verdict` values — no randomness, no timestamp variance, no session dependency

3. **Given** a computed score value
   **When** `scoringEngine.classifyVerdict(score)` is called
   **Then** `score ≤ THRESHOLD_GO_MAX (3)` → `'GO'`; `score ≤ THRESHOLD_MAYBE_MAX (6)` → `'MAYBE'`; `score > THRESHOLD_MAYBE_MAX` → `'AVOID'`; thresholds sourced exclusively from `src/constants/scoring.ts` — not hardcoded

4. **Given** boundary values at verdict thresholds
   **When** `classifyVerdict` is called with exactly `3.0`, `4.0`, and `7.0`
   **Then** `3.0` → `'GO'`; `4.0` → `'MAYBE'`; `7.0` → `'AVOID'`

5. **Given** `scoringEngine.ts` is a pure function module in `src/core/` with imports ONLY from `src/constants/` and `src/types/`
   **When** Jest unit tests run in `src/core/scoringEngine.test.ts`
   **Then** scoring formula, rounding, determinism, all three verdict classification branches, all three boundary values (3.0, 4.0, 7.0), and `UNKNOWN` passthrough are all covered; zero failures

## Tasks / Subtasks

- [x] **Task 1 — Implement `classifyVerdict`** (AC: #3, #4)
  - [x] Export `classifyVerdict(score: number): Verdict` from `src/core/scoringEngine.ts`
  - [x] Use `THRESHOLD_GO_MAX` and `THRESHOLD_MAYBE_MAX` from `@/constants/scoring`; no hardcoded numbers
  - [x] Boundary: `score ≤ THRESHOLD_GO_MAX` → `'GO'`; `score ≤ THRESHOLD_MAYBE_MAX` → `'MAYBE'`; else `'AVOID'`

- [x] **Task 2 — Implement `computeScore`** (AC: #1, #2)
  - [x] Replace the `throw new Error('Not implemented')` stub
  - [x] Apply weighted formula using named weight constants; multiply by 10; round to 1 decimal (`Math.round(raw * 10) / 10`)
  - [x] Call `classifyVerdict` internally to set `verdict`
  - [x] Return `ScoringResult` with `score`, `verdict`, `reasons: []`, `confidence: undefined` — reasons/confidence populated in Story 1.4
  - [x] Remove the `export type { ScoringResult }` re-export — consumers import from `@/types/scoring` directly

- [x] **Task 3 — Write unit tests** (AC: #5)
  - [x] Create `src/core/scoringEngine.test.ts`
  - [x] Cover: formula correctness (known input → known output), rounding (1 decimal), determinism (two identical calls → identical result), all 3 verdict branches (all-low signals → GO, mid signals → MAYBE, all-high → AVOID), boundary values exactly 3.0/4.0/7.0, UNKNOWN passthrough (see Dev Notes)
  - [x] Confirm `npx jest src/core/scoringEngine.test.ts --no-coverage --forceExit` exits 0

## Dev Notes

### Formula (ARCH-19 — locked)

```typescript
// raw weighted sum — range 0–1
const raw =
  signals.reviewCountPenalty * WEIGHT_REVIEW_COUNT +
  signals.priceVsRating      * WEIGHT_PRICE_VS_RATING +
  signals.regretKeywordRatio * WEIGHT_REGRET_KEYWORD +
  signals.photoCountPenalty  * WEIGHT_PHOTO_COUNT +
  signals.oneTimeReviewerPct * WEIGHT_ONE_TIME_REVIEWER;

// scale to 0–10, round to 1 decimal
const score = Math.round(raw * 10 * 10) / 10;
```

> `Math.round(raw * 10 * 10) / 10` — multiply by 100, round to integer, divide by 10 gives one decimal place. This is numerically equivalent to `parseFloat((raw * 10).toFixed(1))` but avoids locale-dependent string conversion.

### Boundary Convention (from Story 1.1 review — locked)

```
score ≤ THRESHOLD_GO_MAX   (3)  →  GO
score ≤ THRESHOLD_MAYBE_MAX (6) →  MAYBE
score > THRESHOLD_MAYBE_MAX     →  AVOID
```

Test cases required by AC4:
- `classifyVerdict(3.0)` → `'GO'`
- `classifyVerdict(4.0)` → `'MAYBE'`
- `classifyVerdict(7.0)` → `'AVOID'`

### UNKNOWN Passthrough

`computeScore` does **not** produce `UNKNOWN` verdicts — that is Story 1.4's responsibility (reason generation + withhold logic). If called with edge-case inputs, `computeScore` always returns GO/MAYBE/AVOID. The `UNKNOWN` passthrough test verifies that `classifyVerdict` is never called with a string — it only accepts `number`.

### ScoringResult Type (established in Story 1.1 — do not redefine)

```typescript
// src/types/scoring.ts — already exists, DO NOT duplicate
export type ScoringResult = {
  score: number;
  verdict: Verdict;
  reasons: string[]; // [] in this story; ≥2 populated in Story 1.4
  confidence?: 'HIGH' | 'MEDIUM'; // undefined in this story; populated in Story 1.4
};
```

`computeScore` in this story returns `{ score, verdict, reasons: [], confidence: undefined }`. Story 1.4 will update `computeScore` to also populate `reasons` and `confidence`.

### File State After Story 1.1

Current stub at `src/core/scoringEngine.ts`:
```typescript
// TODO: implement in Epic 1 Story 1.2
import type { PlaceSignals } from '@/types/signals';
import type { ScoringResult } from '@/types/scoring';

export type { ScoringResult };  // ← REMOVE this line in this story

export function computeScore(_signals: PlaceSignals): ScoringResult {
  // stub — implemented in Story 1.2
  throw new Error('Not implemented');
}
// ← ADD classifyVerdict export here
```

**Changes required:**
1. Remove `export type { ScoringResult }` — consumers use `@/types/scoring` directly
2. Add `import type { Verdict } from '@/types/verdict'`
3. Add weight + threshold constant imports from `@/constants/scoring`
4. Implement `computeScore` and add `classifyVerdict`

### Allowed Imports (enforced — pure function, no I/O)

```typescript
import type { PlaceSignals } from '@/types/signals';
import type { Verdict } from '@/types/verdict';
import type { ScoringResult } from '@/types/scoring';
import {
  WEIGHT_REVIEW_COUNT,
  WEIGHT_PRICE_VS_RATING,
  WEIGHT_REGRET_KEYWORD,
  WEIGHT_PHOTO_COUNT,
  WEIGHT_ONE_TIME_REVIEWER,
  THRESHOLD_GO_MAX,
  THRESHOLD_MAYBE_MAX,
} from '@/constants/scoring';
```

No other imports permitted. No `Date`, `Math.random`, no async, no side effects.

### Test File Template

```typescript
// src/core/scoringEngine.test.ts
import { computeScore, classifyVerdict } from './scoringEngine';
import type { PlaceSignals } from '@/types/signals';

const ALL_LOW: PlaceSignals = {
  reviewCountPenalty: 0,
  priceVsRating: 0,
  regretKeywordRatio: 0,
  photoCountPenalty: 0,
  oneTimeReviewerPct: 0,
}; // score = 0.0 → GO

const ALL_HIGH: PlaceSignals = {
  reviewCountPenalty: 1,
  priceVsRating: 1,
  regretKeywordRatio: 1,
  photoCountPenalty: 1,
  oneTimeReviewerPct: 1,
}; // score = 10.0 → AVOID

// Use a known fixture to verify exact formula output:
// signals = { 0.5, 0.5, 0.5, 0.5, 0.5 }
// raw = 0.5 * (0.20+0.25+0.35+0.10+0.10) = 0.5 * 1.0 = 0.5
// score = Math.round(0.5 * 100) / 10 = Math.round(50) / 10 = 5.0 → MAYBE
const MID: PlaceSignals = {
  reviewCountPenalty: 0.5,
  priceVsRating: 0.5,
  regretKeywordRatio: 0.5,
  photoCountPenalty: 0.5,
  oneTimeReviewerPct: 0.5,
};
```

Required test cases:
- `computeScore(ALL_LOW).score === 0.0` and `.verdict === 'GO'`
- `computeScore(ALL_HIGH).score === 10.0` and `.verdict === 'AVOID'`
- `computeScore(MID).score === 5.0` and `.verdict === 'MAYBE'`
- Determinism: two calls with same inputs return identical `score` and `verdict`
- Rounding: verify output has exactly 1 decimal (e.g., `5.0`, not `5.03333`)
- `classifyVerdict(3.0) === 'GO'`
- `classifyVerdict(4.0) === 'MAYBE'`
- `classifyVerdict(7.0) === 'AVOID'`
- `computeScore(MID).reasons` is `[]` (Story 1.4 placeholder)

### Dependency Direction (enforced)

```
constants → types → [scoringEngine] → services → store → components → app
```

`src/core/scoringEngine.ts` imports ONLY from `src/types/` and `src/constants/`. Zero external npm imports. No `react`, no `expo`, no async.

### No Magic Numbers

Every numeric literal in the function body is prohibited. Use:
- `WEIGHT_REVIEW_COUNT`, `WEIGHT_PRICE_VS_RATING`, `WEIGHT_REGRET_KEYWORD`, `WEIGHT_PHOTO_COUNT`, `WEIGHT_ONE_TIME_REVIEWER` for weights
- `THRESHOLD_GO_MAX`, `THRESHOLD_MAYBE_MAX` for classification
- The only bare numeric literals allowed: `10` in the `× 10` scaling factor (score range) and `100` in the rounding operation

### Stack (locked — do not deviate)

- Expo SDK 55, RN 0.83.2, React 19.2, TypeScript strict mode
- Jest + jest-expo for tests (already configured in `package.json`)
- Path alias `@/` resolves to `src/` via `tsconfig.json` `paths`
- Run tests: `npx jest src/core/scoringEngine.test.ts --no-coverage --forceExit`

### Previous Story Intelligence (Story 1.1)

- `src/types/scoring.ts` created — `ScoringResult` type lives here
- `src/types/location.ts` created — `LatLng` lives here
- `src/constants/scoring.ts` created with all locked constants including weight values and thresholds
- `src/constants/scoring.test.ts` verifies weights sum to 1.0 — do not break this
- `src/core/scoringEngine.ts` currently throws — replace the throw in this story
- `tsc --noEmit` must exit zero after this story
- Boundary convention for thresholds was locked in Story 1.1 code review: `≤` for GO and MAYBE (not `<`)

## Dev Agent Record

### Agent Model Used

claude-sonnet-4-6

### Debug Log References

None — implementation was straightforward.

### Completion Notes List

- Implemented `classifyVerdict` and `computeScore` in `src/core/scoringEngine.ts` using only imports from `@/constants/scoring`, `@/types/signals`, `@/types/verdict`, and `@/types/scoring` (no external npm, no I/O)
- Removed `export type { ScoringResult }` re-export as specified
- Rounding test predicate changed from `score % 0.1 ≈ 0` (floating-point unsafe) to `Number.isInteger(score * 10)` (correct and deterministic)
- 16/16 tests pass; `tsc --noEmit` exits 0

### File List

- `src/core/scoringEngine.ts` (modified — implement computeScore and classifyVerdict)
- `src/core/scoringEngine.test.ts` (new — unit tests)

### Review Findings

- [x] [Review][Defer] Out-of-range signal inputs not clamped [src/core/scoringEngine.ts:20-25] — deferred, signals outside [0,1] produce scores outside [0,10]; Story 1.3 signal extraction should clamp inputs
- [x] [Review][Defer] NaN propagation silently returns 'AVOID' [src/core/scoringEngine.ts:14-17] — deferred, if any signal field is NaN, all threshold comparisons fail and function returns 'AVOID'; Story 1.3 signal validation concern
- [x] [Review][Defer] MIN_REASONS_FOR_VERDICT constant unused in engine [src/constants/scoring.ts:15] — deferred, will be used in Story 1.4 reason generation + UNKNOWN logic
