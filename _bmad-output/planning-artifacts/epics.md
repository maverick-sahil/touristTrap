---
stepsCompleted: [1, 2, 3, 4]
status: complete
completedAt: '2026-03-26'
inputDocuments: ['_bmad-output/planning-artifacts/prd.md', '_bmad-output/planning-artifacts/architecture.md', '_bmad-output/planning-artifacts/ux-design-specification.md']
---

# touristTrap - Epic Breakdown

## Overview

This document provides the complete epic and story breakdown for touristTrap, decomposing the requirements from the PRD, UX Design, and Architecture into implementable stories.

## Requirements Inventory

### Functional Requirements

FR1: User can grant foreground location permission to enable nearby place discovery, with an explicit rationale presented before the prompt
FR2: User can view a map centered on their current location showing color-coded verdict pins for nearby places
FR3: User can see approximate verdict pins immediately on map load, with full scored pins replacing them within ~300–500ms
FR4: User can distinguish four pin states on the map by color and label: GO (green), MAYBE (yellow), AVOID (red), UNKNOWN (grey)
FR5: User can make a complete decision by scanning the map without tapping any pin
FR6: The system can compute a Tourist Trap Score (0–10) for a place from multiple on-device signals including review sentiment, pricing, review volume, photo count, and time-of-day patterns
FR7: The system can classify a Trap Score into a verdict: GO (0–3), MAYBE (4–6), AVOID (7–10)
FR8: The system can detect regret-language signals in review text using phrase matching
FR9: The system can produce a deterministic score — the same inputs always produce the same verdict and score
FR10: The system can generate at least two human-readable reason strings alongside every verdict (e.g., "Overpriced in 12 reviews", "Peak crowd time")
FR11: The system can withhold a verdict and display UNKNOWN when insufficient signals exist to produce ≥2 reasons, when place data is missing, or when the API is unavailable
FR12: The system can incorporate current busy status into the verdict label and reasons when popular_times data is available
FR13: The system can include review count in scoring output to support optional confidence display
FR14: User can tap a map pin to view a Place Card showing the verdict badge, distance, ≥2 signal reasons, and a secondary Trap Score
FR15: User can see the distance from their current location on every Place Card
FR16: User can see a time-contextual qualifier on the verdict label (e.g., "Right now", "Tonight")
FR17: User can expand a Place Card to view the full signal breakdown behind the verdict
FR18: User can initiate navigation to a GO-verdict place directly from the Place Card
FR19: Every verdict state exposes a defined primary action: GO → Navigate; AVOID → View Upgrade; Upgrade card → Navigate
FR20: The system selects the upgrade candidate as the nearest GO-classified place within the upgrade radius (500–800m default; 1.5km in Trap Zone fallback); ties broken by distance
FR21: User can view an automatic upgrade suggestion on every AVOID verdict card showing the selected upgrade candidate
FR22: User can see the upgrade place's distance and a comparative delta signal (e.g., "68% less touristy · 350m")
FR23: User can navigate to an upgrade place directly from the upgrade card
FR24: Every upgrade card must display the distance from the user's current location to the upgrade place
FR25: User can see a soft, non-forced upgrade hint on MAYBE verdict cards
FR26: The system can detect when no GO-level place exists within the default search radius (500–800m) and expand the search to a 1.5km fallback radius
FR27: User can see a Trap Zone State 1 notification (Best Available) when no GO place exists within default radius and the best available place has Trap Score ≤ 6.0
FR28: User can see a Trap Zone State 2 notification with an escape route when no GO place exists within default radius and best available Trap Score > 6.0, but a GO place exists within 1.5km
FR29: User can navigate to a Trap Zone escape route directly from the Trap Zone card
FR30: User can dismiss a Trap Zone screen with an explicit action without navigating anywhere
FR31: User can search for a place by name or category
FR32: User can view a full Place Card for a searched place without navigating the map
FR33: The system can cache verdict, ≥2 reasons, Trap Score, distance, and timestamp for places seen in the current session; session ends on explicit termination or 4 hours of inactivity
FR34: The system can persist cached verdicts across sessions for up to 2–4 hours, storing derived signals only (not raw API responses)
FR35: User can see cached verdicts with a staleness indicator showing how recently the verdict was scored
FR36: User can see a degraded mode banner when the app is operating entirely from cached data
FR37: User can see an UNKNOWN grey pin for any place with no cached verdict when connectivity is unavailable
FR38: User can see an explicit informative message on cold start when no internet connection is present
FR39: User can access all verdict information without relying solely on color — every verdict state is communicated via label text and iconography in addition to color
FR40: User can interact with verdict badge, reason text, Trap Score label, Upgrade CTA, and Trap Zone messaging via screen reader
FR41: The system can process location data entirely on-device without transmitting or storing it
FR42: User can see an optional confidence indicator alongside a verdict reflecting the strength of available signal data — secondary display only, never overrides the verdict

### NonFunctional Requirements

NFR1: Initial verdict load time (tap on pin → verdict displayed) must be <1.5 seconds under normal connectivity conditions
NFR2: Pin approximate verdicts must render immediately on map load; full scored verdicts must replace them within ~300–500ms
NFR3: Place Card expand, upgrade load, and signal breakdown interactions must complete within <300ms
NFR4: Map interactions (pan, zoom, pin tap) must maintain 60fps — no jank on pin load or card transitions
NFR5: On-device scoring must not block the UI thread; scoring must complete without perceptible delay on Android API 26+
NFR6: Crash-free rate must exceed 99% across both iOS and Android
NFR7: The scoring algorithm must be deterministic — identical inputs always produce identical Trap Score and verdict; no randomness, no session variance
NFR8: Score thresholds fixed: 0–3 → GO, 4–6 → MAYBE, 7–10 → AVOID; must not vary between builds or devices
NFR9: The app must degrade gracefully on API failure — no crash, no blank screen, no silent error
NFR10: Cold start without internet must display informative message within 2 seconds; must not hang or crash
NFR11: User location data must be processed entirely on-device; no coordinates transmitted to any server
NFR12: No analytics pipeline, session tracking, or behavioral data collection in MVP builds
NFR13: Google Places API raw responses must not be persisted beyond the session; only derived signals may be cached
NFR14: Persistent cache TTL must not exceed 4 hours; stale entries must not be served without staleness indicator
NFR15: Location permission must be requested contextually at first meaningful use, not on cold launch
NFR16: All verdict states must be communicated via color plus label text or iconography — color alone insufficient
NFR17: All interactive verdict elements must meet WCAG AA minimum contrast ratios
NFR18: Minimum tap target size for all interactive elements must be 44×44pt
NFR19: Verdict badge, reason text, Trap Score label, Upgrade CTA, Navigate CTA, and Trap Zone messaging must be accessible via iOS VoiceOver and Android TalkBack
NFR20: Full place detail calls must only be triggered on explicit user tap — never on map load or background prefetch
NFR21: Places API call budget must be managed per session; redundant calls for cached places suppressed
NFR22: Navigate deep links must resolve on both platforms: Apple Maps/Google Maps URI on iOS; Google Maps URI/geo: on Android
NFR23: API timeout must be handled gracefully; app must not block indefinitely before activating degraded mode
NFR24: No heavy background processing — no background location polling, scoring, or network activity in MVP
NFR25: App cold start must reach first meaningful paint within 2 seconds
NFR26: Partial Places API failure must not block map rendering or interactions; failed places show UNKNOWN only
NFR27: Haptic feedback must be non-blocking — executes after verdict is already visible
NFR28: High-density map areas must be handled without degrading performance — via clustering, capping, or progressive loading

### Additional Requirements

- **ARCH-1 — Project Initialisation:** Bootstrap using `npx create-expo-app@latest touristTrap --template default@sdk-55`. Post-init additions: `npm install zustand`, `npx expo install @react-native-async-storage/async-storage react-native-maps`, `npx expo install jest jest-expo @types/jest --save-dev`
- **ARCH-2 — Route File Rule:** Route files in `app/` contain zero business logic. All scoring, API calls, state management, and signal extraction live exclusively in `src/`. Route files import from `src/` and render only.
- **ARCH-3 — Dependency Direction:** Enforce `constants → types → utils → core → services → selectors → store → components → app`. No reverse imports.
- **ARCH-4 — CachedVerdict Shape (locked):** `{ placeId: string; score: number; verdict: 'GO'|'MAYBE'|'AVOID'|'UNKNOWN'; reasons: string[]; distanceMeters: number; computedAt: number; confidence?: 'HIGH'|'MEDIUM' }` — sole permitted shape in store and cache
- **ARCH-5 — Result<T> Pattern:** All async service functions return `Result<T> = { ok: true; data: T } | { ok: false; error: 'timeout'|'network'|'quota'|'unknown' }`. Never throw.
- **ARCH-6 — Write-Through Cache:** After scoring, a single atomic operation writes to both Zustand store and AsyncStorage simultaneously. No split writes.
- **ARCH-7 — In-Flight Deduplication:** API client tracks pending requests by placeId. Duplicate calls for the same placeId receive the same Promise — no duplicate network calls.
- **ARCH-8 — AbortController Timeout:** API client uses AbortController with 8-second hard timeout. No axios dependency.
- **ARCH-9 — Atomic Store Updates:** All Zustand state changes in a single `set()` call. No sequential `set()` calls that could produce intermediate render states.
- **ARCH-10 — Viewport-Based Pin Rendering:** Only pins within the current map viewport are rendered. Pins outside viewport are not in the component tree.
- **ARCH-11 — Score Rounding:** Trap Score rounded to 1 decimal place. No further precision.
- **ARCH-12 — Reason Ordering:** Reason strings ordered by signal weight (highest weight first). Order is deterministic.
- **ARCH-13 — UNKNOWN Constraints:** UNKNOWN verdict has no reasons, no upgrade candidate, no CTA. These states cannot exist in the store for UNKNOWN.
- **ARCH-14 — Upgrade Candidate Constraints:** Upgrade candidates must have ≥2 reasons and verdict=GO. UNKNOWN places are excluded from upgrade candidate selection.
- **ARCH-15 — EAS Build:** Two profiles only — `development` and `production`. Manual EAS Build invocation. Manual TestFlight/Play Console upload.
- **ARCH-16 — Environment Variables:** `PLACES_API_KEY` and `MAPS_API_KEY` both required in `.env` and `.env.example`. Injected via `app.config.ts`.
- **ARCH-17 — Navigation Util:** `src/utils/navigation.ts` — platform-specific map URI builder: Apple Maps (`maps:`) on iOS, Google Maps URI + `geo:` fallback on Android. Deep link failure shows inline message, not a dialog.
- **ARCH-18 — Haptics Util:** `src/utils/haptics.ts` — fire-and-forget wrapper over `expo-haptics`. Max one haptic per interaction cycle (rate-limited in the util).
- **ARCH-19 — Scoring Formula:** `score = (review_count_penalty × 0.20) + (price_vs_rating × 0.25) + (regret_keyword_ratio × 0.35) + (photo_count_penalty × 0.10) + (one_time_reviewer_pct × 0.10)`. Normalized 0–10. Deterministic.
- **ARCH-20 — Trap Zone Cooldown:** Trap Zone does not re-trigger after dismiss unless user location changes by ≥200m.

