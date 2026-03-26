---
stepsCompleted: [1, 2, 3, 4, 5, 6, 7, 8]
lastStep: 8
status: 'complete'
completedAt: '2026-03-26'
inputDocuments: ['_bmad-output/planning-artifacts/prd.md']
workflowType: 'architecture'
project_name: 'touristTrap'
user_name: 'Sahil1.salgotra'
date: '2026-03-25'
---

# Architecture Decision Document

_This document builds collaboratively through step-by-step discovery. Sections are appended as we work through each architectural decision together._

## Project Context Analysis

### Requirements Overview

**Functional Requirements (42 FRs across 9 capability areas):**

The product is structurally a **pipeline with a central decision engine at its core** — everything else is either a data source feeding it or a presentation layer consuming it. This shapes the entire architecture.

The Verdict Engine is split into two distinct layers:
- **Signal Extraction Layer** — fetches and normalises raw data from the Places API into structured signals (review sentiment, pricing tier, crowd data, photo count, regret keyword ratio, reviewer pattern)
- **Pure Scoring Layer** — accepts normalised signals as input and produces a deterministic Trap Score + verdict + reason strings; no I/O, no side effects, always produces the same output for the same input

The **Upgrade Engine** is a separate module — not part of scoring. It accepts the current place's verdict and searches for the nearest GO-classified candidate within the defined radius. It runs independently and can be invoked without re-scoring the current place.

| Capability Area | FRs | Architectural Role |
|---|---|---|
| Location & Map Display | FR1–FR5 | Input layer + primary UI surface |
| Signal Extraction | FR6, FR8, FR12, FR13 | Data normalisation layer |
| Pure Scoring Engine | FR7, FR9, FR10, FR11 | Central computation core — pure function, deterministic |
| Place Card & Decision Surface | FR14–FR18 | Primary output surface |
| Primary Action Contract | FR19 | Navigation contract |
| Upgrade Engine | FR20–FR25 | Independent candidate selection module |
| Trap Zone Mode | FR26–FR30 | Edge-case decision logic |
| Search | FR31–FR32 | Alternative input path |
| Cache & Degraded Mode | FR33–FR38 | Reliability + offline layer |
| Accessibility & Compliance | FR39–FR41 | Cross-cutting constraint |

**Non-Functional Requirements — Architectural Drivers:**

| NFR Category | Critical Constraints | Architectural Implication |
|---|---|---|
| Performance | <1.5s verdict (NFR1), 60fps map (NFR4), <300ms interactions (NFR3), ≤500ms pin refinement (NFR2) | Scoring must run off UI thread; map renders must be optimised; no blocking operations on the critical tap path |
| Reliability | >99% crash-free (NFR6), deterministic scoring (NFR7–8), graceful API failure (NFR9) | Scoring is a pure function; failure modes are explicit states, not exceptions |
| Privacy | On-device only (NFR11), no analytics (NFR12), derived signals only in cache (NFR13) | Zero network calls for location; strict separation of raw API data from persisted cache |
| API Integration | Tap-only detail calls (NFR20), session call budget (NFR21), timeout handling (NFR23) | API client enforces all call gating; cache checked before any API call; no direct API calls outside the client boundary |
| Device Efficiency | No background processing (NFR24), non-blocking haptics (NFR27), pin density handling (NFR28) | No background tasks; haptics are fire-and-forget; map supports clustering or progressive pin loading |
| Accessibility | WCAG AA (NFR17), 44×44pt targets (NFR18), VoiceOver/TalkBack (NFR19) | All verdict components carry accessible labels; no color-only communication |

**Scale & Complexity:**

- Primary domain: React Native mobile (cross-platform iOS/Android)
- Complexity level: **Medium-High** — on-device NLP + real-time map + API orchestration + cache strategy in a client-only architecture
- No backend: concentrates all logic in the client — state management and computation architecture are critical
- Solo developer constraint: minimal surface area; every abstraction earns its place

### Technical Constraints & Dependencies

- **Framework:** React Native + Expo managed workflow; bare only if native Maps SDK requires it
- **Platform targets:** iOS 14+ / Android API 26+
- **External dependency:** Google Places API (sole; single point of failure — isolated behind a strict API client boundary; no feature calls the API directly)
- **NLP approach:** On-device phrase matching only (no ML inference, no remote NLP)
- **Scoring:** Pure deterministic function — runs off the main UI thread; no randomness, no external state
- **Cache:** Derived signals only; 4hr max TTL; session ends on termination or 4hr inactivity, not backgrounding
- **Privacy hard constraint:** Location never leaves device; raw Places API responses never persisted

### Explicit System States

The app operates in one of five explicit states at all times. Every UI surface must know which state it is in and render accordingly — there are no implicit or undefined states:

| State | Condition | UI Behaviour |
|---|---|---|
| **Loading** | Location acquired; API calls in-flight; no cached data | Spinner / skeleton pins on map |
| **Ready** | Fresh scored verdicts available for visible area | Full color-coded pins; Place Cards with live verdicts |
| **Partial** | Mix of fresh and cached verdicts in visible area | Fresh pins render normally; cached pins show staleness indicator on tap |
| **Degraded** | No connectivity; operating entirely from cache | Degraded mode banner; cached verdicts with age; UNKNOWN grey for uncached places |
| **Unknown** | Cold start without connectivity; no cache | Explicit "no connection" message; no map interactions until connectivity restored |

### Critical Path

The <1.5s verdict delivery path is non-negotiable. Every component on this path has a latency budget:

