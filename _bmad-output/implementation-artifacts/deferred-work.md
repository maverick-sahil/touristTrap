# Deferred Work

## Deferred from: code review of 1-1-project-initialisation-and-type-foundation (2026-03-26)

- `CACHE_TTL_MS` and `SESSION_INACTIVITY_LIMIT_MS` share identical values (`4 * 60 * 60 * 1000`) — coincidentally equal, document as intentionally separate constants so a future change to one does not silently diverge.
- `Set<string>` in `useMapStore.loadingPlaceIds` — Set does not survive JSON serialization; when Zustand-persist is added in Story 6.1, deserialize as a Set explicitly or replace with a plain `Record<string, boolean>`.
- `CachedVerdict` invariants (score null only for UNKNOWN, reasons ≥ 2 for non-UNKNOWN, confidence absent for UNKNOWN) — add runtime validation in scoring engine (Story 1.2) and signal extractor (Story 1.3).
- `UpgradeCandidate.deltaScore` must be ≥ 2.0 and > 0 — add runtime guard in `upgradeEngine.ts` (Story 4.1).
- `PlaceSignals` fields must be in [0, 1] — add clamp/validation in `signalExtractor.ts` (Story 1.3).
- API keys present in JS bundle via `extra` — "keys do not appear in the bundle" (AC5) requires a proxy or server-side approach for full compliance; review post-MVP architecture.
- API key empty-string fallback — validate key presence at startup in `apiClient.ts` when implemented (Story 2.1).
- `getCurrentLocation` ambiguous null — returns null for both permission-denied and GPS-unavailable; Story 2.1 should return a discriminated error type or split into two distinct functions.
- `ASYNC_STORAGE_KEY_PREFIX` — add `buildCacheKey(placeId: string): string` utility in Story 6.1 to ensure consistent prefix application and handle placeId values containing `:`.
- `clearCache` in-flight race — active `setVerdict` callbacks after `clearCache` will re-populate a cleared cache; add a cache-generation counter or abort token in Story 2.1.
- `app/` routes at `src/app/` — SDK 55 template convention; if a future story requires moving routes to the repo root `app/` directory, update `tsconfig.json` paths and `package.json` main entry accordingly.

## Deferred from: code review of 1-2-scoring-engine (2026-03-28)

- `scoringEngine.computeScore` — signal values outside [0,1] produce scores outside [0,10] with no guard; `signalExtractor.ts` (Story 1.3) should clamp all `PlaceSignals` fields to [0,1] before calling `computeScore`.
- `scoringEngine.computeScore` — if any `PlaceSignals` field is `NaN`, `raw` becomes `NaN`, `score` becomes `NaN`, and `classifyVerdict(NaN)` returns `'AVOID'` (all `<=` comparisons with `NaN` are false); signal extraction (Story 1.3) must validate or reject NaN inputs.
- `MIN_REASONS_FOR_VERDICT` constant defined in `src/constants/scoring.ts` but not yet evaluated by the scoring engine — Story 1.4 will use this to gate verdict output when too few reasons can be generated.