### UX Design Requirements

UX-DR1: Implement `VERDICT_CONFIG` map as the single source of truth for all verdict-to-visual mappings — exported from `VerdictBadge.tsx`, consumed by all other components; no other file defines verdict colors, icons, or labels
UX-DR2: Implement 4pt spacing grid constants in `src/constants/` — all spacing values are multiples of 4; no inline spacing magic numbers in components
UX-DR3: Implement typography scale with 8 named levels: `displayLarge`, `placeHeading`, `verdictLabel`, `bodyText`, `reasonText`, `metaText`, `tagText`, `clusterCount` — defined in `src/constants/`
UX-DR4: VerdictBadge component with 3 size variants (`large`/`medium`/`small`), readonly props, consuming `VERDICT_CONFIG`; MAYBE badge uses `#111827` text (not white) — only verdict badge with dark text
UX-DR5: MapPin component wrapped in `React.memo` with explicit prop comparison; visual 36pt circle with 44×44pt transparent hit area; 5 states (approximate/scored/UNKNOWN/AVOID-map/selected); approximate → scored transition via `Animated.timing` opacity only
UX-DR6: PlaceCard bottom sheet with default height contract: GO/MAYBE at 240pt, AVOID at 340pt, UNKNOWN at 200pt — all required content visible without scroll at default height; CTA only renders after verdict is fully resolved (not during approximate phase)
UX-DR7: UpgradeCard embedded inline within PlaceCard AVOID variant — always above fold, GO-accented border, Navigate CTA uses `#22C55E`; session rejection tracked in store — upgrade not re-shown for this place after dismiss this session
UX-DR8: SignalBreakdown component — deferred mount (not in default render tree; conditionally mounted on expand trigger); zero performance impact on default card load
UX-DR9: TrapZoneSheet full-height bottom sheet — `#111827` dark surface, `accessibilityViewIsModal={true}`, 250ms ease-in fade transition from map; "I'll survive here" dismiss copy (not "Cancel")
UX-DR10: DegradedBanner with `pointerEvents="none"` (or equivalent) — informative amber strip; never intercepts touch events; `accessibilityRole="alert"` fires once on mount
UX-DR11: StalenessTag component — age string derived from `computedAt` at render time; displays "Scored Xh ago" / "Scored Xm ago"; `allowFontScaling={true}`
UX-DR12: SearchInput overlay — `autoFocus={true}` on TextInput mount; keyboard auto-dismisses on result selection and on list scroll; search close → card open chained animations completing in ≤300ms total
UX-DR13: SearchResultRow — VerdictBadge (small) visible before any tap; GO results ranked first; AVOID entries marked with red badge; readonly props
UX-DR14: Re-tap toggle behavior — tapping a pin whose card is already open dismisses the card without re-fetch or re-score; no new API call triggered
UX-DR15: Approximate card upgrade — card opened during approximate phase displays minimal content (badge at approximate color + name + distance, no CTA); upgrades automatically in-place when full scoring completes without requiring re-tap
UX-DR16: Default map pre-permission — a default (non-location-centered) map renders before location permission is granted; permission requested at first meaningful map interaction, not on cold launch
UX-DR17: Trap Zone transition — `Animated.timing` 250ms ease-in on TrapZoneSheet open; map remains visible beneath sheet edge during transition
UX-DR18: Trap Zone cooldown — after dismiss, Trap Zone does not re-trigger unless user location changes by ≥200m (checked via location service)
UX-DR19: Cluster interaction — tapping a cluster pin zooms the map; after zoom completes, screen reader focus moves to nearest individual pin; VoiceOver/TalkBack announces updated visible place count
UX-DR20: Distance localization — `formatDistance(meters, locale)` in `src/utils/distance.ts`; metric (m/km) for non-US locales, imperial (ft/mi) for US locale; locale derived from `Intl.DateTimeFormat().resolvedOptions().locale`
UX-DR21: Reduced motion — `AccessibilityInfo.isReduceMotionEnabled()` checked on app init, stored in `useSystemStore`; when active, all animation durations set to 0ms (transitions are instantaneous, not removed)
UX-DR22: Dynamic Type handling — `allowFontScaling={false}` on VerdictBadge label and CTA button labels only; `allowFontScaling={true}` on all other text; `numberOfLines` enforced on all text with defined line limits (reasons: 2 lines, meta: 1 line)
UX-DR23: Focus trap on bottom sheets — `accessibilityViewIsModal={true}` on PlaceCard, TrapZoneSheet, and SearchInput containers; `AccessibilityInfo.setAccessibilityFocus()` to VerdictBadge on PlaceCard open; focus returns to triggering map pin on dismiss
UX-DR24: Map screen reader traversal — map pins ordered nearest-first for VoiceOver/TalkBack swipe navigation; each pin carries `accessibilityLabel` ("[Place name], [verdict] verdict, [distance]") and `accessibilityHint` ("Tap to view details")
UX-DR25: Navigate CTAs always use `#22C55E` (GO green) regardless of the card's verdict state — the action color signals positive resolution, not the verdict color
UX-DR26: AVOID pin map opacity at 40% — recessive visual treatment on map to avoid red dominating the visual field; GO pins at full opacity; MAYBE intermediate
UX-DR27: Haptic rate limit — max one haptic per interaction cycle (cycle = pin tap → card dismiss); implemented in `src/utils/haptics.ts`; haptic fires after card is visible, never before
UX-DR28: Copy line limits enforced via `numberOfLines` — verdict reason: 2 lines / 45 chars; upgrade delta: 1 line / 40 chars; Trap Zone headline: 1 line / 50 chars; CTA: 1 line / 32 chars; degraded banner: 1 line / 55 chars
UX-DR29: Verdict label minimum 28pt Bold — hard floor on VerdictBadge label size; `allowFontScaling={false}` prevents system scaling below this
UX-DR30: Cold start no-internet — within 2 seconds shows explicit message ("No connection. Cached results unavailable.") with a Retry action; no blank screen, no crash, no silent failure

### FR Coverage Map

| FR | Epic | Summary |
|---|---|---|
| FR1 | Epic 2 | Location permission with rationale |
| FR2 | Epic 2 | Map with color-coded verdict pins |
| FR3 | Epic 2 | Approximate → scored pin transition |
| FR4 | Epic 2 | Four pin states: GO/MAYBE/AVOID/UNKNOWN |
| FR5 | Epic 2 | Scan-only decision path |
| FR6 | Epic 1 | Trap Score computation (5 signals) |
| FR7 | Epic 1 | Score → verdict classification |
| FR8 | Epic 1 | Regret-language phrase matching |
| FR9 | Epic 1 | Deterministic scoring |
| FR10 | Epic 1 | ≥2 human-readable reasons |
| FR11 | Epic 1 | UNKNOWN when insufficient signal |
| FR12 | Epic 1 | Busy status into verdict/reasons |
| FR13 | Epic 1 | Review count for confidence |
| FR14 | Epic 3 | Place Card: badge + distance + reasons + score |
| FR15 | Epic 3 | Distance on every Place Card |
| FR16 | Epic 3 | Time-contextual verdict qualifier |
| FR17 | Epic 3 | Signal breakdown expansion |
| FR18 | Epic 3 | Navigate from GO Place Card |
| FR19 | Epics 3 & 4 | Primary action contract (GO/AVOID/Upgrade) |
| FR20 | Epic 4 | Upgrade candidate selection logic |
| FR21 | Epic 4 | Upgrade suggestion on every AVOID card |
| FR22 | Epic 4 | Upgrade distance + delta signal |
| FR23 | Epic 4 | Navigate from upgrade card |
| FR24 | Epic 4 | Upgrade card always shows distance |
| FR25 | Epic 4 | MAYBE soft upgrade hint |
| FR26 | Epic 5 | Default radius scan + 1.5km fallback |
| FR27 | Epic 5 | Trap Zone State 1 (Best Available) |
| FR28 | Epic 5 | Trap Zone State 2 (Escape Route) |
| FR29 | Epic 5 | Navigate from escape route |
| FR30 | Epic 5 | Trap Zone dismiss without navigating |
| FR31 | Epic 3 | Search by name/category |
| FR32 | Epic 3 | Place Card for searched place (no map nav) |
| FR33 | Epic 6 | Session cache: verdict + reasons + score + distance + timestamp |
| FR34 | Epic 6 | Persistent cache ≤4hr, derived signals only |
| FR35 | Epic 6 | Staleness indicator on cached verdicts |
| FR36 | Epic 6 | Degraded mode banner |
| FR37 | Epic 6 | UNKNOWN pin when no cached verdict + no connectivity |
| FR38 | Epic 6 | Cold start no-internet message |
| FR39 | Epic 7 | Dual-channel verdict (color + label + icon) |
| FR40 | Epic 7 | Screen reader access to all verdict elements |
| FR41 | Epic 6 | Location data on-device only, not transmitted |
| FR42 | Epic 3 | Optional confidence indicator |