```
User tap on pin
  └─ Cache lookup                     ~0ms   (synchronous, in-memory)
       └─ [Cache miss] API call        ~600–900ms  (Places API detail)
            └─ Signal extraction       ~50ms  (normalisation)
                 └─ Scoring (off UI thread)  ~20ms  (arithmetic + phrase match)
                      └─ Pin refinement + card render  ~100ms
                                             ─────────
                                             Total target: <1.5s
```

Approximate pin verdicts render immediately on map load from cache or partial data. Full precision follows within ~300–500ms. The scoring function runs on a background thread (via React Native's JS engine or a worker-equivalent) to prevent UI jank.

### Cross-Cutting Concerns Identified

1. **Scoring Engine purity** — pure function, no side effects, off UI thread; signal extraction and scoring are strictly separated layers
2. **Upgrade Engine independence** — operates as a standalone module; invoked after an AVOID verdict; does not re-invoke scoring
3. **API client as hard boundary** — no feature, hook, or component calls the Places API directly; all calls flow through a single API client that enforces tap-only gating, session budget, and timeout handling
4. **Cache layer** — unified service; checked before every API call; write-through on fetch; stores derived signals only; manages TTL and session boundary
5. **Explicit state machine** — five named states (Loading / Ready / Partial / Degraded / Unknown); no implicit or undefined rendering states
6. **Performance budget on critical path** — Location → API/cache → scoring → pin render must complete in <1.5s; each segment has a measurable budget
7. **Privacy boundary** — location data and raw API responses never cross the network; enforced architecturally, not by convention

## Starter Template Evaluation

### Primary Technology Domain

**React Native mobile application** — cross-platform iOS/Android via Expo managed workflow (SDK 55).

### Starter Options Considered

| Option | Provides | Decision |
|---|---|---|
| `create-expo-app default@sdk-55` | TypeScript + Expo Router + Tab nav scaffold | **Selected** |
| `create-expo-app blank-typescript` | TypeScript only, no navigation | Rejected — Expo Router must be added manually |
| Obytes community template | TypeScript + Expo Router + NativeWind + Zustand + Maestro | Rejected — NativeWind and Maestro are out of scope for MVP; surface area too large |

### Selected Starter: `create-expo-app default@sdk-55`

**Rationale:** Ships Expo Router pre-configured with TypeScript at SDK 55 (New Architecture only, React Native 0.83, React 19.2). Tab navigation scaffold is removed post-init — only the routing infrastructure is retained. Adds Zustand and core native dependencies as the only additions. No styling framework, no E2E runner, no component library.

**Initialization Command:**

```bash
npx create-expo-app@latest touristTrap --template default@sdk-55
```

Post-init additions:
```bash
npm install zustand
npx expo install @react-native-async-storage/async-storage
npx expo install react-native-maps
npx expo install jest jest-expo @types/jest --save-dev
```

**Architectural Decisions Provided by Starter:**

**Language & Runtime:**
TypeScript strict mode. Expo SDK 55 — New Architecture only (no legacy bridge). React Native 0.83, React 19.2.

**Navigation:**
Expo Router (file-based). Route files map directly to screens. Deep linking handled natively. No React Navigation dependency.

**Route File Rule:**
Route files contain **no business logic**. All scoring, signal extraction, cache access, API calls, and state management live exclusively in `/src`. Route files are thin shells: they import from `/src` and render.

**Folder Structure (`/src`):**

```
src/
  core/        # Scoring engine, signal extraction, upgrade engine — pure functions
  services/    # API client, cache service, location service
  store/       # Zustand stores (map state, session state, system state machine)
  types/       # Shared TypeScript types (signals, verdicts, place data, system states)
```

**Styling Solution:**
React Native `StyleSheet` only. No Tailwind, no component library. Full control over verdict-first visual language. Utility helpers added inline if needed — no abstraction layer.

**State Management:**
Zustand (sole addition). Used for: map pin state, cached verdicts, session state, system state machine (Loading/Ready/Partial/Degraded/Unknown). Context API not used for performance-sensitive state.

**Native Dependencies:**
- `react-native-maps` — map rendering; managed workflow supported; bare workflow only if SDK-level map integration requires it
- `@react-native-async-storage/async-storage` — persistent cache storage (TTL-managed derived signals)

**Testing Framework:**
Jest + jest-expo (unit and integration). Scoring engine and signal extraction are pure functions — Jest is sufficient for complete coverage at MVP. Maestro E2E deferred post-MVP.

**Build Tooling:**
Expo CLI + Metro bundler. EAS Build for distribution. No custom native modules unless Maps SDK requires bare workflow.

**Performance Constraint:**
Scoring (`src/core/`) and signal extraction (`src/core/`) must not block the JS main thread. Both are pure functions invoked asynchronously. The scoring call is dispatched after signal extraction completes and must not hold the render loop.

**Development Experience:**
Expo Go for rapid iteration. TypeScript strict mode catches signal type mismatches and scoring formula errors at compile time. Hot reload on Metro for UI work.

**Note:** Project initialization using the command above is the first implementation story in Epic 1.

## Core Architectural Decisions

### Decision Priority Analysis

**Critical Decisions (Block Implementation):**
- Cache architecture — session boundary, key scheme, TTL validation, write-through strategy
- Places API client contract — error handling pattern, key management, timeout mechanism, in-flight deduplication
- Signal extraction pipeline order — establishes the canonical data flow for every verdict
- Map library and workflow boundary — managed vs. bare workflow

**Important Decisions (Shape Architecture):**
- Upgrade Engine candidate constraints
- Zustand store update rules
- Map rendering performance constraint

**Deferred Decisions (Post-MVP):**
- Native-level map clustering (if JS-based clustering proves insufficient at scale)
- CI/CD automation (GitHub Actions + EAS CLI)
- EAS preview build profile

---

### Data Architecture

**Session Cache:**
Zustand store only — in-memory, no AsyncStorage reads on the hot tap path. Session cache lives and dies with the JS runtime. No hydration on launch from persistent storage.

**Persistent Cache:**
AsyncStorage, keyed as `place:{placeId}`. Stores derived signals + verdict + reasons + timestamp. Raw Places API responses are never written to persistent storage.

**Write-Through Cache:**
After scoring completes, the result is written atomically to both Zustand (session cache) and AsyncStorage (persistent cache) in a single operation. No deferred writes. Cache is always consistent between layers.

**TTL Management:**
Timestamp embedded in the cached object. Validity checked on every read: if `Date.now() - cachedAt > TTL`, entry is treated as stale. No background sweep, no expiry index. Max TTL: 4 hours (session cache clears on termination or 4hr inactivity; persistent cache entries expire on next read).

**Rationale:** Simplest model with deterministic, debuggable expiry. Write-through ensures no window where Zustand and AsyncStorage diverge. No indexing or sweep logic.

---

### Authentication & Security

No user authentication — no backend, no accounts in MVP.

**API Key Management:**
Google Places API key stored as an Expo environment variable — injected at build time via `.env` + `app.config.ts`. Key is never committed to source. No hardcoded constants in `src/`.

**Privacy Enforcement:**
Location data stays on-device — no coordinates in API calls beyond what the Places API requires for nearby search. Raw API responses are never persisted to AsyncStorage.

---

### API & Communication Patterns

**Places API Client:**
Single API client in `src/services/`. All Places API calls pass through this boundary — no feature, hook, or component calls the API directly.

**Signal Extraction Pipeline Order:**
Every verdict follows this canonical sequence — no shortcuts, no alternative paths:
```
1. Cache lookup (Zustand, synchronous)
   └─ Hit → return cached verdict immediately
   └─ Miss →
2. API call (src/services/apiClient)
3. Signal extraction (src/core/signalExtractor)
4. Scoring (src/core/scoringEngine)
5. Write-through cache (Zustand + AsyncStorage, atomic)
6. Return verdict to caller
```

**In-Flight Request Deduplication:**
The API client tracks pending requests by `placeId`. If a request for `placeId` is already in-flight, subsequent calls for the same `placeId` receive the same Promise — no duplicate network requests. The deduplication map is cleared on response (success or error).

**Error Handling:**
Explicit Result type pattern throughout the API layer:
```typescript
type Result<T> = { ok: true; data: T } | { ok: false; error: ApiError }
```
No thrown exceptions from the API client. Callers always handle both branches explicitly. Failure states map to the explicit system state machine (Degraded / Unknown).

**Timeout Handling:**
`AbortController` with a fixed timeout (8s). No axios dependency — fetch-native. On timeout, the client returns `{ ok: false, error: 'timeout' }` and the state machine transitions to Degraded if no cached data exists.

**Call Gating:**
- Detail calls triggered only on explicit user tap (NFR20)
- Cache checked before every API call; hit skips the network entirely
- Session call budget tracked in Zustand; redundant calls for cached places suppressed (NFR21)

---

### Frontend Architecture

**Map Library:**
`react-native-maps` within Expo managed workflow (config plugin). No ejection to bare workflow for MVP.

**Pin Clustering:**
`react-native-map-clustering` (JS layer) — satisfies NFR28 (high-density map performance) without native-level clustering. Native clustering deferred if JS-layer proves insufficient post-MVP.

**Map Rendering Constraint:**
Pins are rendered based on the current viewport only. Pin count is capped per frame to prevent render-loop saturation. Pins outside the visible map region are not mounted. This enforces 60fps map interactions (NFR4) regardless of local place density.

**Component Structure:**
Route files in `app/` (Expo Router) are thin shells — no business logic. All logic lives in `src/`:
- `src/core/` — scoring engine, signal extraction, upgrade engine (pure functions)
- `src/services/` — API client, cache service, location service
- `src/store/` — Zustand stores (map pins, session state, system state machine)
- `src/types/` — shared TypeScript types (signals, verdicts, place data, system states)

**Zustand Store Update Rules:**
All store updates for a `placeId` are atomic — a single `set()` call writes the complete verdict object (score, verdict, reasons, timestamp, staleness flag). No partial writes. A pin is never in a state where verdict exists but reasons are absent, or score exists but verdict is absent. This enforces the explainability contract: verdicts without ≥2 reasons are invalid and must not appear in the store.

**State Machine:**
Five named states managed in Zustand (Loading / Ready / Partial / Degraded / Unknown). All UI surfaces read from the store — no component derives its own state independently.

**Performance:**
Scoring and signal extraction invoked asynchronously — never block the JS main thread. Scoring dispatched after signal extraction resolves; result written atomically to Zustand + AsyncStorage before triggering pin re-render.

---

### Upgrade Engine Constraints

The Upgrade Engine (`src/core/upgradeEngine`) selects the nearest GO-classified candidate. Two hard constraints apply at candidate selection time:

1. **Minimum reasons constraint** — candidates must have ≥2 signal reasons. Candidates with fewer than 2 reasons are excluded regardless of verdict classification.
2. **UNKNOWN exclusion** — UNKNOWN-verdict places are never eligible as upgrade candidates. An upgrade must always be explainable.

Ties in distance are broken by ascending distance (nearest wins). If no eligible candidate exists within the default radius (500–800m), the engine expands to 1.5km before returning no-candidate.

---

### Infrastructure & Deployment

**EAS Build Profiles:**
Two profiles only — `development` and `production`. No preview profile for MVP.

**CI/CD:**
Manual EAS Build invocation. No GitHub Actions pipeline. Optimises for iteration speed over automation.

**Distribution:**
Manual upload to TestFlight (iOS) and Play Console internal testing (Android). EAS Submit deferred.

---

### Decision Impact Analysis

**Implementation Sequence:**
1. TypeScript types (`src/types/`) — establishes shared contracts before any logic is written
2. Scoring engine (`src/core/`) — pure function, no dependencies; gates all other modules
3. Signal extraction (`src/core/`) — depends on types; feeds scoring; establishes the canonical pipeline order
4. API client (`src/services/`) — depends on types; enforces call gating, deduplication, and Result pattern
5. Cache service (`src/services/`) — depends on types; wraps AsyncStorage + Zustand with write-through and TTL logic
6. Zustand stores (`src/store/`) — depends on types + cache service; enforces atomic update rules
7. Upgrade engine (`src/core/`) — depends on types + store; applies candidate constraints
8. Map + route shells (`app/`) — depends on store; thin wrappers only; viewport-based pin rendering

**Cross-Component Dependencies:**
- Scoring engine has zero dependencies (pure function) — fully testable in isolation from day one
- In-flight deduplication lives entirely in the API client — no other module needs to be aware of it
- Write-through cache is a single operation in the cache service — callers invoke one method; both Zustand and AsyncStorage are updated together
- Atomic store updates enforce the explainability contract at the data layer — UI components cannot render a verdict without reasons because that state cannot exist in the store
- Upgrade Engine candidate constraints are enforced at selection time, not at render time — invalid candidates never reach the UI

## Implementation Patterns & Consistency Rules

### Critical Conflict Points Identified

9 areas where AI agents could make incompatible choices without explicit rules. All are resolved below.

---

### Naming Patterns

**File Naming:**
- Components: `PascalCase.tsx` — e.g., `PlaceCard.tsx`, `VerdictBadge.tsx`
- Modules, services, core functions: `camelCase.ts` — e.g., `scoringEngine.ts`, `apiClient.ts`, `cacheService.ts`
- Test files: `camelCase.test.ts` — co-located with source — e.g., `scoringEngine.test.ts`
- No kebab-case anywhere in the project

**TypeScript Type Naming:**
- Use `type` (not `interface`) throughout — better union and composition ergonomics
- PascalCase with domain suffix:
  - `PlaceSignals`, `VerdictResult`, `CachedVerdict`, `ApiError`, `SystemState`, `UpgradeCandidate`
- No anonymous inline types for domain objects — every domain concept has a named `type`

**Zustand Store Naming:**
- File: `useXStore.ts` — e.g., `useMapStore.ts`, `useSessionStore.ts`, `useSystemStore.ts`
- Actions: verb-first — `setVerdict`, `clearCache`, `setSystemState`, `setPlaceLoading`
- Selectors: optional, co-located in the same store file

**Core Module Naming:**
- One file per core responsibility — no grouped modules
  - `src/core/scoringEngine.ts`
  - `src/core/signalExtractor.ts`
  - `src/core/upgradeEngine.ts`

---

### Structure Patterns

**Test Location:**
Co-located with source files. Test file sits in the same directory as the module it tests:
```
src/core/scoringEngine.ts
src/core/scoringEngine.test.ts
src/services/apiClient.ts
src/services/apiClient.test.ts
```

**Core Module Structure:**
One file per responsibility. No "god" modules that combine scoring + extraction + upgrade logic. Each `src/core/` file exports exactly one primary function or a small set of closely related pure functions.

**Dependency Direction (enforced, no exceptions):**
```
src/core/ → src/services/ → src/store/ → app/
```
- `src/core/` has zero external dependencies — pure functions only; no imports from `services/`, `store/`, or `app/`
- `src/services/` may import from `src/core/` and `src/types/` only
- `src/store/` may import from `src/services/`, `src/core/`, and `src/types/` only
- `app/` (route files) may import from `src/store/` and `src/types/` only — never directly from `core/` or `services/`

Violations of this direction create hidden coupling and must not be introduced.

---

### Format Patterns

**Result Type (locked — no variations):**
```typescript
type Result<T> =
  | { ok: true; data: T }
  | { ok: false; error: ApiError };

type ApiError =
  | 'timeout'
  | 'network'
  | 'quota'
  | 'unknown';
```
No error objects. No thrown exceptions from the API layer. String literal union keeps error handling exhaustive and lightweight.

**Canonical Verdict Shape (locked — no ad-hoc extensions):**
```typescript
type CachedVerdict = {
  placeId: string;
  score: number;           // 0–10, rounded to 1 decimal place
  verdict: 'GO' | 'MAYBE' | 'AVOID' | 'UNKNOWN';
  reasons: string[];       // ≥2 required for non-UNKNOWN; ordered most-important-first; deterministic
  distanceMeters: number;  // computed at scoring time and stored; never recomputed from live location
  computedAt: number;      // Unix timestamp ms
  confidence?: 'HIGH' | 'MEDIUM';
};
```
This is the **only** shape permitted in the Zustand store and AsyncStorage cache. No extensions, no additional optional fields without an explicit architecture update.

**Score Formatting:**
Scores are rounded to 1 decimal place at the output of the scoring engine before being stored. `Math.round(rawScore * 10) / 10`. No raw floating-point scores propagate beyond `src/core/scoringEngine.ts`.

**Reason Ordering:**
`reasons[]` is always ordered most-important signal first. Order is deterministic — determined by signal weight (highest weight first: regret_keyword_ratio → price_vs_rating → review_count_penalty → one_time_reviewer_pct → photo_count_penalty). Same inputs always produce reasons in the same order.

**Distance:**
`distanceMeters` is computed once at scoring time using the user's location at the moment of the API call. It is stored in `CachedVerdict` and served from cache on all subsequent reads. Distance is never recomputed live from the current location after initial scoring.

---

### UNKNOWN Verdict Constraints

UNKNOWN is a terminal, non-actionable verdict state. The following rules apply unconditionally:

- **No reasons** — `reasons` array is always empty (`[]`) for UNKNOWN verdicts
- **No upgrade** — UNKNOWN places are never shown as upgrade candidates; UNKNOWN current-place verdict never triggers the Upgrade Engine
- **Non-actionable** — no primary CTA is rendered for UNKNOWN pins or cards; no navigation is offered
- **No confidence** — `confidence` field is always absent on UNKNOWN verdicts

These constraints are enforced at the scoring layer output and at the Upgrade Engine candidate filter — not at render time.

---

### State Management Patterns

**System State Machine — Single Owner:**
`useSystemStore` is the exclusive owner of the system state. Only store actions may transition state. No component, service, or hook writes to system state directly.

```typescript
type SystemState = 'LOADING' | 'READY' | 'PARTIAL' | 'DEGRADED' | 'UNKNOWN';
```

State transitions are valid only through named actions: `setSystemState(state: SystemState)`. Components read state; they never set it.

**Immutability Rule:**
No in-place mutation of Zustand state. All state updates produce new objects. Zustand's `set()` is always called with a new object reference — never with mutations applied to existing state references (no `state.pins[id] = ...`).

**Loading State Granularity — Two Layers:**

| Layer | Location | Covers |
|---|---|---|
| Global | `useSystemStore` | App-level: initial load, degraded mode, cold start |
| Per-`placeId` | `useMapStore` | Individual pin: in-flight API call for that place |

Example: map loads → `useSystemStore` transitions to `LOADING`. User taps a pin → `useMapStore.setPlaceLoading(placeId, true)`. Both can be true simultaneously without conflict.

**Zustand Update Rules:**
All store updates for a `placeId` are atomic — a single `set()` call writes the complete `CachedVerdict` object. No partial writes. A `placeId` in the store is always either absent or fully populated.

---

### Process Patterns

**Async Operation Pattern:**
All async operations in `src/services/` return `Result<T>`. Callers always handle both `ok: true` and `ok: false` branches explicitly — no unchecked results.

**Error Propagation:**
Errors do not bubble up as exceptions. The API client returns a `Result`. The cache service returns a `Result`. Callers map error cases to system state transitions via `useSystemStore`.

**Loading State Lifecycle:**
```
setPlaceLoading(placeId, true)
  → API call (Result)
  → on ok: setVerdict(cachedVerdict), setPlaceLoading(placeId, false)
  → on error: setSystemState('DEGRADED' | 'UNKNOWN'), setPlaceLoading(placeId, false)
```
`setPlaceLoading` is always called with `false` on both success and error paths — no orphaned loading states.

---

### Enforcement Guidelines

**All agents MUST:**
- Use `type` not `interface` for all domain types
- Use `camelCase.ts` for all non-component modules
- Return `Result<T>` from all async service functions — never throw
- Write to the store only via named Zustand actions — no direct `set()` calls outside the store file
- Produce new state objects in all Zustand updates — no in-place mutation
- Use `CachedVerdict` as the sole shape for verdict data in store and cache — no extensions without explicit approval
- Co-locate test files with their source module
- Transition system state only through `useSystemStore` actions
- Round scores to 1 decimal place at scoring engine output
- Order `reasons[]` by signal weight, most important first
- Respect the dependency direction: `core → services → store → app`

**Anti-Patterns (forbidden):**
- `interface` for domain types
- `throw` inside `src/services/` or `src/core/`
- Partial store writes (setting `verdict` without `reasons`, etc.)
- In-place mutation of Zustand state (`state.x = y`)
- Any component reading from AsyncStorage directly
- Any component or hook calling the Places API directly
- Adding fields to `CachedVerdict` without updating this document
- Importing from `src/store/` or `src/services/` inside `src/core/`
- Importing from `src/services/` or `src/core/` directly inside `app/` route files
- Showing UNKNOWN verdicts with reasons, upgrade CTAs, or navigation actions

## Project Structure & Boundaries

### Complete Project Directory Structure

```
touristTrap/
├── app.config.ts                        # Expo config — injects PLACES_API_KEY from .env
├── package.json
├── tsconfig.json
├── babel.config.js
├── jest.config.ts
├── eas.json                             # EAS Build: development + production profiles only
├── .env                                 # PLACES_API_KEY — gitignored
├── .env.example                         # Committed reference, no real values
├── .gitignore
│
├── app/                                 # Expo Router — route files only, no business logic
│   ├── _layout.tsx                      # Root layout — system state gate, font loading
│   ├── index.tsx                        # Map screen — primary decision surface
│   └── search.tsx                       # Search screen — alternative input path (FR31–FR32)
│
└── src/
    ├── constants/                       # Threshold values and config — no imports from any layer
    │   ├── scoring.ts                   # Score thresholds: GO ≤3, MAYBE ≤6, AVOID >6; signal weights
    │   ├── radius.ts                    # Upgrade radius: 500–800m default, 1500m fallback
    │   └── cache.ts                     # TTL: 4hr max; session inactivity timeout
    │
    ├── types/                           # Shared TypeScript types — no imports from any other src/ dir
    │   ├── verdict.ts                   # CachedVerdict, VerdictResult, Verdict union
    │   ├── signals.ts                   # PlaceSignals, SignalWeights
    │   ├── api.ts                       # Result<T>, ApiError, PlacesApiResponse
    │   ├── system.ts                    # SystemState, LoadingState
    │   └── upgrade.ts                   # UpgradeCandidate, TrapZoneState
    │
    ├── utils/                           # Shared pure helpers — imports from types/ and constants/ only
    │   ├── distance.ts                  # Haversine distance computation
    │   ├── rounding.ts                  # Score rounding to 1 decimal (Math.round × 10 / 10)
    │   └── time.ts                      # Timestamp helpers, TTL expiry check, staleness label
    │
    ├── core/                            # Pure functions — imports from types/, constants/, utils/ only
    │   ├── scoringEngine.ts             # Trap Score computation (FR6–FR11)
    │   ├── scoringEngine.test.ts
    │   ├── signalExtractor.ts           # Normalises Places API → PlaceSignals (FR6, FR8, FR12, FR13)
    │   ├── signalExtractor.test.ts
    │   ├── upgradeEngine.ts             # Nearest GO candidate selection (FR20–FR25)
    │   ├── upgradeEngine.test.ts
    │   ├── trapZoneDetector.ts          # Trap Zone state determination (FR26–FR30)
    │   └── trapZoneDetector.test.ts
    │
    ├── services/                        # I/O layer — imports from core/, types/, constants/, utils/
    │   ├── apiClient.ts                 # Google Places API — call gating, deduplication, Result<T>
    │   ├── apiClient.test.ts
    │   ├── cacheService.ts              # AsyncStorage TTL cache — write-through, derived signals only
    │   ├── cacheService.test.ts
    │   ├── locationService.ts           # On-device location — never transmits coordinates
    │   ├── locationService.test.ts
    │   ├── viewportService.ts           # Map viewport filtering — computes visible placeIds from bounds
    │   └── viewportService.test.ts
    │
    ├── selectors/                       # Derived state — pure functions of store state; no store imports
    │   ├── verdictSelectors.ts          # isVerdict, isStale, hasReasons, isActionable
    │   ├── mapSelectors.ts              # visiblePins, loadingPins, pinsByVerdict
    │   └── systemSelectors.ts          # isDegraded, isReady, canInteract
    │
    ├── store/                           # Zustand stores — imports from services/, core/, types/, selectors/
    │   ├── useMapStore.ts               # Pin state, per-placeId loading, viewport verdicts
    │   ├── useSessionStore.ts           # Session cache boundary, call budget tracking
    │   └── useSystemStore.ts            # System state machine (LOADING/READY/PARTIAL/DEGRADED/UNKNOWN)
    │
    └── components/                      # UI — imports from store/, selectors/, types/, utils/, constants/
        ├── Map/
        │   ├── VerdictMap.tsx           # Map surface with clustered pins (FR2–FR5, NFR4, NFR28)
        │   ├── VerdictPin.tsx           # Single pin — 4 states: GO/MAYBE/AVOID/UNKNOWN (FR4)
        │   └── PinCluster.tsx           # JS-layer clustering for dense areas (NFR28)
        ├── PlaceCard/
        │   ├── PlaceCard.tsx            # Bottom sheet — verdict badge, distance, reasons (FR14–FR18)
        │   ├── VerdictBadge.tsx         # GO/MAYBE/AVOID/UNKNOWN badge with time label (FR16)
        │   ├── SignalBreakdown.tsx      # Expanded signal detail (FR17)
        │   └── NavigateCTA.tsx          # Primary action for GO verdict (FR18–FR19)
        ├── UpgradeCard/
        │   ├── UpgradeCard.tsx          # Upgrade suggestion — distance + delta signal (FR20–FR22)
        │   └── UpgradeCTA.tsx           # Navigate to upgrade place (FR21)
        ├── TrapZone/
        │   ├── TrapZoneCard.tsx         # Trap Zone State 1 / State 2 display (FR26–FR30)
        │   └── EscapeRouteCTA.tsx       # Navigate to escape route (FR26)
        ├── Search/
        │   └── SearchBar.tsx            # Search input + results (FR31–FR32)
        └── shared/
            ├── DegradedBanner.tsx       # Degraded mode indicator (FR33)
            ├── StalenessLabel.tsx       # Cache age display (FR32)
            └── ConfidenceIndicator.tsx  # Optional confidence display (FR42)
```

---

### Dependency Direction (complete)

```
constants/   ← no imports
types/       ← no imports
utils/       ← constants/, types/
core/        ← types/, constants/, utils/
services/    ← core/, types/, constants/, utils/
selectors/   ← types/ only (pure functions of state shape — never import stores)
store/       ← services/, core/, types/, constants/, utils/, selectors/
components/  ← store/, selectors/, types/, utils/, constants/
app/         ← store/, selectors/, types/, components/
```

No layer may import from a layer to its right. Violations are forbidden.

---

### Architectural Boundaries

**External API Boundary:**
`src/services/apiClient.ts` is the sole entry point to Google Places API. Raw API shapes never propagate beyond `apiClient.ts`. Result type enforced at this boundary. All thresholds (timeout, call budget) read from `src/constants/`.

**Cache Boundary:**
`src/services/cacheService.ts` is the sole reader/writer of AsyncStorage. `CachedVerdict` is the only type written. TTL values read from `src/constants/cache.ts`.

**Viewport Boundary:**
`src/services/viewportService.ts` computes which `placeId`s fall within the current map bounds. Components never compute viewport membership directly. The map store calls `viewportService` to determine which pins to render, enforcing the viewport-based pin rendering constraint.

**Location Boundary:**
`src/services/locationService.ts` provides coordinates to `apiClient.ts` for nearby search calls only. Coordinates are never stored, never passed to cache, never logged.

**Selector Boundary:**
`src/selectors/` contains pure functions that accept store state slices as arguments and return derived values. Selectors never import from `src/store/` — components call selectors by passing state from `useXStore()`. This keeps derived logic testable without mounting stores.

**Cross-Store Rule:**
Stores do not import from each other. One store never calls another store's actions. If two stores need to react to the same event, the orchestration happens in a service or in the calling component — not inside a store.

**Batch Update Rule:**
Related state changes for a single `placeId` are always batched into a single `set()` call. No sequential `set()` calls that leave the store in a transitional state between updates.

---

### Requirements to Structure Mapping

| FR Area | FRs | Primary Location |
|---|---|---|
| Location & Map | FR1–FR5 | `app/index.tsx`, `src/services/locationService.ts`, `src/components/Map/` |
| Signal Extraction | FR6, FR8, FR12, FR13 | `src/core/signalExtractor.ts` |
| Pure Scoring | FR7, FR9–FR11 | `src/core/scoringEngine.ts`, `src/constants/scoring.ts` |
| Place Card | FR14–FR18 | `src/components/PlaceCard/` |
| Primary Action | FR19 | `src/components/PlaceCard/NavigateCTA.tsx` |
| Upgrade Engine | FR20–FR25 | `src/core/upgradeEngine.ts`, `src/constants/radius.ts`, `src/components/UpgradeCard/` |
| Trap Zone | FR26–FR30 | `src/core/trapZoneDetector.ts`, `src/components/TrapZone/` |
| Search | FR31–FR32 | `app/search.tsx`, `src/components/Search/` |
| Cache & Degraded | FR33–FR38 | `src/services/cacheService.ts`, `src/constants/cache.ts`, `src/components/shared/` |
| Accessibility | FR39–FR41 | Cross-cutting — all components carry accessible labels |
| Confidence Signal | FR42 | `src/components/shared/ConfidenceIndicator.tsx` |

---

### Data Flow

```
User tap on map pin
  └─ app/index.tsx (route shell)
       └─ useMapStore (reads per-placeId loading + verdict)
            └─ cacheService.ts (cache lookup → constants/cache.ts for TTL)
                 └─ [miss] apiClient.ts (Places API call → constants/cache.ts for timeout)
                      └─ signalExtractor.ts (normalise → PlaceSignals)
                           └─ scoringEngine.ts (PlaceSignals → CachedVerdict, thresholds from constants/scoring.ts)
                                └─ cacheService.ts (write-through: Zustand + AsyncStorage, single set())
                                     └─ useMapStore (setVerdict atomic batch)
                                          └─ selectors/verdictSelectors.ts (isActionable, hasReasons)
                                               └─ VerdictPin → PlaceCard (render)
```

## Architecture Validation Results

### Coherence Validation ✅

**Decision Compatibility:**
All technology choices are compatible at their specified versions:
- Expo SDK 55 + React Native 0.83 + Hermes (New Architecture): fully supported combination
- `react-native-maps` in Expo managed workflow: supported via config plugin; no ejection required
- `react-native-map-clustering` + `react-native-maps`: confirmed compatible
- `AsyncStorage` in Expo managed: fully supported native module
- `AbortController`: available in Hermes — no polyfill required
- Zustand v4+ with New Architecture: confirmed compatible, no legacy bridge dependency

**Coherence clarification — "off UI thread" scoring:**
React Native + Hermes has a single JS thread. Scoring is invoked *asynchronously* (Promise-based) and does not block the render loop — but it executes on the JS thread, not a true background thread. Web Workers / JSI worklets are not in scope for MVP. Implementation stories should describe scoring as "async, non-blocking" rather than "background thread."

**Pattern Consistency:**
Dependency direction (`constants → types → utils → core → services → selectors → store → components → app`) is internally acyclic and consistent across all decisions. Naming, Result type, atomic updates, and UNKNOWN constraints are coherent and non-contradictory.

---

### Requirements Coverage Validation

**Functional Requirements — 42 FRs:**

| Status | Count |
|---|---|
| ✅ Fully covered | 40 |
| ⚠️ Partially addressed | 2 (see gaps) |

**Non-Functional Requirements — 28 NFRs:**

| NFR | Coverage |
|---|---|
| NFR1 (<1.5s verdict) | ✅ Critical path with per-segment budgets |
| NFR2 (≤500ms pin refinement) | ✅ Progressive loading in `useMapStore` |
| NFR3 (<300ms interactions) | ✅ Synchronous Zustand reads |
| NFR4 (60fps map) | ✅ `viewportService` + `PinCluster` |
| NFR5 (scoring non-blocking) | ✅ Async invocation (clarified above) |
| NFR6 (>99% crash-free) | ✅ Result type — no uncaught exceptions |
| NFR7–8 (deterministic) | ✅ Pure function + `constants/scoring.ts` |
| NFR9 (graceful API failure) | ✅ Result → system state transition |
| NFR10 (cold start message) | ✅ UNKNOWN system state → `_layout.tsx` |
| NFR11 (on-device location) | ✅ `locationService.ts` — never transmits |
| NFR12 (no analytics) | ✅ No analytics library; documented constraint |
| NFR13 (derived signals only) | ✅ Raw responses never written to AsyncStorage |
| NFR14 (4hr TTL) | ✅ `constants/cache.ts` + TTL validation in `cacheService` |
| NFR15 (contextual permission) | ✅ `locationService.ts` — triggered at first map render |
| NFR16–19 (accessibility) | ✅ Cross-cutting; all verdict components carry accessible labels |
| NFR20 (tap-only calls) | ✅ `apiClient.ts` gating enforced |
| NFR21 (session call budget) | ✅ `useSessionStore.ts` tracks budget |
| NFR22 (navigation deep links) | ⚠️ Gap — needs `src/utils/navigation.ts` |
| NFR23 (API timeout) | ✅ `AbortController` in `apiClient.ts` |
| NFR24 (no background processing) | ✅ No background tasks in architecture |
| NFR25 (2s cold start) | ✅ No heavy init; Expo Go fast path |
| NFR26 (partial API failure) | ✅ Failed places render UNKNOWN only |
| NFR27 (non-blocking haptics) | ⚠️ Gap — needs `src/utils/haptics.ts` |
| NFR28 (pin density) | ✅ `viewportService` + JS clustering |

---

### Gaps to Resolve Before Epics

| Priority | Gap | Resolution |
|---|---|---|
| Important | Navigation deep links (NFR22) | Add `src/utils/navigation.ts` — platform-specific map URI builder (Apple Maps on iOS, `geo:` + Google Maps on Android) |
| Important | Haptics (NFR27) | Add `src/utils/haptics.ts` — fire-and-forget wrapper over `expo-haptics` |
| Minor | Android Maps API key | Add `MAPS_API_KEY` to `.env.example` and `app.config.ts` alongside `PLACES_API_KEY` |
| Clarification | "Off UI thread" phrasing | Async/Promise-based, not a true background thread — update implementation stories accordingly |

---

### Architecture Completeness Checklist

**✅ Requirements Analysis**
- [x] 42 FRs across 9 capability areas mapped to architectural roles
- [x] 28 NFRs addressed with architectural implications
- [x] 5 explicit system states defined
- [x] Critical path with per-segment latency budgets documented
- [x] 7 cross-cutting concerns identified and resolved

**✅ Architectural Decisions**
- [x] Technology stack fully specified (Expo SDK 55, RN 0.83, React 19.2)
- [x] Starter template with exact CLI command
- [x] Cache architecture (session + persistent, write-through, TTL)
- [x] API client design (Result type, deduplication, AbortController)
- [x] Map library and Expo managed workflow boundary confirmed
- [x] Infrastructure: 2-profile EAS Build, manual distribution

**✅ Implementation Patterns**
- [x] File naming (PascalCase components / camelCase modules)
- [x] TypeScript conventions (type over interface, domain suffixes)
- [x] Zustand patterns (verb-first actions, atomic batch updates, no cross-store mutation)
- [x] Result type locked with ApiError string literal union
- [x] CachedVerdict shape locked — sole permitted shape in store and cache
- [x] Dependency direction enforced with explicit anti-patterns
- [x] Immutability, reason ordering, score rounding, UNKNOWN constraints

**✅ Project Structure**
- [x] Complete 8-layer directory tree with all files named
- [x] All 42 FRs mapped to specific files/directories
- [x] Architectural boundaries and data flow documented
- [x] Two minor utils files identified for pre-epic addition

---

### Architecture Readiness Assessment

**Overall Status: READY FOR IMPLEMENTATION**

**Confidence Level: High** — all critical decisions are documented, locked, and internally consistent. Two minor utility files remain to add before epic creation; neither blocks the implementation sequence.

**Key Strengths:**
- Scoring engine is a pure function with zero dependencies — testable from day one before any UI exists
- Locked data shapes prevent divergent implementations across epics
- Explicit state machine eliminates undefined rendering states
- Privacy constraints enforced architecturally, not by convention
- Dependency direction rule prevents coupling accumulation in a solo codebase

**Areas for Post-MVP Enhancement:**
- True background thread scoring via JSI worklet if JS thread profiling reveals contention
- Native-level map clustering if JS-layer proves insufficient at scale
- CI/CD pipeline (GitHub Actions + EAS CLI)
- Maestro E2E test suite

### Implementation Handoff

**AI Agent Guidelines:**
- Follow all architectural decisions exactly as documented — no unilateral deviations
- Use `CachedVerdict` as the only verdict shape in store and cache
- Respect dependency direction: `constants → types → utils → core → services → selectors → store → components → app`
- Return `Result<T>` from all async service functions — never throw
- Transition system state only through `useSystemStore` actions
- Refer to this document for all architectural questions before making local decisions

**First Implementation Steps:**
```bash
# 1. Initialise project
npx create-expo-app@latest touristTrap --template default@sdk-55

# 2. Add dependencies
npm install zustand
npx expo install @react-native-async-storage/async-storage
npx expo install react-native-maps
npx expo install jest jest-expo @types/jest --save-dev

# 3. Add pre-epic utility files
# src/utils/navigation.ts — platform map URI builder
# src/utils/haptics.ts — expo-haptics fire-and-forget wrapper

# 4. Configure .env + app.config.ts
# PLACES_API_KEY, MAPS_API_KEY
```

**Implementation sequence after initialisation:**
1. `src/types/` — lock all domain types before any logic is written
2. `src/constants/` — scoring thresholds, radius values, cache TTL
3. `src/core/scoringEngine.ts` — pure function, fully testable in isolation
4. `src/core/signalExtractor.ts`
5. `src/services/apiClient.ts`
6. `src/services/cacheService.ts`
7. `src/store/` — Zustand stores
8. `src/core/upgradeEngine.ts` + `src/core/trapZoneDetector.ts`
9. `src/components/` + `app/` — UI layer last
