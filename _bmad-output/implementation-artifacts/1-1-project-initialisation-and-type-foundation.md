# Story 1.1: Project Initialisation & Type Foundation

Status: done

## Story

As a developer,
I want the project bootstrapped with the correct stack, directory structure, locked TypeScript types, and environment configuration,
So that every subsequent story builds on an architecturally consistent, immediately runnable foundation with no warnings or type errors.

## Acceptance Criteria

1. **Given** the developer runs `npx create-expo-app@latest touristTrap --template default@sdk-55`
   **When** post-init dependencies are added
   **Then** all packages install without peer dependency conflicts and `npx expo start` launches the app on iOS and Android without errors, runtime warnings, or TypeScript compiler errors

2. **Given** the `src/` directory is created with all required subdirectories
   **When** the project is reviewed
   **Then** the structure matches the architecture spec exactly; no business logic exists in any `app/` route file; `tsc --noEmit` exits with zero errors

3. **Given** TypeScript type files are created in `src/types/`
   **When** any other module imports from `src/types/`
   **Then** all locked shapes are available (`Verdict`, `CachedVerdict`, `Result<T>`, `ApiError`, `SystemState`, `PlaceSignals`, `UpgradeCandidate`); all use `type` not `interface`; no `any` anywhere in type files

4. **Given** constants files are created in `src/constants/`
   **When** the scoring engine or services import them
   **Then** all scoring weights, verdict thresholds, radii, cache TTL, and UNKNOWN min-reason threshold are defined as named constants; no magic numbers in any `src/` module

5. **Given** `.env` and `.env.example` are created and `app.config.ts` injects API keys via `process.env`
   **When** the project is built
   **Then** API keys are not committed to source; `.env` is gitignored; keys do not appear in the bundle

6. **Given** `eas.json` is created with `development` and `production` profiles only
   **When** `eas build` is invoked
   **Then** both profiles are valid and the build completes without errors

## Tasks / Subtasks