## Epic List

### Epic 1: Honest Verdict Engine
Users can trust the app to produce a deterministic, explainable Tourist Trap Score for any place — the scoring brain that powers every feature downstream.

**FRs covered:** FR6, FR7, FR8, FR9, FR10, FR11, FR12, FR13

**Delivers:** Scoring formula (5-signal weighted sum), regret keyword detection, reason generation (≥2, weight-ordered), UNKNOWN withholding logic, confidence signal, time-of-day context from popular_times. All pure functions, fully testable before any UI exists.

**Implementation note:** Story 1 is project initialisation (ARCH-1). All core architectural patterns (CachedVerdict shape, Result<T>, dependency direction, scoring constants, determinism rules) are established here.

---

### Epic 2: Map & Place Discovery
Users can open the app, grant location permission, view nearby places as color-coded verdict pins on a map, and make a confident decision by scanning alone — without tapping any pin.

**FRs covered:** FR1, FR2, FR3, FR4, FR5

**Delivers:** Location permission with contextual rationale, default map pre-permission, approximate → scored pin transition (~300–500ms), four pin states (GO/MAYBE/AVOID/UNKNOWN), scan-only decision path, pin clustering for dense areas.

**Implementation note:** Depends on Epic 1 scored pins. Map is the primary decision surface — the app's core promise is legible from this epic alone.

---

### Epic 3: Place Card & Navigation
Users can tap any map pin or search for a place to see the full verdict with reasons, understand the scoring rationale, and navigate directly to a GO place.

**FRs covered:** FR14, FR15, FR16, FR17, FR18, FR19 (GO → Navigate), FR31, FR32, FR42

**Delivers:** Place Card bottom sheet (240pt default, no-scroll contract), distance, time-contextual verdict qualifier, signal breakdown expansion (deferred mount), Navigate deep link (iOS + Android with fallback), search by name/category (GO-first ranking), confidence indicator. Re-tap toggle and approximate card auto-upgrade behavior.

**Implementation note:** FR19 partially covered here (GO path). AVOID/Upgrade path is Epic 4.

---

### Epic 4: Upgrade Resolution
Users who encounter an AVOID verdict are immediately shown a better nearby alternative — inline, no extra taps — and can navigate to it directly.

**FRs covered:** FR19 (AVOID → View Upgrade, Upgrade → Navigate), FR20, FR21, FR22, FR23, FR24, FR25

**Delivers:** Upgrade Engine candidate selection (nearest GO, Trap Score 0–3, ≥2 reasons, exclude UNKNOWN), inline UpgradeCard within AVOID Place Card (always above fold, GO-accented), delta signal ("68% less touristy · 350m"), MAYBE soft upgrade hint, session-scoped upgrade rejection (not re-shown after dismiss).

---

### Epic 5: Trap Zone Mode
Users in tourist-heavy areas receive honest, non-judgmental guidance — either a best available option or an escape route — and are never left without a clear path forward.

**FRs covered:** FR26, FR27, FR28, FR29, FR30

**Delivers:** Default radius scan (500–800m), 1.5km fallback expansion, State 1 Best Available (best Trap Score ≤ 6.0), State 2 Trap Zone + Escape Route (best score > 6.0 but GO found within 1.5km), 250ms dark surface transition, "I'll survive here" dismiss, Trap Zone cooldown (≥200m location change to re-trigger).

---

### Epic 6: Cache & Offline Resilience
Users can access verdicts with honest freshness indicators in poor connectivity, and always receive a clear informative message — never a blank screen or crash.

**FRs covered:** FR33, FR34, FR35, FR36, FR37, FR38, FR41

**Delivers:** Session cache + 2–4hr persistent cache (write-through, derived signals only, TTL-managed), staleness tags, non-blocking degraded mode banner, UNKNOWN grey pins for uncached places, cold start no-internet message with Retry (within 2 seconds), 8-second API timeout, partial failure isolation (failed places → UNKNOWN only), privacy enforcement (no raw API data persisted, no location transmitted).

---

### Epic 7: Accessible & Compliant
Every user — including screen reader users, those with Dynamic Type, reduced motion preferences, or color vision deficiencies — can access all verdict information and navigate the full app.

**FRs covered:** FR39, FR40

**Delivers:** WCAG AA contrast on all verdict pairings, 44×44pt touch targets (including MapPin hit area via hitSlop), VoiceOver/TalkBack on all verdict states and screens, spatial proximity pin traversal (nearest-first), focus trap on bottom sheets, Dynamic Type (verdict label locked, body text scales), reduced motion (instant transitions when active), distance localization (metric/imperial by locale), copy line limits enforced via numberOfLines.

---

## Epic 1: Honest Verdict Engine

Users can trust the app to produce a deterministic, explainable Tourist Trap Score for any place — the scoring brain that powers every feature downstream.

### Story 1.1: Project Initialisation & Type Foundation

As a developer,
I want the project bootstrapped with the correct stack, directory structure, locked TypeScript types, and environment configuration,
So that every subsequent story builds on an architecturally consistent, immediately runnable foundation with no warnings or type errors.

**Acceptance Criteria:**

**Given** the developer runs `npx create-expo-app@latest touristTrap --template default@sdk-55`
**When** post-init dependencies are added (`npm install zustand`, `npx expo install @react-native-async-storage/async-storage react-native-maps`, `npx expo install jest jest-expo @types/jest --save-dev`)
**Then** all packages install without peer dependency conflicts and `npx expo start` launches the app on iOS and Android without errors, runtime warnings, or TypeScript compiler errors

**Given** the `src/` directory is created with `constants/`, `types/`, `utils/`, `core/`, `services/`, `selectors/`, `store/`, `components/` subdirectories
**When** the project is reviewed
**Then** the structure matches the architecture spec exactly; no business logic exists in any `app/` route file; `tsc --noEmit` exits with zero errors

**Given** TypeScript type files are created (`verdict.ts`, `signals.ts`, `api.ts`, `system.ts`, `upgrade.ts`) in `src/types/`
**When** any other module imports from `src/types/`
**Then** the locked shapes are available: `Verdict`, `CachedVerdict`, `Result<T>`, `ApiError`, `SystemState`, `Signals`, `UpgradeCandidate`; all use `type` not `interface`; no `any` type is used anywhere in the type files

**Given** constants files are created (`scoring.ts`, `radius.ts`, `cache.ts`) in `src/constants/`
**When** the scoring engine or services import them
**Then** all scoring weights (0.20/0.25/0.35/0.10/0.10), verdict thresholds (0–3/4–6/7–10), radii (500–800m default, 1500m fallback), cache TTL (4hr), and UNKNOWN minimum-reason threshold are defined as named constants; no magic numbers appear in any `src/` module

**Given** `.env` and `.env.example` are created with `PLACES_API_KEY` and `MAPS_API_KEY`, and `app.config.ts` injects them via `process.env`
**When** the project is built
**Then** API keys are not committed to source control; `.env` is gitignored; the build does not expose keys in the app bundle

**Given** `eas.json` is created with `development` and `production` profiles only
**When** `eas build` is invoked
**Then** both profiles are valid and the build completes without errors

---

### Story 1.2: Scoring Engine

As a user,
I want the app to compute a deterministic Tourist Trap Score from place signals,
So that the same place always receives the same verdict and I can trust the result.

**Acceptance Criteria:**

**Given** valid signal inputs `{ reviewCountPenalty, priceVsRating, regretKeywordRatio, photoCountPenalty, oneTimeReviewerPct }` all normalized 0–1
**When** `scoringEngine.computeScore(signals)` is called
**Then** it returns a number in the range 0–10, rounded to exactly 1 decimal place, computed as: `((reviewCountPenalty × 0.20) + (priceVsRating × 0.25) + (regretKeywordRatio × 0.35) + (photoCountPenalty × 0.10) + (oneTimeReviewerPct × 0.10)) × 10`

**Given** the same signal inputs are provided on two separate calls
**When** `computeScore` executes
**Then** both calls return the identical value — no randomness, no timestamp variance, no session dependency

**Given** a computed score value
**When** `scoringEngine.classifyVerdict(score)` is called
**Then** score 0.0–3.0 returns `'GO'`; score 4.0–6.0 returns `'MAYBE'`; score 7.0–10.0 returns `'AVOID'`; thresholds are sourced exclusively from `src/constants/scoring.ts` — not hardcoded in the function

**Given** boundary values at verdict thresholds
**When** `classifyVerdict` is called with exactly `3.0`, `4.0`, and `7.0`
**Then** `3.0` → `'GO'`; `4.0` → `'MAYBE'`; `7.0` → `'AVOID'`; boundary assignment is unambiguous and consistent with constants

**Given** `scoringEngine.ts` is a pure function module in `src/core/` with no imports beyond `src/constants/` and `src/types/`
**When** Jest unit tests run
**Then** scoring formula, rounding behavior, all verdict classification branches, and all three boundary values (3.0, 4.0, 7.0) are covered; the module has no side effects

---

### Story 1.3: Signal Extraction

As a user,
I want the app to extract honest scoring signals from a place's data,
So that the Trap Score reflects real-world evidence from reviews, pricing, photos, and crowd patterns.

**Acceptance Criteria:**

**Given** a Places API response with `reviews`, `price_level`, `rating`, `user_ratings_total`, `photos`, and `opening_hours`
**When** `signalExtractor.extract(placeData)` is called
**Then** it returns a `Signals` object with all 5 penalty fields populated: `reviewCountPenalty`, `priceVsRating`, `regretKeywordRatio`, `photoCountPenalty`, `oneTimeReviewerPct`

**Given** review text containing any phrase from the regret-language list (e.g., "overpriced", "tourist trap", "not worth it", "waste of money", "disappointed", "expected better", "overcrowded")
**When** signal extraction runs on that review text
**Then** `regretKeywordRatio` is greater than 0; matching is case-insensitive (e.g., "Overpriced" and "OVERPRICED" both match) and exact-match only (e.g., "price" does not match "overpriced"; "trap" does not match "tourist trap")

**Given** review text containing none of the regret-language phrases
**When** signal extraction runs
**Then** `regretKeywordRatio` is exactly 0

**Given** a place with more reviews than the configured sample limit (max 20–30 reviews, defined in `src/constants/scoring.ts`)
**When** signal extraction runs
**Then** only the most recent N reviews up to the sample limit are analysed; the sample size cap is sourced from constants, not hardcoded in the extractor

**Given** `popular_times` data is present and the current hour is within a peak period for the current day
**When** signal extraction runs
**Then** `isBusyNow` is `true` in the signals output

**Given** `popular_times` data is absent from the API response
**When** signal extraction runs
**Then** `isBusyNow` defaults to `false`; no error is thrown; no `undefined` propagates into the signals object

**Given** any expected field is missing from the API response
**When** signal extraction runs
**Then** the missing field defaults to a neutral value (0 for numeric penalties, `false` for booleans); the function never throws and never returns `undefined` for any signal field

**Given** `user_ratings_total` is present
**When** signal extraction runs
**Then** `reviewCount` is included in the output for downstream confidence scoring

---

### Story 1.4: Reason Generation & UNKNOWN Logic

As a user,
I want the app to explain every verdict in plain language with no duplicate reasons, and honestly withhold a verdict when evidence is insufficient,
So that I always understand why a place was rated the way it was — and I'm never shown an unsupported or repeated verdict signal.

**Acceptance Criteria:**

**Given** a `Signals` object with sufficient data (signals that produce ≥2 non-trivial reason strings)
**When** `reasonGenerator.generate(signals)` is called
**Then** it returns an array of ≥2 unique reason strings, ordered by signal weight descending (regretKeywordRatio at 0.35 first, priceVsRating at 0.25 second, reviewCountPenalty at 0.20 third, photoCountPenalty at 0.10 fourth, oneTimeReviewerPct at 0.10 fifth); order is deterministic and identical across calls with identical inputs

**Given** the same `Signals` object is passed on two separate calls
**When** `reasonGenerator.generate` executes
**Then** the returned reason arrays are identical in content and order — no randomness, no call-order variance

**Given** generated reason strings in an output array
**When** the array is inspected
**Then** no two strings are identical; duplicate reasons are suppressed before the array is returned

**Given** `isBusyNow` is `true` in the signals
**When** reason generation runs
**Then** a time-contextual reason string is included (e.g., "Peak tourist hour right now"); it is appended after weight-ordered reasons

**Given** signals that produce fewer than 2 non-trivial reason strings
**When** `reasonGenerator.generate(signals)` is called
**Then** it returns an empty array `[]`; the minimum-reason threshold (2) is sourced from `src/constants/scoring.ts`, not hardcoded in the generator

**Given** `verdict === 'UNKNOWN'` (reason array is empty)
**When** a `CachedVerdict` is constructed
**Then** `reasons` is `[]`, no `confidence` field is present, and no upgrade-related fields exist — UNKNOWN constraints are enforced at construction time, not at render time

**Given** any generated reason string
**When** it is added to the output array
**Then** it is ≤45 characters; the generator never produces a reason string exceeding this limit

**Given** Jest unit tests run for `reasonGenerator.ts`
**When** all branches execute
**Then** weight-ordered output, determinism, duplicate suppression, busy-now inclusion, insufficient-signal UNKNOWN path, character limit, and UNKNOWN constraint enforcement are all covered

---

## Epic 2: Map & Place Discovery

Users can open the app, grant location permission, view nearby places as color-coded verdict pins on a map, and make a confident decision by scanning alone — without tapping any pin.

### Story 2.1: Location Permission & Default Map

As a user,
I want the app to show a map immediately on launch and only ask for my location when I perform a location-dependent action,
So that I understand why the app needs my location before I'm asked — and I'm never blocked on a cold empty screen.

**Acceptance Criteria:**

**Given** the user opens the app for the first time with location permission not yet granted
**When** the app reaches first meaningful paint
**Then** a default map (city/country zoom, no pins) is visible within 2 seconds; no permission dialog appears on cold launch; no permission dialog appears on passive map pan

**Given** the user performs their first location-dependent action (e.g., taps "Find nearby places", taps a location-center button, or initiates a proximity search)
**When** that action fires
**Then** a permission rationale is shown explaining why location is needed, followed by the system permission prompt; passive map panning does not trigger the permission flow

**Given** the user grants location permission
**When** permission is confirmed
**Then** the map re-centers on the user's current location and begins loading nearby place pins

**Given** location acquisition takes longer than 1.5 seconds after permission is granted
**When** the timeout elapses
**Then** the app shows a non-blocking inline indicator (e.g., "Finding your location…") and continues attempting to acquire location; the map remains interactive; no crash, no blank screen, no spinner blocking the map

**Given** the user denies location permission
**When** permission is denied
**Then** a clear, non-crashing message is displayed explaining that the core feature requires location; the default map remains visible

**Given** the user has previously granted location permission
**When** the app opens on a subsequent launch
**Then** the map centers on the user's current location immediately, skipping the rationale; permission is not re-requested

---

### Story 2.2: Approximate Pin Rendering

As a user,
I want to see colored pins appear immediately when the map loads, updating to full verdict pins as scoring completes,
So that I get an instant visual signal about nearby places — and UNKNOWN only appears when scoring genuinely fails, not as a placeholder.

**Acceptance Criteria:**

**Given** location permission is granted and nearby places are loading
**When** the map view mounts
**Then** approximate pins render immediately for all nearby places within the current viewport at 60% opacity with no icon; all places start in the approximate state before any scoring completes; only pins within the current visible viewport are rendered — off-viewport pins are not in the component tree

**Given** full scoring completes for a place (~300–500ms after map load)
**When** the scored result is received
**Then** the pin transitions from approximate (60% opacity, no icon) to scored (full opacity, icon) via `Animated.timing` (200ms); each pin transitions exactly once per scoring cycle — no flicker, no re-transition on unrelated re-renders

**Given** scoring fails for a place (API error, timeout, or insufficient signal)
**When** the failure result is received
**Then** that pin transitions from approximate to UNKNOWN (grey `#6B7280`, full opacity, grey circle icon); UNKNOWN is only shown after a definitive scoring failure — never as an initial placeholder

**Given** the user pans the map to reveal new places outside the previously rendered viewport
**When** new places enter the viewport
**Then** those newly visible pins begin rendering in the approximate state and proceed through the scoring pipeline; off-viewport pins that leave the viewport are removed from the component tree

**Given** the map is in a high-density area
**When** pins are rendered
**Then** overlapping pins at the current zoom level are clustered; the map remains responsive at 60fps during pin load and cluster transitions

---

### Story 2.3: Scored Pin States & Map Decision Surface

As a user,
I want to see four distinct, glanceable pin states on the map — GO, MAYBE, AVOID, and UNKNOWN — so that I can make a confident decision by scanning alone, with the currently selected pin clearly elevated above the rest.

**Acceptance Criteria:**

**Given** a place with a fully scored verdict
**When** its pin is rendered on the map
**Then** GO pins display as `#22C55E` full opacity; MAYBE pins as `#EAB308` full opacity; AVOID pins as `#EF4444` at 40% opacity; UNKNOWN pins as `#6B7280` full opacity; all colors sourced from `VERDICT_CONFIG`

**Given** pins of all four verdict states are visible simultaneously
**When** the user scans the map
**Then** verdict states are distinguishable by both color and icon shape (GO: checkmark, MAYBE: warning triangle, AVOID: block circle, UNKNOWN: grey circle); color is never the sole differentiator

**Given** a pin transitions from approximate to its final scored verdict state
**When** the transition completes
**Then** it transitions exactly once — no subsequent flicker, no re-animation, no state reversal; the transition is idempotent for the same scoring result

**Given** the user taps a pin and its Place Card opens
**When** the pin enters the selected state
**Then** it renders at 1.2× scale with an elevated drop shadow, visually above all non-selected pins; non-selected pins do not change appearance

**Given** the user dismisses the Place Card (via drag or tap-outside)
**When** the card closes
**Then** the previously selected pin returns to its normal unselected appearance; no other pins are affected

**Given** a MapPin component receives `verdict` and `isSelected` props
**When** the parent re-renders for unrelated reasons
**Then** the MapPin does not re-render (React.memo); map interaction remains at 60fps

**Given** each MapPin has a 36pt visual diameter
**When** tapped
**Then** the hit area is 44×44pt via `hitSlop`; pins in dense areas remain individually tappable

---

### Story 2.4: Cluster Interaction