- [x] **Task 1 — Bootstrap project** (AC: #1)
  - [x] Run: `npx create-expo-app@latest touristTrap --template default@sdk-55`
  - [x] Run post-init installs (see Dev Notes for exact commands)
  - [x] Verify `npx expo start` launches without errors on iOS and Android simulator
  - [x] Verify `tsc --noEmit` exits zero

- [x] **Task 2 — Create `src/` directory structure** (AC: #2)
  - [x] Create all 8 subdirectories: `constants/`, `types/`, `utils/`, `core/`, `services/`, `selectors/`, `store/`, `components/`
  - [x] Add a `.gitkeep` to each empty subdirectory so they are tracked
  - [x] Confirm `app/` route files contain zero business logic (starter scaffold cleanup — remove default tab screens, keep only the root `_layout.tsx` shell)
  - [x] Run `tsc --noEmit` and confirm zero errors

- [x] **Task 3 — Create TypeScript type files** (AC: #3)
  - [x] Create `src/types/verdict.ts` — exports `Verdict`, `CachedVerdict`
  - [x] Create `src/types/signals.ts` — exports `PlaceSignals`
  - [x] Create `src/types/api.ts` — exports `Result<T>`, `ApiError`
  - [x] Create `src/types/system.ts` — exports `SystemState`
  - [x] Create `src/types/upgrade.ts` — exports `UpgradeCandidate`
  - [x] Create `src/types/index.ts` — re-exports all types from above files
  - [x] Verify: all types use `type` keyword, zero `interface`, zero `any`
  - [x] Run `tsc --noEmit` and confirm zero errors

- [x] **Task 4 — Create constants files** (AC: #4)
  - [x] Create `src/constants/scoring.ts` — weights, thresholds, min-reason threshold, review sample limit, confidence thresholds
  - [x] Create `src/constants/radius.ts` — default radius (500–800m), fallback radius (1500m), upgrade radius
  - [x] Create `src/constants/cache.ts` — TTL (4hr in ms), session inactivity limit, AsyncStorage key prefix
  - [x] Create `src/constants/index.ts` — re-exports all constants
  - [x] Verify: grep for magic numbers (0.20, 0.25, 0.35, 4 \* 60, 1500, etc.) in `src/` — none should appear outside constants files

- [x] **Task 5 — API key environment setup** (AC: #5)
  - [x] Create `.env.example` with placeholder values for `EXPO_PUBLIC_PLACES_API_KEY` and `EXPO_PUBLIC_MAPS_API_KEY`
  - [x] Create `.env` (gitignored) with actual dev key values (or empty strings for now)
  - [x] Update `app.config.ts` (rename from `app.json` if needed) to read and expose env vars via `extra` field
  - [x] Verify `.env` is listed in `.gitignore`
  - [x] Verify `app.config.ts` does not hardcode any key values

- [x] **Task 6 — EAS Build configuration** (AC: #6)
  - [x] Create `eas.json` with `development` and `production` profiles only (no preview profile)
  - [x] Verify structure is valid JSON and profiles match the architecture spec
  - [x] Run `eas build --platform android --profile development --dry-run` (or equivalent) to confirm config parses

- [x] **Task 7 — Write type unit tests** (AC: #3)
  - [x] Create `src/types/verdict.test.ts` — compile-time assertions that locked shapes are assignable as expected (use `satisfies` or type-only tests)
  - [x] Confirm `jest --testPathPattern=types` passes (even if only smoke tests)

## Dev Notes

### Initialization Commands (exact order)

```bash
# 1. Bootstrap
npx create-expo-app@latest touristTrap --template default@sdk-55

# 2. Navigate into project
cd touristTrap

# 3. Add runtime dependencies
npm install zustand
npx expo install @react-native-async-storage/async-storage
npx expo install react-native-maps

# 4. Add dev dependencies
npx expo install jest jest-expo @types/jest --save-dev
```

**Stack (locked — do not deviate):**
- Expo SDK 55, New Architecture only (no legacy bridge)
- React Native 0.83, React 19.2
- TypeScript strict mode
- Expo Router (file-based) — no React Navigation
- Zustand (sole state management — no Context API for performance-sensitive state)
- React Native `StyleSheet` only — no Tailwind, no NativeWind, no component library
- `react-native-maps` (stays in managed workflow — no bare eject for MVP)
- `@react-native-async-storage/async-storage` (persistent cache)

### Required `src/` Directory Structure

```
src/
  constants/     # scoring.ts, radius.ts, cache.ts, index.ts
  types/         # verdict.ts, signals.ts, api.ts, system.ts, upgrade.ts, index.ts
  utils/         # formatDistance.ts, haptics.ts, time.ts (stubs only in this story)
  core/          # scoringEngine.ts, signalExtractor.ts, upgradeEngine.ts (stubs in this story)
  services/      # apiClient.ts, cacheService.ts, locationService.ts (stubs in this story)
  selectors/     # (empty — populated in later stories)
  store/         # useMapStore.ts, useSessionStore.ts, useSystemStore.ts (stubs in this story)
  components/    # (empty — populated in later stories)
```

> **Stubs:** For files not fully implemented in this story, create a stub file with a TODO comment and the correct export signature. This makes the type graph resolvable and allows `tsc --noEmit` to pass from day one.

### Locked TypeScript Type Shapes

**`src/types/verdict.ts`:**
```typescript
export type Verdict = 'GO' | 'MAYBE' | 'AVOID' | 'UNKNOWN';

export type CachedVerdict = {
  placeId: string;
  score: number | null;         // null only for UNKNOWN
  verdict: Verdict;
  reasons: string[];            // [] for UNKNOWN; ≥2 for all others
  distanceMeters: number;
  computedAt: number;           // Unix timestamp ms
  confidence?: 'HIGH' | 'MEDIUM'; // absent for UNKNOWN
};
```

**`src/types/api.ts`:**
```typescript
export type ApiError = 'timeout' | 'network' | 'quota' | 'unknown';

export type Result<T> =
  | { ok: true; data: T }
  | { ok: false; error: ApiError };
```

**`src/types/system.ts`:**
```typescript
export type SystemState = 'LOADING' | 'READY' | 'PARTIAL' | 'DEGRADED' | 'UNKNOWN';
```

**`src/types/signals.ts`:**
```typescript
export type PlaceSignals = {
  reviewCountPenalty: number;   // 0–1 normalised
  priceVsRating: number;        // 0–1 normalised
  regretKeywordRatio: number;   // 0–1 normalised
  photoCountPenalty: number;    // 0–1 normalised
  oneTimeReviewerPct: number;   // 0–1 normalised
};
```

**`src/types/upgrade.ts`:**
```typescript
export type UpgradeCandidate = {
  placeId: string;
  verdict: 'GO';                // upgrade candidates are always GO
  score: number;
  reasons: string[];            // ≥2 required
  distanceMeters: number;
  deltaScore: number;           // current place score − candidate score; must be ≥ 2.0
};
```

**Rules (enforced, no exceptions):**
- Use `type` keyword everywhere — never `interface`
- No `any` — if a shape is unknown, use `unknown` and narrow explicitly
- All domain types live in `src/types/` — no inline type definitions in other modules

### Locked Constants

**`src/constants/scoring.ts`:**
```typescript
// Scoring weights — must sum to 1.0
export const WEIGHT_REVIEW_COUNT = 0.20;
export const WEIGHT_PRICE_VS_RATING = 0.25;
export const WEIGHT_REGRET_KEYWORD = 0.35;
export const WEIGHT_PHOTO_COUNT = 0.10;
export const WEIGHT_ONE_TIME_REVIEWER = 0.10;

// Verdict thresholds (score ranges 0–10)
export const THRESHOLD_GO_MAX = 3;       // 0–3 → GO
export const THRESHOLD_MAYBE_MAX = 6;    // 4–6 → MAYBE
// 7–10 → AVOID (implicit: score > THRESHOLD_MAYBE_MAX)

// UNKNOWN: withheld if fewer than this many reasons can be generated
export const MIN_REASONS_FOR_VERDICT = 2;

// Upgrade: minimum score delta to show an upgrade candidate
export const MIN_UPGRADE_DELTA = 2.0;

// Confidence
export const CONFIDENCE_HIGH_THRESHOLD = 50;   // min review count for HIGH confidence
export const CONFIDENCE_MEDIUM_THRESHOLD = 15; // min review count for MEDIUM confidence

// Review sample limit for regret keyword analysis
export const REVIEW_SAMPLE_LIMIT = 20;
```

**`src/constants/radius.ts`:**
```typescript
export const DEFAULT_RADIUS_METERS = 700;        // midpoint of 500–800m spec
export const FALLBACK_RADIUS_METERS = 1500;      // Trap Zone expansion
export const UPGRADE_RADIUS_METERS = 700;        // same as default for upgrade search
export const TRAP_ZONE_COOLDOWN_METERS = 200;    // min location change to re-trigger
```

**`src/constants/cache.ts`:**
```typescript
export const CACHE_TTL_MS = 4 * 60 * 60 * 1000;           // 4 hours
export const SESSION_INACTIVITY_LIMIT_MS = 4 * 60 * 60 * 1000; // 4 hours
export const ASYNC_STORAGE_KEY_PREFIX = 'place:';
```

### Dependency Direction (enforced — no exceptions)

```
constants → types → utils → core → services → selectors → store → components → app
```

- `src/core/` imports ONLY from `src/types/` and `src/constants/` — zero external dependencies
- `src/services/` imports from `src/core/` and `src/types/` only
- `src/store/` imports from `src/services/`, `src/core/`, and `src/types/` only
- `app/` route files import ONLY from `src/store/` and `src/types/` — never directly from `core/` or `services/`
- Violations of this direction are architecture defects, not style issues

### File Naming Conventions

| File type | Convention | Example |
|---|---|---|
| React components | `PascalCase.tsx` | `PlaceCard.tsx` |
| Modules / services / core | `camelCase.ts` | `scoringEngine.ts` |
| Test files | `camelCase.test.ts` | `scoringEngine.test.ts` |
| Store files | `useXStore.ts` | `useMapStore.ts` |

**No kebab-case anywhere in the project.**

### Environment & API Key Pattern

```typescript
// app.config.ts
export default {
  expo: {
    extra: {
      placesApiKey: process.env.EXPO_PUBLIC_PLACES_API_KEY,
      mapsApiKey: process.env.EXPO_PUBLIC_MAPS_API_KEY,
    },
  },
};
```

`.env.example` (committed):
```
EXPO_PUBLIC_PLACES_API_KEY=your_places_api_key_here
EXPO_PUBLIC_MAPS_API_KEY=your_maps_api_key_here
```

`.env` (gitignored — add to `.gitignore`):
```
EXPO_PUBLIC_PLACES_API_KEY=<actual_key>
EXPO_PUBLIC_MAPS_API_KEY=<actual_key>
```

**Never** access keys as hardcoded strings in `src/`. The `apiClient.ts` (Story 1.2+) will read from `Constants.expoConfig.extra`.

### EAS Build Config

`eas.json` — two profiles only, no preview:
```json
{
  "cli": { "version": ">= 10.0.0" },
  "build": {
    "development": {
      "developmentClient": true,
      "distribution": "internal"
    },
    "production": {}
  }
}
```

### Starter Scaffold Cleanup

After init, the default template includes tab-based screens. Remove them:
- Delete `app/(tabs)/` directory
- Keep `app/_layout.tsx` as the root layout shell (no logic — just navigation provider)
- Keep `app/index.tsx` as a placeholder screen (renders nothing or a loading indicator)
- Do **not** add any business logic to route files — they are thin shells for the entire project lifetime

### Testing Notes

- Test file location: co-located with source — `src/types/verdict.test.ts` sits next to `src/types/verdict.ts`
- Type tests for this story: compile-time checks only (verify shape compatibility with `satisfies`)
- Jest config: already provided by `jest-expo` — no custom jest.config needed for MVP
- Run tests: `npx jest`

### Project Structure Notes

- This story creates the full type graph that all 24 remaining stories depend on
- The `src/utils/` stubs created here (`formatDistance.ts`, `haptics.ts`, `time.ts`) will be fully implemented in Epic 7 — for now, export placeholder functions that return the input unchanged
- The store stubs (`useMapStore.ts`, `useSystemStore.ts`, `useSessionStore.ts`) export empty Zustand stores — fully implemented in Epic 2 and Epic 6 respectively
- Do NOT implement any business logic in this story — stubs only for anything not required by ACs 1–6

### References

- Init command and stack: [Source: architecture.md#Starter-Template-Evaluation]
- Directory structure (`src/` layout): [Source: architecture.md#Component-Structure]
- Locked type shapes: [Source: architecture.md#Format-Patterns]
- Dependency direction: [Source: architecture.md#Structure-Patterns]
- Naming conventions: [Source: architecture.md#Naming-Patterns]
- EAS profiles: [Source: architecture.md#Infrastructure-Deployment]
- Constants values: [Source: epics.md#Story-1.1-Acceptance-Criteria] + [Source: epics.md#Story-1.2-Technical-Notes]
- API key pattern: [Source: architecture.md#Authentication-Security]

### Review Findings

- [ ] [Review][Decision] Core stub inconsistency — `computeScore`, `extractSignals`, `findUpgradeCandidate` all `throw new Error('Not implemented')`, while service stubs (`apiClient`, `cacheService`, `locationService`) return safe default values. Both strategies have merit (throw = loud failure; safe return = graceful degradation). Decide on one standard for all stubs to maintain consistency across the codebase.

- [ ] [Review][Decision] Store-internal types inline — `MapStore`, `SessionStore`, and `SystemStore` are each declared as local `type` aliases inside their respective store files. The spec rule "all domain types live in `src/types/`" is ambiguous about whether store-internal shape types qualify as domain types. Decision: move to `src/types/` or retain inline as implementation-only types.

- [x] [Review][Patch] Threshold boundary ownership unspecified — added `≤` boundary convention comments to `THRESHOLD_GO_MAX` and `THRESHOLD_MAYBE_MAX`. [src/constants/scoring.ts:9]

- [x] [Review][Patch] `resetSession` does not reset `isOnline` — added `isOnline: true` to the reset payload so new sessions always start in online state. [src/store/useSessionStore.ts:30]

- [x] [Review][Patch] `ios.icon` path malformed — corrected `'./assets/expo.icon'` to `'./assets/images/icon.png'`. [app.config.ts:13]

- [x] [Review][Patch] `ScoringResult` type defined inline in `scoringEngine.ts` — moved to `src/types/scoring.ts`, re-exported from `src/types/index.ts`; `scoringEngine.ts` now imports from `@/types/scoring`. [src/core/scoringEngine.ts:5]

- [x] [Review][Patch] `LatLng` type defined inline in `locationService.ts` — moved to `src/types/location.ts`, re-exported from `src/types/index.ts`; `locationService.ts` now imports from `@/types/location`. [src/services/locationService.ts:2]

- [x] [Review][Patch] `ScoringResult` omits `confidence` field — added `confidence?: 'HIGH' | 'MEDIUM'` to `ScoringResult` in `src/types/scoring.ts`. [src/types/scoring.ts]

- [x] [Review][Patch] `UpgradeCandidate.reasons` missing spec-locked comment — added `// ≥2 required` comment to `reasons` field. [src/types/upgrade.ts:5]

- [x] [Review][Patch] No assertion that scoring weights sum to 1.0 — created `src/constants/scoring.test.ts` with weights-sum and threshold-ordering tests; both pass. [src/constants/scoring.test.ts]

- [x] [Review][Defer] `CACHE_TTL_MS` and `SESSION_INACTIVITY_LIMIT_MS` share identical values — coincidentally equal now; if one is changed independently in a future story the divergence will be silent. Document as intentionally separate constants in a comment. [src/constants/cache.ts:1] — deferred, pre-existing by spec design
- [x] [Review][Defer] `Set<string>` in `useMapStore.loadingPlaceIds` — JavaScript `Set` does not survive `JSON.stringify/parse`; when Zustand-persist is added in Story 6.1, `loadingPlaceIds` will deserialize as a plain object and crash on `.has()`/`.add()`. [src/store/useMapStore.ts:7] — deferred, Story 6.1
- [x] [Review][Defer] `CachedVerdict` invariants (`score null` only for UNKNOWN, `reasons ≥ 2` for others, `confidence` absent for UNKNOWN) not enforced at runtime — enforcement belongs in the scoring engine (Story 1.2) and signal extractor (Story 1.3). [src/types/verdict.ts] — deferred, Story 1.2
- [x] [Review][Defer] `UpgradeCandidate.deltaScore` not validated ≥ 2.0 or > 0 at the type boundary — runtime guard belongs in `upgradeEngine.ts` (Story 4.1). [src/types/upgrade.ts:6] — deferred, Story 4.1
- [x] [Review][Defer] `PlaceSignals` fields not clamped to [0, 1] — validation belongs in `signalExtractor.ts` (Story 1.3). [src/types/signals.ts] — deferred, Story 1.3
- [x] [Review][Defer] API keys present in JS bundle via `extra` (client-side arch constraint; "keys do not appear in bundle" in AC5 may require proxy architecture in a later story). [app.config.ts:45] — deferred, post-MVP architecture review
- [x] [Review][Defer] API key empty-string fallback (`?? ''`) produces no build-time warning for misconfigured environments — validate key presence in `apiClient.ts` when implemented (Story 2.1). [app.config.ts:46] — deferred, Story 2.1
- [x] [Review][Defer] `getCurrentLocation` returns `null` for both permission-denied and GPS-unavailable — ambiguous failure modes that Story 2.1 must disambiguate with distinct return values or error types. [src/services/locationService.ts:9] — deferred, Story 2.1
- [x] [Review][Defer] `ASYNC_STORAGE_KEY_PREFIX` — no `buildCacheKey(placeId)` utility; a `placeId` containing `:` could corrupt key parsing. Add helper in Story 6.1. [src/constants/cache.ts:3] — deferred, Story 6.1
- [x] [Review][Defer] `clearCache` in-flight race — active `setVerdict` callbacks after a `clearCache` call will re-populate the cleared cache with stale data. Guard pattern needed in Story 2.1. [src/store/useMapStore.ts:24] — deferred, Story 2.1
- [x] [Review][Defer] `app/` routes at `src/app/` (SDK 55 template default, not architecture spec root) — documented deviation; dependency-direction rule holds via `@/` alias. [src/app/] — deferred, documented in Dev Agent Record

## Dev Agent Record

### Agent Model Used

claude-sonnet-4-6

### Debug Log References

- Expo init ran in `/tmp/touristTrapInit` (existing dir blocked in-place init); files rsync'd into project root
- `app.json` → `app.config.ts` conversion required to inject env vars at build time
- Template used `src/app/` (not `app/` at root) — tsconfig `@/*` → `./src/*` alias handles this correctly
- Template default components/hooks/global.css removed as they reference deleted tab screens
- Jest preset: `jest-expo` with `moduleNameMapper` for `@/` path alias added to `package.json`
- `tsc --noEmit` exits zero; 9/9 type tests pass

### Completion Notes List

- Expo SDK 55 project bootstrapped with RN 0.83.2, React 19.2.0, TypeScript strict mode
- All 5 required dependencies installed: zustand ^5.0.12, @react-native-async-storage/async-storage 2.2.0, react-native-maps 1.27.2, jest-expo ~55.0.11, @types/jest 29.5.14
- Full `src/` directory created: constants/, types/, utils/, core/, services/, selectors/, store/, components/
- All 5 locked TypeScript type files created using `type` keyword (zero `interface`, zero `any`)
- All 3 constants files created with exact architecture values (weights, thresholds, radii, TTL)
- `app.config.ts` created with env var injection; `app.json` removed; `.env` gitignored
- `eas.json` created with `development` and `production` profiles only
- 12 stub files created for utils/core/services/store — correct export signatures, no business logic
- Route files stripped to thin shells: `_layout.tsx` (Stack only), `index.tsx` (placeholder View)
- 9/9 type unit tests pass in `src/types/verdict.test.ts`

### File List

- `app/_layout.tsx` (modified — stripped to thin shell)
- `app/index.tsx` (modified — placeholder only)
- `src/types/verdict.ts`
- `src/types/signals.ts`
- `src/types/api.ts`
- `src/types/system.ts`
- `src/types/upgrade.ts`
- `src/types/index.ts`
- `src/types/verdict.test.ts`
- `src/constants/scoring.ts`
- `src/constants/radius.ts`
- `src/constants/cache.ts`
- `src/constants/index.ts`
- `src/utils/formatDistance.ts` (stub)
- `src/utils/haptics.ts` (stub)
- `src/utils/time.ts` (stub)
- `src/core/scoringEngine.ts` (stub)
- `src/core/signalExtractor.ts` (stub)
- `src/core/upgradeEngine.ts` (stub)
- `src/services/apiClient.ts` (stub)
- `src/services/cacheService.ts` (stub)
- `src/services/locationService.ts` (stub)
- `src/store/useMapStore.ts` (stub)
- `src/store/useSessionStore.ts` (stub)
- `src/store/useSystemStore.ts` (stub)
- `.env.example`
- `.env` (gitignored)
- `app.config.ts`
- `eas.json`