As a user,
I want to tap a cluster of pins to zoom into the individual places it represents at a predictable zoom level,
So that I can explore dense areas without accidental double-taps or unpredictable map jumps.

**Acceptance Criteria:**

**Given** multiple pins are overlapping at the current zoom level and shown as a cluster
**When** the user taps the cluster pin
**Then** the map zooms to the cluster centroid at a fixed zoom step (current zoom + defined increment from `src/constants/`); the zoom target is deterministic — the same cluster always zooms to the same centroid and zoom level

**Given** the user taps a cluster pin while a zoom animation is already in progress
**When** the second tap fires
**Then** it is debounced and ignored until the current zoom animation completes; no double-zoom, no erratic map jump

**Given** zoom completes and individual pins become visible
**When** the cluster disbands
**Then** newly visible pins begin their approximate → scored transition if not yet scored; previously cached pins render at their full verdict state immediately

**Given** a screen reader user activates a cluster pin
**When** zoom completes
**Then** screen reader focus moves to the nearest individual pin; VoiceOver/TalkBack announces the updated visible place count (e.g., "4 places now visible")

**Given** a cluster pin is visible to a screen reader
**When** reached via swipe navigation
**Then** `accessibilityLabel` reads "[n] places in this area" and `accessibilityHint` reads "Tap to zoom in and see individual places"

---

## Epic 3: Place Card & Navigation

Users can tap any map pin or search for a place to see the full verdict with reasons, understand the scoring rationale, and navigate directly to a GO place.

### Story 3.1: Place Card — Core Verdict Display

As a user,
I want to tap any map pin and see the full verdict, distance, and reasons in a bottom sheet,
So that I understand the evidence behind the score within 1.5 seconds, with only the latest tapped pin opening if I tap quickly.

**Acceptance Criteria:**

**Given** the user taps a scored map pin
**When** the tap fires
**Then** a Place Card bottom sheet opens at its default height within 300ms showing: VerdictBadge (large), place name, distance, time-contextual qualifier, and ≥2 reason strings ordered by signal weight

**Given** the user taps multiple pins in rapid succession
**When** multiple tap events fire before the first card has opened
**Then** only the last tapped pin's card opens; earlier taps are cancelled; no overlapping cards, no queued openings

**Given** the Place Card renders distance
**When** the distance value is displayed
**Then** it is sourced exclusively from `CachedVerdict.distanceMeters` (computed and stored at scoring time); no real-time distance recalculation occurs during card render

**Given** the Place Card opens
**When** the verdict is fully resolved
**Then** the primary CTA (Navigate for GO; upgrade section for AVOID; none for MAYBE/UNKNOWN) is visible without scroll at default card height; CTA does not render until the verdict is resolved — it is absent during the approximate phase

**Given** the Place Card default heights (GO/MAYBE: 240pt, AVOID: 340pt, UNKNOWN: 200pt)
**When** all required elements are rendered
**Then** no scroll is required to see verdict badge, place name, distance, reasons, and CTA within the default height for each variant

**Given** the user taps a pin whose Place Card is already open
**When** the re-tap fires
**Then** the card dismisses immediately; no API call is made; no re-score occurs

**Given** the user taps a pin during the approximate phase (scoring not yet complete)
**When** the card opens
**Then** it shows the minimal approximate card (badge at approximate color, name, distance) with no CTA; when scoring completes, the card content updates in-place exactly once — no flicker, no second transition; the update is idempotent for the same scoring result

**Given** the place is already in session or persistent cache
**When** the card opens
**Then** the Places API detail call is suppressed; the cached verdict, reasons, score, and distance are displayed; a StalenessTag shows "Scored Xh ago" or "Scored Xm ago"

---

### Story 3.2: Time-Contextual Verdict & Signal Breakdown

As a user,
I want to see whether a verdict applies right now or at a specific time, and optionally drill into the full signal breakdown rendered instantly,
So that I can make a time-aware decision and trust that the breakdown matches the score I was shown.

**Acceptance Criteria:**

**Given** `popular_times` data is available and `isBusyNow` is true
**When** the Place Card renders the verdict label
**Then** the time-contextual qualifier displays "Right now" alongside the verdict badge

**Given** `popular_times` data reflects a peak period for the current evening
**When** the Place Card renders
**Then** the qualifier displays "Tonight"; no qualifier appears if `popular_times` data is unavailable

**Given** the user taps the "Signal breakdown" expand trigger
**When** the trigger fires
**Then** the SignalBreakdown component mounts and renders within 1 frame (synchronous mount — no async data fetch required; all signal data is already available in the cached verdict); the sheet expansion animation begins immediately after mount completes within 300ms total

**Given** the SignalBreakdown is expanded
**When** the numeric Trap Score is displayed
**Then** it matches `CachedVerdict.score` exactly (same value, same 1-decimal rounding) — no re-computation, no discrepancy between the score shown on the badge and the score shown in the breakdown

**Given** the SignalBreakdown is expanded for a GO or MAYBE verdict
**When** it renders
**Then** it shows each scoring signal (name, weight bar, contribution), the Trap Score (`score / 10`), and the confidence indicator if `reviewCount` exceeds the HIGH threshold; UNKNOWN verdicts never show a signal breakdown

**Given** the user collapses the signal breakdown
**When** collapse completes
**Then** the SignalBreakdown unmounts; the card returns to default height; no stale state persists

---

### Story 3.3: Navigate from GO Place Card

As a user,
I want to tap Navigate on a GO verdict card and be taken to that place in my Maps app — with the button disabled until navigation resolves,
So that I can act on a verdict without double-tapping or triggering duplicate deep links.

**Acceptance Criteria:**

**Given** a GO verdict Place Card is open and the verdict is fully resolved
**When** the Navigate CTA renders
**Then** it is colored `#22C55E`, is the sole primary CTA on the card, and is enabled and tappable

**Given** the user taps the Navigate CTA
**When** the tap fires
**Then** the CTA becomes disabled immediately (visual disabled state, not re-tappable) until the deep link resolution completes or fails; no duplicate deep links are opened from a single interaction cycle

**Given** the Navigate CTA is tapped on iOS
**When** the link resolves
**Then** `src/utils/navigation.ts` opens an Apple Maps URI (`maps:?q=[name]&ll=[lat],[lng]`); if unavailable, falls back to Google Maps URI (`comgooglemaps://`)

**Given** the Navigate CTA is tapped on Android
**When** the link resolves
**Then** `src/utils/navigation.ts` opens a Google Maps URI; if unavailable, falls back to `geo:[lat],[lng]?q=[name]`

**Given** all navigation deep links fail
**When** failure is detected
**Then** an inline non-blocking message appears: "Navigation app unavailable. Search for [place name] in your browser."; no alert dialog; CTA re-enables after failure

**Given** a haptic should fire on verdict delivery
**When** the final verdict renders (not on Navigate tap, not during approximate phase)
**Then** the haptic fires after the card is fully visible and the verdict is final; GO triggers a light impact haptic; AVOID triggers a medium impact haptic; max one haptic fires per interaction cycle (pin tap → card dismiss)

---

### Story 3.4: Search by Name or Category

As a user,
I want to search for a specific place by name or category with debounced input and distance-sorted results,
So that I can check a place I already have in mind without map navigation, and results are ranked usefully.

**Acceptance Criteria:**

**Given** the user taps the search icon
**When** the overlay opens
**Then** the TextInput receives focus automatically and the keyboard appears without a secondary tap; the overlay appears within 200ms

**Given** the user types in the search input
**When** keystrokes fire
**Then** the search query is debounced (~300ms after the last keystroke) before the search executes; no search fires on every individual keystroke

**Given** results are available
**When** the results list renders
**Then** results are grouped by verdict: GO first, MAYBE second, AVOID third, UNKNOWN last; within each verdict group, results are sorted by distance ascending (nearest first); each row shows place name, VerdictBadge (small), and distance

**Given** the user selects a result
**When** the selection fires
**Then** the search overlay dismisses (150ms ease-out); the Place Card opens for the selected place (150ms ease-out beginning as overlay finishes); total close-to-open completes in ≤300ms; keyboard dismisses on selection

**Given** the user scrolls the results list
**When** scroll begins
**Then** the keyboard dismisses immediately

**Given** no results match the query
**When** the results area renders
**Then** "No results found" is displayed (one line, ≤20 characters, no illustration); search input remains active

**Given** the user taps back/dismiss
**When** the overlay closes
**Then** the map returns to its last position; no Place Card opens; keyboard dismisses

---

### Story 3.5: UNKNOWN Place Card & Confidence Indicator

As a user,
I want to see an honest minimal card when no verdict is available — with UNKNOWN constraints enforced at the data level — and an optional confidence indicator on strong verdicts,
So that I'm never shown an unsupported score and I can calibrate trust in what I see.

**Acceptance Criteria:**

**Given** the user taps an UNKNOWN pin
**When** the Place Card opens
**Then** it shows: grey VerdictBadge, place name, distance; the `CachedVerdict` for this place has `reasons: []`, no `confidence` field, and no upgrade-related fields — these constraints are enforced when the `CachedVerdict` is constructed, not at render time; the UI component cannot display reasons, a CTA, or a confidence indicator because those fields do not exist in the data shape

**Given** an UNKNOWN Place Card is open
**When** the user reviews it
**Then** copy reads "No verdict available"; no apology, no retry prompt, no error state; card fits at 200pt without scroll

**Given** a GO or MAYBE verdict with `reviewCount` above the HIGH confidence threshold (defined in `src/constants/scoring.ts`)
**When** the Place Card renders
**Then** a confidence indicator is visible at secondary visual weight below the reasons (e.g., "Based on 47 reviews"); it never overrides the verdict badge or changes its visual weight

**Given** a GO or MAYBE verdict with `reviewCount` below the HIGH threshold
**When** the Place Card renders
**Then** no confidence indicator is shown; the verdict badge is unaffected

**Given** an AVOID, UNKNOWN, Trap Zone, or degraded-mode card
**When** any of these render
**Then** no confidence indicator is shown on any of these states — confidence is only valid when signal strength is verified

---

## Epic 4: Upgrade Resolution

Users who encounter an AVOID verdict are immediately shown a better nearby alternative — inline, no extra taps — and can navigate to it directly.

### Story 4.1: Upgrade Engine & Candidate Selection

As a user,
I want the app to automatically identify the best nearby alternative when I encounter an AVOID verdict — computed once per session from cached data first,
So that I'm never left at a dead end and the upgrade suggestion is meaningfully better, not marginally different.

**Acceptance Criteria:**

**Given** a place receives an AVOID verdict (score 7–10)
**When** the Upgrade Engine runs
**Then** it first queries places already in the session cache before making any API call; candidates not in cache are fetched only if no suitable cached candidate exists within the upgrade radius (500–800m from `src/constants/radius.ts`)

**Given** the Upgrade Engine queries candidates
**When** it filters the candidate pool
**Then** it includes only places with verdict `'GO'` (score 0–3), ≥2 reasons, and `distanceMeters` within the upgrade radius; UNKNOWN places and places with fewer than 2 reasons are unconditionally excluded

**Given** multiple GO candidates exist within the upgrade radius
**When** the Upgrade Engine selects a candidate
**Then** it selects the nearest by `distanceMeters`; ties broken first by distance (exact float comparison), then by `placeId` alphabetically — selection is fully deterministic; same inputs always produce the same candidate

**Given** a candidate is found
**When** its score delta is evaluated
**Then** the improvement is meaningful: the upgrade candidate's Trap Score must be at least 2.0 points lower than the AVOID place's score; candidates with a score delta < 2.0 are excluded; if no candidate meets this threshold, `upgradeCandidate` is `null`

**Given** no GO candidate exists within the default upgrade radius after filtering
**When** the Upgrade Engine exhausts the default radius
**Then** it expands to the Trap Zone fallback radius (1500m from `src/constants/radius.ts`) and repeats the same candidate filter and tie-breaker logic

**Given** no qualifying candidate exists within 1500m
**When** the engine completes
**Then** `upgradeCandidate` is `null`; the AVOID card renders without an UpgradeCard; no broken state

**Given** the Upgrade Engine has already computed a candidate for a given `placeId` in the current session
**When** the same AVOID place card is opened again (e.g., user dismisses and re-taps)
**Then** the cached upgrade candidate is returned immediately without re-running the engine; upgrade computation happens at most once per `placeId` per session

**Given** the upgrade candidate is confirmed
**When** its delta signal is computed
**Then** percentage reduction = `Math.round((avoidScore - upgradeScore) / avoidScore × 100)`; distance is sourced from `CachedVerdict.distanceMeters` of the upgrade candidate; no live recalculation

---

### Story 4.2: Inline Upgrade Card on AVOID Verdict

As a user,
I want to see the better nearby alternative inline on every AVOID card — above the fold, visually dominant, with a disabled Navigate CTA until resolved,
So that my next step is obvious and I can't accidentally trigger duplicate navigations.

**Acceptance Criteria:**

**Given** an AVOID verdict Place Card opens and an upgrade candidate exists
**When** the card renders at default height (340pt)
**Then** the UpgradeCard is fully visible without scroll, positioned between the reason strings and the bottom of the visible sheet area; it is the most visually prominent element in the lower half of the card (GO-accented `#22C55E` left border or top stripe, distinct surface treatment)

**Given** the UpgradeCard is rendered
**When** its content is visible
**Then** it shows: GO VerdictBadge (medium, from `VERDICT_CONFIG`), upgrade place name, delta signal formatted as "[X]% less touristy · [distance][unit]" on one line (≤40 characters), and a Navigate CTA colored `#22C55E`; both percentage and distance appear on the same line with " · " separator

**Given** the user taps the Navigate CTA on the UpgradeCard
**When** the tap fires
**Then** the CTA disables immediately (not re-tappable) until the deep link resolves or fails; the same platform-specific deep link logic from Story 3.3 applies; on failure, an inline message appears and the CTA re-enables

**Given** an AVOID Place Card is open but no qualifying upgrade candidate exists
**When** the card renders
**Then** no UpgradeCard section is shown; the AVOID card renders at standard height without the upgrade section; no placeholder, no "no upgrade found" copy

**Given** the user dismisses the AVOID Place Card (drag or tap-outside)
**When** the card closes
**Then** the session store records upgrade rejection for this `placeId`; the UpgradeCard is not re-shown for this place this session

---

### Story 4.3: MAYBE Soft Upgrade Hint

As a user,
I want to see a non-intrusive upgrade suggestion on MAYBE cards that expands using the same UpgradeCard component — with debounced taps and clean collapse behavior,
So that I'm informed without being forced, and the implementation reuses established patterns.

**Acceptance Criteria:**

**Given** a MAYBE verdict Place Card is open and a qualifying GO upgrade candidate exists within the upgrade radius
**When** the card renders
**Then** a soft upgrade hint appears below the reason strings at secondary visual weight (text-link style, not a filled button); copy: "A better option exists nearby"; it does not compete visually with the verdict badge or reason strings

**Given** the user taps the soft upgrade hint
**When** the tap fires
**Then** the tap is debounced — if the UpgradeCard expansion animation is already in progress, additional taps are ignored until expansion completes; the same `UpgradeCard` component used in Story 4.2 is rendered below the hint (no duplicate upgrade logic)

**Given** the UpgradeCard is expanded on a MAYBE card
**When** the Navigate CTA inside it is tapped
**Then** the same disable-until-resolved and deep link fallback behavior from Story 4.2 applies

**Given** the user collapses the UpgradeCard (taps the hint again or taps a collapse trigger)
**When** collapse completes
**Then** the UpgradeCard unmounts; the card returns to showing the soft hint text in its original position; the hint is re-tappable

**Given** the user dismisses the MAYBE card without tapping the hint
**When** the card closes
**Then** no session rejection is recorded for MAYBE upgrades; the hint may re-appear on subsequent card opens for the same place

**Given** a MAYBE verdict Place Card is open and no qualifying GO candidate exists
**When** the card renders
**Then** no soft upgrade hint is shown; the MAYBE card renders without any upgrade section

---

## Epic 5: Trap Zone Mode

**Goal:** Detect when the user is in a dense tourist area with no good options in the default radius, expand to a 1.5km fallback, and present a clear directional decision surface (State 1: Best Available / State 2: Escape Route) with a controlled dismiss and location-based cooldown.

**FRs covered:** FR23, FR24, FR25, FR26, FR27

---

### Story 5.1: Trap Zone Detection & Radius Expansion

As a user scanning a dense tourist area,
I want the app to automatically expand its search when no GO place exists nearby — with a timeout fallback, de-duplicated results, and deterministic selection,
So that I always get a useful direction even in the worst tourist traps, reliably and without flicker.

**Acceptance Criteria:**

**Given** scored places are loaded for the default radius (500–800m)
**When** no place has verdict GO
**Then** the system triggers a 1.5km fallback radius expansion without user action; if the expansion call does not complete within ~1.5s, the system falls back to State 1 evaluation using default-radius results only (no indefinite wait)

**Given** the fallback expansion is triggered
**When** the expanded radius fetch completes
**Then** scored results from the expanded zone are merged into the place store without resetting existing pins; duplicate `placeId` entries are suppressed — the existing cached entry wins; no place appears twice in the evaluated set

**Given** the fallback expansion returns at least one GO-verdict place
**When** the Trap Zone evaluation runs
**Then** Trap Zone State 2 (Escape Route) is triggered using the nearest GO place in the expanded zone; ties broken alphabetically by `placeId` for full determinism

**Given** the fallback expansion returns no GO-verdict place either
**When** the Trap Zone evaluation runs
**Then** Trap Zone State 1 (Best Available) is triggered using the lowest-scored place in the default radius; ties broken alphabetically by `placeId`

**Given** the system is in degraded mode (cache-only)
**When** no GO place is found in the default radius
**Then** the radius expansion is skipped and no Trap Zone screen is shown (insufficient signal to evaluate escape route)

**Technical Notes:**
- Trap Zone evaluation runs after all default-radius places are scored — never on partial results
- Default radius scan must be complete (or timed out) before fallback expansion starts
- Fallback expansion is a single additional Places API call; existing places are not re-fetched
- The 1.5s expansion timeout is a hard abort via `AbortController`; on timeout, evaluation proceeds with what exists
- Deduplication uses `placeId` as key — canonical value always the existing `CachedVerdict` entry
- The merged result set uses the same `CachedVerdict` shape — no new data types
- FR23, ARCH-14 (radius constants in `src/constants/scoring.ts`)

---

### Story 5.2: Trap Zone Screen States

As a user in a tourist-heavy area,
I want to see a clear Trap Zone notification telling me whether to stay or escape — resolved once per evaluation cycle with a single CTA and preserved map state,
So that I can make a fast decision without manually comparing every place, without UI flicker, and without losing my map position.

**Acceptance Criteria:**

**Given** Trap Zone State 1 is triggered (best available has Trap Score ≤ 6.0)
**When** the Trap Zone screen renders
**Then** it shows: area label, "Best Available" heading, the least-bad place name + verdict badge + distance, ≥2 signal reasons, and exactly one primary CTA: Navigate; no secondary CTAs compete for primary visual weight

**Given** Trap Zone State 2 is triggered (best available in default radius has Trap Score > 6.0 AND a GO place exists within 1.5km)
**When** the Trap Zone screen renders
**Then** it shows: area label, "Escape Route" heading, the GO-verdict place name + verdict badge + distance, ≥2 signal reasons, delta signal (e.g., "68% less touristy · 350m"), and exactly one primary CTA: Navigate; dismiss is secondary weight only

**Given** either Trap Zone state is active
**When** the screen transitions from map to Trap Zone view
**Then** the dark surface appears within 250ms using a fade transition; if `isReduceMotionEnabled` is true, the transition duration is 0ms (instant swap, no animation)

**Given** Trap Zone evaluation completes
**When** the state (1 or 2) is determined
**Then** the state is resolved once and locked for that evaluation cycle; subsequent place scoring updates or store changes do not re-evaluate or switch between states mid-display (no flicker)

**Given** the user taps the Navigate CTA
**When** navigation is initiated
**Then** the CTA disables immediately until the deep link resolves or fails; the Trap Zone screen remains visible until the user explicitly dismisses it (navigation does not auto-close the screen)

**Given** the user dismisses the Trap Zone screen (Story 5.3)
**When** they return to the map
**Then** the map is in the same scroll position, zoom level, and selected-pin state as when they left; no map state is reset by the Trap Zone transition

**Given** the screen reader traverses the Trap Zone screen
**When** focus moves through the content
**Then** heading, place name, verdict badge, distance, reasons, and CTA are announced in document order with no skipped elements

**Technical Notes:**
- Trap Zone screen is a dedicated route (`app/trap-zone.tsx`) — thin shell only; all logic in `useTrapZoneStore`
- Dark surface: background `#111827`, full-screen route transition — not a modal overlay
- State is locked in `useTrapZoneStore` at evaluation time: `{ state: 1 | 2; place: CachedVerdict; lockedAt: number }`; no reactive re-evaluation after lock
- Map state preservation: scroll/zoom/selection stored in `useMapStore` before Trap Zone route push; restored on pop
- Navigate CTA disabled-until-resolved: same pattern as Story 3.3 and 4.2
- Copy tone: dry, confident — "The area's mostly a trap. Here's your least-bad option." (State 1) / "There's a way out. 350m." (State 2)
- Delta signal format: `"{pct}% less touristy · {distance}"` — reuses `formatDistance` utility; ≤40 chars on one line
- FR24, FR25, FR26, UX-DR-18 (dark surface), UX-DR-19 (250ms transition)

---

### Story 5.3: Trap Zone Dismiss & Cooldown

As a user who has seen the Trap Zone screen,
I want to dismiss it without being forced to navigate — with a precise cooldown, clean session reset, and idempotent dismiss,
So that I retain full control, and the cooldown state is always coherent regardless of how I interact.

**Acceptance Criteria:**

**Given** the Trap Zone screen is visible (either state)
**When** the user taps "I'll survive here" or uses the back gesture
**Then** the Trap Zone screen closes and the user is returned to the map with no navigation initiated; if `dismissTrapZone()` is called more than once (e.g., double-tap, gesture + button simultaneously), the second call is a no-op — dismiss is idempotent

**Given** the user has dismissed a Trap Zone screen
**When** the user's location changes by less than 200m (haversine distance)
**Then** the Trap Zone screen does not re-trigger for the same area; the haversine calculation uses the dismiss location recorded at the moment of dismissal, not the location at evaluation time

**Given** the user has dismissed a Trap Zone screen
**When** the user's location changes by ≥200m (haversine distance)
**Then** the Trap Zone evaluation runs again from scratch for the new location

**Given** a new app session starts (explicit termination or >4hr inactivity)
**When** the session initializes
**Then** any Trap Zone cooldown from the previous session is cleared; the new session starts with no active cooldown regardless of prior dismiss location

**Given** the user navigates away from the map (e.g., opens search) after dismissal
**When** the user returns to the map
**Then** the Trap Zone does not re-show unless the 200m cooldown has been satisfied

**Given** the dismiss action is announced by the screen reader
**When** focus lands on the dismiss CTA
**Then** it reads the full label: "I'll survive here. Dismiss Trap Zone." (or equivalent explicit accessible label)

**Given** the Trap Zone screen transitions back to the map on dismiss
**When** reduce motion is enabled
**Then** the reverse transition is instant (0ms duration); no animation plays

**Technical Notes:**
- Cooldown stored in `useTrapZoneStore`: `{ dismissedAt: number; dismissLocation: LatLng | null }`
- `dismissLocation` set atomically at dismiss time; never updated while cooldown is active
- `dismissTrapZone()` action: checks `dismissedAt !== null` before applying state change — second call returns early
- Distance check uses `haversineDistance(dismissLocation, currentLocation)` from `src/utils/distance.ts`
- Session reset: `useTrapZoneStore` rehydrates with `dismissedAt: null, dismissLocation: null` on session init
- Back gesture and dismiss CTA call the same `dismissTrapZone()` action — no duplicate logic
- FR27, UX-DR-20 (200m cooldown), UX-DR-21 (dismiss without navigate)

---

## Epic 6: Cache & Offline Resilience

**Goal:** Implement write-through caching with session-scoped in-memory state and persistent AsyncStorage across sessions (≤4hr TTL), degrade gracefully on connectivity loss with staleness indicators and a non-blocking banner, and handle cold start and partial API failure without crashing or leaving the user with a blank screen.

**FRs covered:** FR30, FR31, FR32, FR33, FR34, FR35, FR38

---

### Story 6.1: Write-Through Cache & Session Boundary

As a user revisiting places I've already seen,
I want verdicts to load instantly from cache without re-fetching,
So that repeat views feel immediate and I don't burn unnecessary API quota.

**Acceptance Criteria:**

**Given** a place has been scored during the current session
**When** the same placeId is requested again
**Then** the cached `CachedVerdict` is returned immediately; no API call is made

**Given** a verdict is computed for a place
**When** the result is stored
**Then** it is written atomically to Zustand and AsyncStorage simultaneously (write-through); a partial write that updates one without the other is not permitted

**Given** the app is reopened within the cache TTL (≤4 hours since `computedAt`)
**When** a cached `CachedVerdict` is loaded from AsyncStorage
**Then** it is used as-is without re-scoring; derived signals only are stored — no raw API responses

**Given** the app is reopened and a cached entry has `computedAt` older than 4 hours
**When** the entry is evaluated on load
**Then** it is treated as stale; the place shows UNKNOWN until re-scored in the new session

**Given** a session ends (explicit termination or >4hr inactivity)
**When** the next session initializes
**Then** the in-memory Zustand cache is reset; AsyncStorage entries within TTL are rehydrated; expired entries are pruned on load

**Technical Notes:**
- `CachedVerdict` shape (locked): `{ placeId, score, verdict, reasons, distanceMeters, computedAt, confidence? }`
- Atomic write helper: `writeCachedVerdict(verdict)` in `src/services/cache.ts` — writes Zustand + AsyncStorage in one call
- TTL constant in `src/constants/scoring.ts`; no TTL variation between platforms or builds
- Session boundary definition: >4hr inactivity = session end (per FR33)
- FR30, FR31, NFR13, NFR14

---

### Story 6.2: Staleness Indicator & Degraded Banner

As a user viewing cached verdicts,
I want to see when a verdict is from a previous session and when I'm fully offline,
So that I know how much to trust what I'm seeing.

**Acceptance Criteria:**

**Given** a verdict was loaded from the persistent cache (previous session)
**When** the Place Card or map pin renders
**Then** a staleness indicator is shown: "Scored Xh ago" (or equivalent), formatted using `computedAt` relative to now; it appears at secondary visual weight — never overrides the verdict badge

**Given** the staleness indicator is rendered
**When** the screen reader announces it
**Then** it reads: "Verdict scored [X hours] ago" after the verdict label

**Given** the app is operating entirely from cached data (no successful API call this session)
**When** any map or card view is visible
**Then** a `DegradedBanner` is shown at the top of the screen: "Showing cached results — some verdicts may be outdated"

**Given** the `DegradedBanner` is visible
**When** any touch interaction occurs on the map or cards below it
**Then** the banner does not intercept the touch — `pointerEvents="none"` on the banner

**Given** connectivity is restored mid-session
**When** the first successful API call completes
**Then** the `DegradedBanner` is dismissed; staleness indicators update on next card open; no explicit user action required

**Technical Notes:**
- Staleness indicator: relative time formatted by `formatRelativeTime(computedAt)` in `src/utils/time.ts`; uses `Date.now()` at render time — not a live timer
- `DegradedBanner` component: `pointerEvents="none"`; from UX spec (UX-DR-17); positioned above content via absolute positioning, not layout
- Network state tracked in `useNetworkStore`: `{ isOnline: boolean; lastSuccessfulCallAt: number | null }`
- Banner shown when `isOnline === false || lastSuccessfulCallAt === null`
- FR32, FR33, NFR9, UX-DR-17

---

### Story 6.3: Cold Start Without Internet

As a user opening the app with no internet connection,
I want to see a clear message immediately rather than a blank screen or hang,
So that I know what's happening and what I can do about it.

**Acceptance Criteria:**

**Given** the app is launched with no internet connection and no cached verdicts
**When** the app reaches first meaningful paint
**Then** an explicit informative message is shown within 2 seconds: e.g., "No connection. Connect to the internet to discover nearby places."; the map does not render pins; no crash, no blank screen, no spinner that never resolves

**Given** the app is launched with no internet connection but valid cached verdicts exist
**When** the app reaches first meaningful paint
**Then** cached verdicts are displayed on the map with staleness indicators; the `DegradedBanner` is shown; the cold-start no-internet message is not shown (cached data is available)

**Given** the cold-start no-internet screen is visible
**When** the user taps a Retry action
**Then** the app re-checks connectivity; if restored, normal startup proceeds; if still offline, the message remains (no crash, no infinite retry loop)

**Given** the app is in the cold-start no-internet state
**When** the screen reader traverses the screen
**Then** the message and Retry CTA are fully announced; the map area (if rendered empty) is not announced as interactive

**Technical Notes:**
- Network check on cold start: synchronous check via NetInfo before any API call attempt
- 2-second constraint (NFR10, NFR25): first meaningful paint must show message or cached verdicts within this window
- Retry: single manual trigger; no automatic polling; no exponential backoff in MVP
- No spinner that never resolves: if no cached data and no network, show message — not a loading state
- FR35, NFR10, NFR25

---

### Story 6.4: UNKNOWN Pins & Partial Failure

As a user on the map when some place data is unavailable,
I want failed or uncacheable places to show UNKNOWN grey pins rather than disappearing or crashing,
So that the map remains useful and I know which places couldn't be evaluated.

**Acceptance Criteria:**

**Given** a place is in the map viewport but its API call fails (timeout, network error, quota)
**When** the place renders on the map
**Then** it shows an UNKNOWN grey pin; no verdict, no reasons, no score are displayed; no crash

**Given** the user taps an UNKNOWN pin
**When** the Place Card opens
**Then** it shows: grey UNKNOWN badge, place name, distance, and a reason string: "Not enough signal to score this place"; no upgrade hint, no confidence indicator, no signal breakdown

**Given** an UNKNOWN Place Card is open
**When** the screen reader traverses it
**Then** it announces: "[Place name]. Unknown verdict. [Distance]. Not enough signal to score this place."

**Given** multiple places fail simultaneously (e.g., quota exhausted)
**When** the map renders
**Then** each failed place shows an UNKNOWN pin independently; the map, other valid pins, and user interactions are unaffected

**Given** the user is offline and a place has no cached verdict
**When** the map renders that place
**Then** it shows an UNKNOWN grey pin (same treatment as API failure — no distinction between network and quota failure in UI)

**Technical Notes:**
- UNKNOWN constraints enforced at data construction: `{ placeId, verdict: 'UNKNOWN', score: null, reasons: [], distanceMeters, computedAt, confidence: undefined }` — no other fields populated
- Partial failure must not block map rendering: each place scores independently; failure of one does not block others (NFR26)
- `Result<T>` pattern: `{ ok: false; error: 'timeout'|'network'|'quota'|'unknown' }` — all error variants produce UNKNOWN
- In-flight deduplication still applies: if a place is already being fetched, the second tap reuses the same promise
- FR34, NFR9, NFR26

---

## Epic 7: Accessible & Compliant

**Goal:** Ensure every verdict state, interactive element, and key message meets WCAG AA accessibility standards, passes App Store / Play Store compliance requirements, enforces privacy-first data handling, and communicates cache and offline state clearly in the UI.

**FRs covered:** FR36, FR37, FR38, FR39, FR40, FR41

---

### Story 7.1: Location Privacy & API Compliance

As a user of a privacy-first app,
I want my location to never be stored or logged, the API key to never be exposed, cache TTL to be enforced, and offline/cache-only mode to be clearly indicated,
So that I can trust the app with sensitive movement data and the app remains store-compliant.

**Acceptance Criteria:**

**Given** the app performs a nearby place search
**When** the Places API call is constructed
**Then** lat/lng coordinates may be included in the nearby search request only — they are never written to AsyncStorage, never included in any other outbound request, never logged to console or crash reporters

**Given** the app is built for any environment (dev, production)
**When** the Places API key is accessed
**Then** it is read from environment variables only (never hardcoded in source); it is not exposed in any network response, log output, or client-readable bundle field; API key restrictions (HTTP referrer / Android package + SHA-1 / iOS bundle ID) are enforced at the Google Cloud level and documented in the architecture

**Given** a cached verdict has `computedAt` older than 4 hours
**When** any component attempts to read it
**Then** the entry is treated as expired and not served; the cache layer enforces TTL before returning any entry — no component bypasses this check by reading AsyncStorage directly

**Given** the app is in degraded mode (no successful API call this session) or fully offline
**When** any map or card view is visible
**Then** the UI clearly indicates cache-only or offline state via the `DegradedBanner` and/or staleness indicators (per Story 6.2); no verdict is shown without its source being visually indicated (fresh vs. cached)

**Given** any verdict is displayed
**When** the copy is rendered
**Then** signal-based language is used throughout ("Signals suggest…", "Often crowded…"); no absolute claims appear anywhere in the UI

**Given** the app runs in any build
**When** it initializes
**Then** no analytics SDK, session tracker, or behavioral data collector is initialized; no `LatLng` is transmitted to any server other than the Places API nearby search endpoint

**Technical Notes:**
- Lat/lng usage: permitted only in `placesApiClient.searchNearby(lat, lng, radius)` — no other function receives or stores coordinates
- API key: loaded via `process.env.EXPO_PUBLIC_PLACES_API_KEY`; never referenced in component code directly
- Cache TTL enforcement: `getCachedVerdict(placeId)` in `src/services/cache.ts` checks `Date.now() - computedAt > TTL` before returning; returns `null` on expiry
- `DegradedBanner` and staleness indicators: already defined in Story 6.2; this story validates they are always present when serving non-fresh data
- FR38, NFR11, NFR12, NFR13, NFR15

---

### Story 7.2: Accessibility Completeness Pass

As a user relying on VoiceOver or TalkBack,
I want every verdict state, interactive element, and key message to be fully accessible — with correct focus management, standardized labels, cluster alternatives, and gesture alternatives,
So that I can use the app entirely without relying on color or sighted navigation.

**Acceptance Criteria:**

**Given** any verdict state is displayed (GO, MAYBE, AVOID, UNKNOWN)
**When** it renders on map or card
**Then** the verdict is communicated via label text AND color — color alone is never the sole signal; the verdict label is announced before any secondary information (distance, score, confidence)

**Given** a Place Card, UpgradeCard, or Trap Zone sheet opens
**When** the sheet finishes its opening transition
**Then** focus moves immediately to the sheet's heading element; the screen reader announces the heading before any other sheet content

**Given** the user dismisses a Place Card, UpgradeCard, or Trap Zone sheet
**When** the sheet closes
**Then** focus returns to the `MapPin` that triggered the sheet; if that pin is no longer in the viewport, focus moves to the map container

**Given** a `MapPin` renders on the map
**When** the screen reader focuses on it
**Then** its accessible label follows the standard format: "[Place name]. [Verdict] verdict. [Distance]." — e.g., "Trattoria Roma. Avoid verdict. 120m." — using `formatDistance` for the distance unit

**Given** a cluster pin renders on the map
**When** the screen reader focuses on it
**Then** its accessible label reads: "[N] places. Tap to zoom in." — e.g., "5 places. Tap to zoom in."; after zoom, focus moves to the first individual pin revealed

**Given** any interaction available as a gesture (swipe-to-dismiss card, back gesture on Trap Zone)
**When** the screen reader is active
**Then** an equivalent non-gesture alternative exists: a labelled dismiss button on every sheet, a labelled "Back" or "Close" CTA on the Trap Zone screen; no action is exclusively gesture-only

**Given** any interactive element (pin, CTA, badge, hint, dismiss)
**When** it receives focus
**Then** its tap target is ≥44×44pt; `MapPin` uses `hitSlop: { top: 4, bottom: 4, left: 4, right: 4 }` to extend 36pt visual to 44pt hit area

**Given** the user has Dynamic Type set to a large accessibility size
**When** verdict text renders
**Then** the verdict label (28pt minimum, locked) does not scale beyond the locked size; body text and reason strings scale with Dynamic Type

**Given** the user has enabled Reduce Motion
**When** any animation plays (pin transition, card open, Trap Zone transition, UpgradeCard expand)
**Then** duration is 0ms — instant swap with no animation; `isReduceMotionEnabled` is read from `useSystemStore`

**Given** any distance value is displayed
**When** the locale is detected
**Then** metric (m/km) is used for all non-US locales; imperial (ft/mi) is used for US locale; `formatDistance(meters, locale)` in `src/utils/distance.ts` handles all cases

**Given** the confidence indicator is displayed (optional secondary)
**When** the screen reader announces the Place Card
**Then** the verdict label is announced first, then reasons, then confidence as secondary — e.g., "Go verdict. [Reason 1]. [Reason 2]. Confidence: high. Secondary information."

**Technical Notes:**
- Focus management: use `AccessibilityInfo.setAccessibilityFocus(ref)` on sheet open and dismiss; refs stored in the component that manages the sheet lifecycle
- `MapPin` accessible label: composed in `MapPin.tsx` as `"${placeName}. ${VERDICT_CONFIG[verdict].label} verdict. ${formatDistance(distanceMeters, locale)}."` — `VERDICT_CONFIG` is the single source of truth for label strings
- Cluster label: composed in cluster component as `"${count} places. Tap to zoom in."`
- `VERDICT_CONFIG` in `VerdictBadge.tsx`: no other file defines verdict label strings; all components import from this single export
- `useSystemStore` initialized on app launch: reads `isReduceMotionEnabled()` and `Localization.locale`; components read from store only
- Contrast: GO `#22C55E`, MAYBE `#EAB308` (dark text `#111827`), AVOID `#EF4444`, UNKNOWN `#6B7280` — all verified WCAG AA at 28pt minimum
- FR36, FR37, FR39, FR40, FR41, NFR16, NFR17, NFR18, NFR19
