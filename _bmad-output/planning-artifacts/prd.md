---
stepsCompleted: ['step-01-init', 'step-02-discovery', 'step-02b-vision', 'step-02c-executive-summary', 'step-03-success', 'step-04-journeys', 'step-05-domain', 'step-06-innovation', 'step-07-project-type', 'step-08-scoping', 'step-09-functional', 'step-10-nonfunctional', 'step-11-polish', 'step-12-complete']
inputDocuments: ['_bmad-output/brainstorming/brainstorming-session-2026-03-25-0001.md']
workflowType: 'prd'
briefCount: 0
researchCount: 0
brainstormingCount: 1
projectDocsCount: 0
classification:
  projectType: 'Mobile App (React Native, cross-platform iOS/Android)'
  domain: 'Decision Intelligence / Real-Time Consumer Tool (map-layer, not discovery)'
  complexity: 'Medium-High'
  projectContext: 'greenfield'
  coreNature: 'Real-time decision support system — answers: Should I go here right now?'
  nonNegotiables:
    - 'Sub-1.5s decision latency'
    - 'Explainable verdicts (reasons required)'
    - 'Deterministic scoring'
---

# Product Requirements Document - touristTrap

**Author:** Sahil1.salgotra
**Date:** 2026-03-25

## Executive Summary

Anti-Tourist Guide is a real-time decision engine that tells you where not to go — and where to go instead — so you don't waste time, money, or a meal on a bad choice.

It answers a single question: **"Should I go here right now, in this context?"** It does this by compressing multiple on-device signals — review sentiment, pricing, crowd data, time-of-day patterns, and regret language in reviews — into a single explainable verdict: 🟢 GO / 🟡 MAYBE / 🔴 AVOID. Every verdict includes at least two human-readable reasons derived from real signals (e.g., "Overpriced in 12 reviews", "Peak crowd time"). Every AVOID includes a better alternative nearby when one exists.

The core problem is not a lack of information — it's a lack of clear, context-aware decisions. Existing products surface options and delegate the decision. Anti-Tourist Guide makes the decision — and stands behind it with reasons.

A core product rule: A negative verdict must resolve into a better alternative when one exists.

Trust is built through transparency, not accuracy claims — every decision is backed by visible signals, not hidden algorithms.

**Guiding Principle:** Don't help users discover more. Help them choose better.

**Non-Negotiable Constraints:**
- Every verdict must be explainable (minimum two human-readable signal reasons)
- Every AVOID should resolve into a better nearby option when possible
- Decisions must be context-aware: time of day, crowd conditions, expectation gap
- Decision latency must be sub-1.5 seconds (on-device computation, no round-trip dependency)
- Scoring must be deterministic (same inputs always produce same verdict)

### What Makes This Special

Anti-Tourist Guide does not compete with discovery apps. It operates at a different layer — a decision intelligence layer on top of maps — and solves a problem discovery apps explicitly avoid: telling users what *not* to choose.

The core differentiator is the **Verdict Engine**: a weighted, deterministic scoring algorithm that runs entirely on-device, combining NLP-extracted regret signals from review text, price-to-quality ratio, review volume (tourist magnet proxy), photo count (marketing inflation proxy), and time-based crowd patterns. This produces a Tourist Trap Score (0–10) that maps to a three-state verdict.

The second differentiator is **honest fallback UX**: Trap Zone Mode is a deliberate UX state that acknowledges when no good options exist nearby, reinforcing trust through honesty rather than forced recommendations. This honesty is both a trust mechanism and a viral moment.

No other consumer maps product tells users where *not* to go, explains why, and immediately offers a smarter choice. That negative-space framing is the moat.

**Positioning:** Don't go here. Go here instead.

## Project Classification

- **Project Type:** Mobile App — React Native, cross-platform iOS/Android
- **Domain:** Decision Intelligence / Real-Time Consumer Tool (map-layer, not discovery)
- **Complexity:** Medium-High — on-device NLP, multi-signal weighted scoring, time-based dynamic verdicts, real-time UX, Places API orchestration
- **Project Context:** Greenfield
- **MVP Architecture:** Client-side only — no backend dependency for core verdict delivery

## Success Criteria

### User Success

Success is defined as **reducing decision anxiety and regret** — not simply finding good places. A user who avoids a bad choice without overthinking it is a successful outcome, even if they never find a "gem."

**What success feels like:**
- Primary: "I avoided a bad decision without thinking too much."
- Secondary: "I ended up somewhere better than what I initially considered."
- Long-term: "I don't second-guess choices anymore when I use this."

**Key behavioral signals:**
- User taps a place → sees verdict → navigates to destination or opens upgrade card (low bounce after verdict)
- Upgrade card is accepted — user follows the recommendation rather than returning to search
- Repeat usage across multiple decision contexts (different areas, trips, outings) — not just one session

**Retention model:**
Context-driven, not daily habit. Success is measured by **multi-context return usage**: a user who opens the app in three distinct decision moments (different location, different outing) has validated the core loop. Early retention target: users returning in 2+ separate decision sessions within 30 days.

### Business Success

MVP goal is **validation, not monetization**. The product succeeds at this stage if it proves users trust and act on its verdicts.

**Validation targets (MVP):**
- 500–1,000 active users making real decisions (verdict interaction, not passive browsing)
- 30–40% of sessions include a verdict interaction (tap/expand) or upgrade usage
- Organic sharing signals: screenshots, verbal recommendations ("this told me not to go there")

**Monetization path (post-MVP, non-blocking):**
- Premium tier: advanced signal breakdown, time-based forecasts, saved preferences
- Affiliate / booking integration (guarded — must not compromise verdict trust)
- Long-term: decision intelligence API (B2B licensing)

**Governing principle:** Trust > revenue at every early-stage decision point. No monetization feature that undermines verdict neutrality ships before trust is established.

### Technical Success

**Latency:**
- Initial verdict load: <1.5 seconds (from tap to verdict display)
- Interaction updates (expand reasons, load upgrade): <300ms

**Stability:**
- Crash-free rate: >99%
- Map rendering: smooth interactions, no jank on pin load or card transitions

**Determinism:**
- Same input signals must always produce the same Tourist Trap Score and verdict — no randomness, no A/B variance in core scoring
- Score thresholds are fixed and non-negotiable:
  - 0–3 → 🟢 GO
  - 4–6 → 🟡 MAYBE
  - 7–10 → 🔴 AVOID
- Score is required for transparency and power users, but must not dominate UX — the verdict is always the primary decision surface

**Explainability:**
- Every verdict must surface ≥2 human-readable signal reasons (e.g., "Overpriced in 12 reviews", "Peak crowd time")

**Cost control:**
- Places API detail calls triggered only on tap (not on map load)
- Results cached locally to avoid redundant API calls within a session

**Scoring accuracy (MVP standard):**
- Not "ground truth" accuracy — MVP accuracy is defined as consistency and face validity:
  - Obvious tourist traps (high volume, regret language, inflated pricing) should consistently score 7–10
  - Clear local favorites (repeat reviewers, low regret language, fair pricing) should consistently score 0–3

### Measurable Outcomes

| Metric | MVP Target | Signal Type |
|---|---|---|
| Active decision-making users | 500–1,000 | Business validation |
| Sessions with verdict interaction | ≥30–40% | Engagement |
| Sessions resulting in upgrade usage | Tracked (no target) | Core loop |
| Multi-context return usage (2+ sessions / 30 days) | Tracked (no target) | Retention |
| % of users who expand score / details | Tracked (no target) | Power user interest |
| Initial verdict load time | <1.5s | Technical |
| Interaction update time | <300ms | Technical |
| Crash-free rate | >99% | Technical |
| Verdicts with ≥2 reasons | 100% | Explainability |
| Organic sharing events | Tracked (no target) | Growth signal |

## Product Scope

### MVP — Minimum Viable Product

Core decision loop — everything required for the product to be useful:

1. **Trap Score Algorithm** — weighted on-device scoring using review metadata, price-to-quality ratio, regret keyword NLP, photo count, and one-time reviewer percentage. Thresholds: 0–3 → GO, 4–6 → MAYBE, 7–10 → AVOID.
2. **Map View** — color-coded pins (🟢/🟡/🔴) as the primary decision surface (list view deferred to Phase 2)
3. **Place Card with Verdict** — GO / MAYBE / AVOID badge as primary decision surface; ≥2 signal reasons; Tourist Trap Score (0–10) displayed as a secondary signal (visually subtle — smaller text, muted color). The score supports the verdict, not replaces it. Users should never need to interpret the score to make a decision.
   - Example display: `🔴 AVOID (Right now)` / `Trap Score: 8.2 / 10`
4. **Automatic Upgrade** — "Better option nearby" CTA on every AVOID card; shows delta ("68% less touristy · 6 min walk")
5. **Trap Zone Mode** — honest fallback UX when no GO-level alternative exists; 2 states in MVP (Best Available, Trap Zone with escape route); Deep Trap Zone deferred to Phase 2
6. **Basic Busy Signal** — lightweight "busy now" indicator using popular_times data; full time-grid heatmap deferred to v2

### Growth Features (Post-MVP)

Features that make the product competitive once the core loop is validated:

- Dynamic Verdict Clock — full weekly heatmap (best/worst times per place)
- Save / bookmark places
- Shareable verdict cards (deep links)
- "Locals say" signal — cross-venue reviewer history weighting
- Community flags and corrections
- Enhanced NLP (transformer-based regret detection)
- Personalization (user preference calibration)

### Vision (Future)

Category-defining features that require data, backend, and traction:

- Reviewer profiling — locals vs tourists scoring (ML-based)
- Behavioral data layer — "users who avoided X went to Y"
- City-level Trap Reports — viral content generated from aggregate data
- Anti-Trap Certification for venues (B2B revenue)
- Decision intelligence API licensing to travel products

**Explicitly out of MVP:** Advanced NLP, reviewer profiling, personalization, social features, backend infrastructure.

## User Journeys

**Core Persona: User in an Uncertain Decision Context**

A person standing at a choice point — about to enter a restaurant, scanning a street, or reconsidering a plan — who wants a fast, trustworthy answer to "should I actually go here?" The difference between a traveler and a local is confidence level, not behavior. Both need the same thing: a clear verdict, fast, with a reason.

**Design constraints applied to all journeys:**
- No onboarding tutorial — the product explains itself through its first interaction
- The map is the primary decision surface — pins communicate verdict before any tap
- Tap reveals explanation, not the decision
- Tourist Trap Score is always secondary; users should never need it to decide
- Every journey ends in a decision: go, avoid, or upgrade
- Primary CTA after GO verdict or accepted Upgrade: **Navigate** (deep link to Maps)

**Pin states:**
- 🟢 Bright green — GO (score 0–3)
- 🟡 Amber — MAYBE (score 4–6; evaluated but inconclusive)
- 🔴 Faded red — AVOID (score 7–10)
- ⚪ Grey — No data available (uncached, no API response)

**Pin rendering:** Approximate verdicts render immediately on map load and refine within ~300–500ms as full scoring completes. Users see a result instantly; precision follows.

**Cache policy:** Session cache (current session) + short-term persistent cache (2–4 hours max). Cached results include verdict, reasons, score, and timestamp. Stale cache is shown with age indicator; expired cache falls back to grey pin.

**Upgrade radius:** Default 500–800m. Trap Zone fallback: up to 1.5km.

---

### Journey 1 — First-Time User (Activation)

**Goal:** Reach the "aha moment" within 5 seconds of first meaningful interaction.

**Opening scene:** Maya is visiting a city for a weekend. She opens the app for the first time, standing outside a crowded restaurant that looks popular but something feels off.

**Rising action:**
- App opens → requests location permission (single prompt, no tutorial screen)
- Map loads with approximate color-coded pins immediately; scores refine within ~300–500ms
- She sees the restaurant she's standing outside: a 🔴 pin. The map has already answered her instinct before she taps anything.
- She taps the pin → Place Card confirms: **🔴 AVOID (Right now)** / Distance: 20m / Reasons: "Overpriced in 14 reviews" · "Peak tourist hour" / Trap Score: 8.1 / 10 (displayed small, muted)

**Climax:** Below the reasons: *"Better option nearby →"* — one tap shows a 🟢 place 4 minutes away (350m): "71% less touristy · 350m." Primary CTA: **Navigate**.

**Resolution:** She navigates to the upgrade. The interaction took under 10 seconds. She understood the product without reading a single instruction — the map told her where not to go before she even asked.

**Requirements revealed:** Location permission flow, immediate approximate pin render + ~300–500ms refinement, Place Card with distance, verdict + reasons + secondary score, Automatic Upgrade CTA on AVOID with distance, Navigate deep link.

---

### Journey 2 — Returning User (Decision Loop)

**Goal:** Zero-friction re-entry into the verdict loop, including scan-only decision path.

**Opening scene:** Marcus used the app last month. He's in a different city at lunch, walking past a cafe he's considering.

**Rising action:**
- Opens app → map loads with current location → approximate pins render immediately, refine within ~300–500ms
- He scans the map without tapping — the cafe he's considering is a 🟡 pin; two streets over there's a 🟢 pin
- He makes his decision from the map alone: skip the cafe, head to the 🟢 place
- He taps the 🟢 pin to confirm: **🟢 GO** / Distance: 180m / "Consistent local reviews" · "Fair price for category" / Primary CTA: **Navigate**

**Resolution:** He opened the app, scanned, made a decision, and closed it in under 20 seconds. The map scan was the entire decision loop. The tap was confirmation, not discovery.

**Requirements revealed:** Map as standalone decision surface (scan-only path is complete), GO verdict with distance and Navigate CTA, pin visual design must communicate verdict clearly at map zoom level.

---

### Journey 3 — Search-Driven User

**Goal:** User arrives with intent and gets a verdict without navigating the map.

**Opening scene:** Priya has been recommended a specific restaurant by a colleague. She opens the app and searches for it by name.

**Rising action:**
- Taps search → types restaurant name → Place Card appears directly
- **🟡 MAYBE (Right now)** / Distance: 1.2km / Reasons: "High photo volume" · "Mixed reviews on value" / Trap Score: 5.4 / 10 (secondary, muted)
- A subtle upgrade hint appears below: *"A better option exists nearby"* (soft CTA — MAYBE does not force an upgrade)
- She taps "See why" → signal breakdown shows 3 reasons, including one positive: "Strong repeat reviewer base"

**Climax:** She's not fully convinced but not blocked. She decides to go, with calibrated expectations. The MAYBE did its job — it didn't stop her, it informed her.

**Resolution:** The subtle upgrade hint was available but not pushy. She chose the MAYBE knowingly. That's an honest outcome.

**Requirements revealed:** Search by name/category, Place Card with distance outside map context, MAYBE verdict with expandable signal breakdown, subtle/optional upgrade hint on MAYBE (not forced).

---

### Journey 4 — Double-Check User

**Goal:** User already intending to visit uses the app to validate before committing.

**Opening scene:** James is about to book a table at a highly-photographed rooftop bar he found on Instagram. He checks it in the app first.

**Rising action:**
- Searches the bar → Place Card: **🔴 AVOID (Tonight)** / Distance: 2.1km / Reasons: "Overpriced in 19 reviews" · "Friday peak — busiest night of week" / Trap Score: 7.8 / 10
- Prominent Upgrade CTA: *"Better option nearby →"*
- Upgrade card: a rooftop bar 700m away, **🟢 GO**, "62% less touristy · Good value reviews · Less crowded Fridays · 700m" / Primary CTA: **Navigate**

**Climax:** He switches his plan. The upgrade was surfaced as a direct consequence of the AVOID — he didn't browse for alternatives, the app resolved the negative verdict immediately.

**Resolution:** He goes to the alternative. The app earns repeat usage by being right when it mattered.

**Requirements revealed:** AVOID → mandatory prominent Upgrade CTA, distance on both original and upgrade card, time-context in verdict label ("Tonight"), Navigate deep link on upgrade.

---

### Journey 5 — Trap Zone User (Edge Case)

**Goal:** User receives an honest, non-judgmental answer when no good option exists nearby.

**Opening scene:** Sofia is in a tourist-heavy part of the city. She opens the app hoping for an escape route.

**Rising action:**
- Map loads → every pin within 500–800m is 🔴 or 🟡, no 🟢 visible
- She taps the least-bad option → **🟡 MAYBE** / Distance: 120m / Trap Score: 5.9 / 10
- App quietly expands search radius to 1.5km → still no 🟢
- **Trap Zone Mode activates:**
  - State 1 (Best Available): *"This area is tourist-heavy right now. Here's the best available option nearby."* / Least-bad option with distance
  - State 2 (Trap Zone): *"Most places here are overcrowded or overpriced right now."* / Least-bad option + Escape Route: 🟢 place 1.2km away / CTA: **Navigate**
  - State 3 (Deep Trap Zone): *"You're in one of the most tourist-heavy areas nearby."* / Survival Pick + distance + "I'll survive" dismiss *(State 3 is deferred from MVP — included here for complete journey context)*

**Climax:** Sofia is offered two choices in MVP: take the best available, or navigate to the escape route. The app doesn't manufacture a good option — it describes current conditions in neutral language and hands her control.

**Resolution:** She navigates to the escape and screenshots the Trap Zone screen to share. The copy never judges the area — it describes what's happening right now.

**Copy principles:** Situational and non-judgmental — "tourist-heavy," "overcrowded right now," "most visited area nearby." Never permanent, never judgmental, never falsely optimistic. Tone: dry and honest, not apologetic.

**Requirements revealed:** Trap Zone Mode (2 states in MVP), 1.5km fallback radius, escape route with distance, Navigate CTA, honest non-judgmental situational copy, "I'll survive" dismiss option.

---

### Journey 6 — Degraded Mode (Failure Path)

**Goal:** Product remains useful and honest when the Places API is slow or unavailable.

**Opening scene:** Liam opens the app in an area with poor connectivity. The Places API call times out.

**Rising action:**
- Map loads → pins don't populate → brief loading indicator
- After timeout: **Degraded Mode banner** — *"Using cached results. Some verdicts may be outdated."*
- Cached places (within 2–4 hour cache window) display with their last-known verdict, ≥2 cached reasons, Trap Score, distance, and timestamp ("Scored 2 hours ago")
- Uncached places show ⚪ grey pin — tapping shows: *"No verdict available. Check your connection."*

**Resolution:** Liam sees cached verdicts with reasons — enough to make a decision. He knows the data's age. He doesn't get a false verdict or a blank screen. The explainability contract holds even in degraded mode: cached results always include reasons, not just a verdict label.

**Requirements revealed:** Session + persistent cache (2–4 hour max) storing verdict, ≥2 reasons, score, distance, timestamp; degraded mode banner; grey pin for uncached places; timeout handling without crash; staleness transparency.

---

### Journey Requirements Summary

| Capability | Revealed By |
|---|---|
| Location permission flow (single prompt) | Journey 1 |
| Approximate pin render + ~300–500ms refinement | All journeys |
| Map as primary decision surface (scan-only path) | Journeys 1, 2 |
| Pin states: 🟢 GO / 🟡 MAYBE / 🔴 AVOID / ⚪ No data | All journeys |
| Place Card: verdict + distance + ≥2 reasons + secondary score | All journeys |
| Navigate deep link (primary CTA on GO and upgrade) | Journeys 1, 2, 4, 5 |
| Automatic Upgrade CTA — AVOID (prominent, mandatory) | Journeys 1, 4 |
| Upgrade card with distance and delta signal | Journeys 1, 4 |
| Subtle upgrade hint — MAYBE (optional, non-forced) | Journey 3 |
| Search by name / category | Journeys 3, 4 |
| Expandable signal breakdown | Journey 3 |
| Time-context in verdict label ("Right now", "Tonight") | Journeys 1, 4 |
| Default upgrade radius: 500–800m | Journeys 1, 2, 4 |
| Trap Zone Mode (2 states in MVP + escape route; State 3 deferred) | Journey 5 |
| Trap Zone fallback radius: up to 1.5km | Journey 5 |
| Non-judgmental situational copy | Journey 5 |
| Session + persistent cache (2–4hr) with reasons + timestamp | Journey 6 |
| Degraded mode banner | Journey 6 |
| Grey pin (no data state) | Journey 6 |
| Sub-1.5s verdict from tap | All journeys |

## Domain-Specific Requirements

These are non-optional constraints that govern architecture, copy, legal posture, and UX. They apply across all features and must not be treated as guidelines.

### Privacy Architecture

**Constraint:** The app operates with a privacy-first architecture — user location is processed transiently on-device and is never stored or transmitted in MVP.

- All scoring, filtering, and decision logic runs on-device
- No location data leaves the device at any point in MVP
- No analytics pipeline, no server logging, no location storage
- Location permission is used solely for nearby place lookup and real-time recommendations — this must be stated explicitly in the permission rationale presented to users

**Future-state rule (non-MVP):** If analytics or behavioral data are introduced in a later version, location data must be:
- Anonymized before transmission
- Coarse-grained (not precise GPS coordinates)
- Strictly opt-in — no silent enrollment

### Data Handling and API ToS Compliance

**Constraint:** All Google Places API data must be treated as ephemeral and ToS-compliant. No long-term storage or redistribution of raw Places data is permitted.

- **Session cache (in-memory):** Permitted — holds results for the current app session
- **Short-term persistent cache (UX optimization only):** Permitted for user experience continuity; must not persist beyond what is necessary for that purpose
- **Raw Places API responses:** Must not be stored long-term or redistributed in any form
- **Preferred caching approach:** Store derived signals (Trap Score, verdict, reasons, flags) rather than full raw API responses — reduces storage footprint and ToS exposure

### Trust and Liability Framing

**Constraint:** Verdicts must be framed as signal-based, context-dependent, and non-absolute at all times. The app provides decision guidance based on observable signals, not authoritative judgments.

**Required copy tone:**
- "Signals suggest this place may be overpriced right now"
- "Often crowded during this time"
- "Based on recent reviews and patterns"

**Prohibited copy patterns:**
- "This place is bad" — absolute quality claim
- "Do not go here" — absolute directive
- Any language implying permanent or universal truth about a place

**Governing principle:** Every verdict is a recommendation derived from signals, not a fact. This framing must be consistent across all verdict copy, tooltip text, Trap Zone messaging, and any future marketing or sharing surfaces.

### Copy Voice & Tone

**Voice:** Dry, honest, slightly wry. The app has a point of view and doesn't apologize for it.

**Tone rules:**
- Never apologetic or overly polite — the app is confident in its signals
- Never emotional or alarmist — describe conditions, don't dramatize them
- Never exaggerated — "tourist-heavy right now" not "absolutely packed with tourists"
- Direct over diplomatic — "You'll survive" not "We recommend proceeding with caution"

**Tone by verdict:**
- GO: matter-of-fact confidence ("Consistent local reviews · Fair price")
- MAYBE: calibrated honesty ("Mixed signals — your call")
- AVOID: dry, not alarming ("Overpriced in 19 reviews · Peak crowd time")
- Trap Zone: wry acknowledgment ("You're in a trap zone. Here's the truth.")

**Why this matters:** The voice is part of the trust model. An app that hedges its copy undermines the verdict. Confidence in tone reinforces confidence in the decision.

### Trap Zone Shareability

**Design intent:** Trap Zone Mode is the highest-probability viral moment in the product. The screen a user sees when in a Trap Zone should be designed as a shareable artefact — not just a functional UI state.

**Requirements:**
- Copy and layout must be legible and self-contained in a screenshot (verdict, area description, escape route visible without scrolling)
- The wry, honest tone of Trap Zone copy is intentional — it's the brand expressed at its most distinctive, and the reason users screenshot and share it
- No design decision in Trap Zone should prioritize reducing user concern over producing an honest, memorable moment

### App Store Compliance

- Location permission rationale must be explicit and accurate: *"Used to show nearby places and provide real-time decision guidance"*
- No hidden tracking or background location access
- No misleading claims in app store listing about verdict accuracy or data sourcing
- Permission requests must occur contextually (at first meaningful use), not on cold launch

### Accessibility (MVP Baseline)

- Color must not be the only signal — verdict state (GO / MAYBE / AVOID) must also be communicated via label text, iconography, or pattern, not color alone
- Minimum contrast ratios for pins and Place Card elements (WCAG AA as baseline)
- Screen reader support for: verdict badge, reason text, Trap Score label, Upgrade CTA, Trap Zone messaging
- Tap targets sized for accessibility (minimum 44×44pt)

### Third-Party API Dependency Risk

Google Places API is the sole external data dependency for all core verdicts. This creates a single point of failure that must be explicitly mitigated:

- **API failure:** Trigger degraded mode (defined in Journey 6) — cached results with staleness indicator, grey pins for uncached places
- **Quota limits:** Reduce detail-level API calls; fetch full place details only on tap, not on map load; implement call budgeting per session
- **Data unavailability for specific place:** Surface grey pin + "No verdict available" message — never fabricate a verdict from incomplete data

### Explainability as Trust Contract

**Constraint:** Every verdict must map to at least two visible, human-readable signals. No black-box outputs.

- Verdicts without reasons are invalid outputs — the scoring algorithm must always produce reason strings alongside the score
- If signal data is insufficient to generate ≥2 reasons, the verdict must be withheld (grey pin / no verdict) rather than shown without explanation
- Reason text must reference real data sources (review count, pricing tier, time patterns) — no generic fallbacks like "based on our analysis"

## Innovation & Novel Patterns

### Detected Innovation Areas

Anti-Tourist Guide is a **category inversion** — not an improvement on existing place discovery apps, but a redefinition of what a maps-layer product is for.

**The category shift:** From *information retrieval* → *decision delegation*

Every major competitor (Google Maps, TripAdvisor, Yelp, hidden gem apps) operates on the same model: surface options, provide signals, let the user decide. Anti-Tourist Guide breaks this model by making the decision — and taking responsibility for it with an explanation. This is a fundamentally different contract with the user.

**Five genuine innovations in combination:**

1. **Negative-space navigation** — The map guides users *away* from places as its primary function. Pins are pre-scored and visible before any tap; AVOID pins are visually recessive, GO pins are prominent. No consumer maps product uses negative framing as the core map interaction model. The map literally shows where not to walk.

2. **Verdict-first UX** — The decision is surfaced before the user asks for it. The tap reveals explanation, not decision — the inverse of every review app's interaction model (browse → read → evaluate → decide). Here: scan → decide → optionally understand.

3. **Honest fallback as product feature** — Trap Zone Mode deliberately tells users "there's nothing good here." This is a designed product state, not an error. No competing product takes this position — all others surface a recommendation regardless of its quality. Honesty-as-UX is a genuine novelty in the consumer space, and the most likely viral moment in the product.

4. **On-device decision intelligence at map scale** — Multi-signal scoring (NLP regret detection + pricing + crowd + time-of-day patterns) computed entirely on-device, with no backend dependency, at sub-1.5s latency. Historically, this kind of real-time contextual scoring required server-side infrastructure. Advances in device processing power and the Places API's data richness make on-device execution viable at MVP quality for the first time.

5. **Regret-based scoring over satisfaction ratings** — The Tourist Trap Score is built on regret language detection, not aggregate satisfaction. A 4.2★ place full of "not worth it," "overpriced," and "disappointed" reviews scores differently than a 4.2★ place with "great value" and "hidden gem" language. This measures a different signal than any competitor metric — closer to *post-decision regret* than *in-moment satisfaction*.

### Market Context & Competitive Landscape

**Why no competitor has done this:**

- **Product risk:** Saying "avoid" is a confrontational stance that requires high confidence and explainability. Competitors hedge — they show ratings and let users draw conclusions. Taking an explicit negative position creates accountability that most products avoid.
- **Trust requirement:** A verdict-first product must justify every decision. That's a harder UX problem than showing a star average, and it requires a data model (regret signals, signal breakdown) that competitors haven't built.
- **UX orthodoxy:** The browse → compare → decide mental model is deeply established. Inverting it to decide → optionally understand requires users to trust the product before they've validated it — a high bar that demands a strong first-impression experience.
- **Historical technical constraint:** Real-time scoring with context awareness (time-of-day, crowd, NLP on review text) previously required backend infrastructure and introduced latency incompatible with map-layer UX. On-device feasibility is recent.

**Closest approximations and why they fall short:**

| Competitor | What they do | What they don't do |
|---|---|---|
| Google Maps / TripAdvisor | Ratings, popularity signals | Never say "avoid"; no decision layer; reinforce tourist-heavy places |
| Hidden gem / local apps | Discovery of "better places" | Still require user evaluation; no negative-space guidance |
| AI assistants | Natural language recommendations | Not map-integrated; not real-time; not pre-computed on-device; no persistent decision layer |

**Conclusion:** No meaningful direct precedent exists for the specific combination of verdict-first UX, negative-space navigation, on-device intelligence, and regret-based scoring in a consumer mobile product. This is additive innovation, not iteration.

### Validation Approach

The Regret Score is validated behaviorally, not academically. The goal is not to prove NLP accuracy — it is to prove that regret-based scoring produces better decisions than star ratings.

**Layer A — Face validity (pre-launch):**
- Apply scoring to a known set of tourist traps (high rating, high review volume, tourist-heavy areas) — verify regret keywords are present and scores trend toward AVOID (7–10)
- Apply scoring to known local favorites (repeat reviewers, fair pricing, low regret language) — verify scores trend toward GO (0–3)
- Goal: Ensure obviously correct cases behave correctly before any user sees the product

**Layer B — Divergence testing (pre-launch):**
- For a sample of places, compare star rating vs. Trap Score
- Identify divergence cases: high rating (4.0+) + high Trap Score (7+) — these are the "overhyped" places the product is designed to catch
- Verify that divergence cases show clear regret signal presence (not false positives from noise)
- Goal: Validate the system catches the cases competitors miss

**Layer C — User behavior signal (primary post-launch validation):**
- Track: when users see 🔴 AVOID, do they accept the upgrade?
- Track: when users see 🟡 MAYBE, do they proceed or search further?
- Key metric: **upgrade acceptance rate after AVOID verdict**
- If users consistently trust AVOID and act on the upgrade → Regret Score is producing useful signal, regardless of algorithm purity
- Goal: Behavioral trust is the real test

**Layer D — Qualitative validation (early users):**
- "Did this help you avoid a bad place?"
- "Was the reasoning believable?"
- "Did it feel more useful than looking at star ratings?"
- Goal: Validate perceived decision quality, not algorithm correctness

**Guardrail:** If NLP keyword matching produces edge-case failures, the verdict is still supported by non-NLP signals: price-vs-rating mismatch, review volume (crowd proxy), photo count (marketing inflation). Regret score is a strong signal, not the only signal. The algorithm degrades gracefully.

### Risk Mitigation

| Innovation Risk | Mitigation |
|---|---|
| Verdict-first UX breaks established mental model | Map pins communicate verdict immediately — no tutorial needed; product explains itself in first 5 seconds |
| "Avoid" framing loses user trust on edge-case errors | Signal-based copy ("signals suggest...") + explainability contract prevents absolute claim liability |
| Regret NLP produces false positives (mislabeling good places) | Weighted multi-signal scoring — NLP is 35% of score; price, volume, crowd prevent single-signal misfires |
| On-device scoring performance degrades on older devices | Score computation is arithmetic + keyword matching — no ML inference; runs on any device supporting React Native |
| Trap Zone Mode perceived as app failure rather than honest UX | Deliberate copy and visual design frames it as a feature; "I'll survive" dismiss signals intentionality |
| No alternative available after AVOID (upgrade failure) | Trap Zone Mode handles gracefully; system never leaves user without a path forward |

## Mobile App Specific Requirements

### Project-Type Overview

touristTrap is a cross-platform mobile app built with **React Native / Expo (managed workflow by default; eject to bare only if required by a specific native dependency)**. It targets iOS 14+ and Android API 26+. The app operates online-first as a real-time decision tool with graceful degradation when connectivity is unavailable. The architecture is client-side only — no backend dependency for core verdict delivery in MVP.

### Technical Architecture Considerations

- **Framework:** React Native with Expo managed workflow; bare workflow only if Maps SDK or other native APIs require it
- **Target platforms:** iOS 14+ / Android API 26+
- **Rendering model:** Native components — map rendering, pin overlays, place cards require smooth 60fps interactions; no WebView-based fallback
- **Decision engine:** Fully on-device — all scoring, NLP keyword matching, and signal weighting run locally with no round-trip dependency

### Platform Requirements

| Requirement | iOS | Android |
|---|---|---|
| Minimum OS | iOS 14+ | API 26+ (Android 8.0) |
| Distribution | App Store | Google Play |
| Location API | Core Location / CLLocationManager | FusedLocationProviderClient |
| Maps | React Native Maps / Google Maps SDK | Google Maps SDK |
| Deep link (Navigate) | Apple Maps / Google Maps URI | Google Maps URI / geo: intent |

### Pin States

Four explicit pin states must be supported at all map zoom levels:

| State | Color | Verdict | Score Range | Condition |
|---|---|---|---|---|
| GO | 🟢 Bright green | GO | 0–3 | Sufficient data, low trap score |
| MAYBE | 🟡 Amber/yellow | MAYBE | 4–6 | Sufficient data, inconclusive score |
| AVOID | 🔴 Red | AVOID | 7–10 | Sufficient data, high trap score |
| UNKNOWN | ⚪ Grey | No verdict | — | No data, API unavailable, or insufficient signals for ≥2 reasons |

**Pin rendering strategy:** Approximate verdicts render immediately on map load (using cached or partial data). Full scored verdicts refine within **~300–500ms** as complete signal data loads. Users see a result immediately; precision follows. Pins must never flash or flicker during refinement — use a smooth transition.

**Confidence signal (optional, MVP):** Where data strength permits, a subtle confidence indicator may accompany the verdict (e.g., "Based on 47 reviews" vs "Based on 6 reviews"). This is a secondary signal only — it never overrides the verdict. Implementation is optional for MVP but the data (review count) must be tracked in the scoring output to enable it.

### Device Permissions

| Permission | Requirement | Rationale (shown to user) |
|---|---|---|
| Location (Foreground) | **Required** | "Used to show nearby places and provide real-time decision guidance" |
| Haptics | Optional | Verdict confirmation feedback on card load |
| Camera | Not requested | Not in MVP |
| Background Location | Not requested | Not in MVP — no background tasks |
| Push Notifications | Not requested | Not in MVP |

**Permission request timing:** Location permission requested contextually at first meaningful use (map load), not on cold launch.

### Primary CTAs

Every verdict state has a defined primary CTA. These are non-negotiable — no verdict card may be left without a clear next action:

| Verdict / Context | Primary CTA | Behaviour |
|---|---|---|
| 🟢 GO | **Navigate** | Deep link to Maps app with place as destination |
| 🔴 AVOID | **View Upgrade** | Expands / navigates to the best nearby alternative |
| Upgrade card | **Navigate** | Deep link to Maps app with upgrade place as destination |
| 🟡 MAYBE | **Navigate** (soft) | Navigate CTA present but de-emphasised; subtle upgrade hint below |
| Trap Zone (escape route) | **Navigate** | Deep link to escape route destination |

**Distance requirement:** Distance from user's current location must be shown on every Place Card and every Upgrade Card. Distance is required — it is not optional display. Format: metres under 1km (e.g., "350m"), kilometres above (e.g., "1.2km").

### Offline Mode

**Strategy:** Online-first with graceful degradation — no full offline support in MVP.

| Cache Layer | Scope | TTL | Contents |
|---|---|---|---|
| Session cache (in-memory) | Current app session | Session lifetime | Verdict, ≥2 reasons, score, distance, timestamp |
| Short-term persistent cache | Cross-session | 2–4 hours max | Derived signals only (Trap Score, verdict, reasons, flags) — not raw Places API responses |

**Degraded mode behaviour:**
- Cached places: display last-known verdict with staleness indicator ("Scored 2 hours ago")
- Uncached places: grey (UNKNOWN) pin — "No verdict available. Check your connection."
- Degraded mode banner: "Using cached results. Some verdicts may be outdated."
- **Cold start without internet:** Show explicit message — no silent failure, no empty screen, no crash

**Cache compliance note:** Raw Google Places API responses must not be stored long-term. Only derived signals are persisted, reducing ToS exposure.

### Push Notification Strategy

**MVP:** Not implemented — no backend infrastructure in MVP.

**Future (post-MVP):** Context-aware alerts (e.g., "You're near a Trap Zone — check verdicts before committing"). Requires opt-in, backend support, and strict privacy review before implementation.

### Store Compliance

**App Store (Apple) and Google Play Store:**

- Location permission rationale must be explicit: *"Used to show nearby places and provide real-time decision guidance"*
- No hidden tracking, no background location access, no analytics pipeline in MVP
- No misleading accuracy claims in store listing
- Verdict copy must use signal-based language throughout:
  - ✅ "Signals suggest this place may be overpriced right now"
  - ✅ "Often crowded during this time"
  - ✅ "Based on recent reviews and patterns"
  - ❌ "This place is bad" — prohibited (absolute quality claim)
  - ❌ "Do not go here" — prohibited (absolute directive)
  - ❌ Any language implying permanent or universal truth about a place

### Implementation Considerations

- **Expo workflow:** Default to managed workflow. Eject to bare only if a specific native dependency (e.g., full Google Maps SDK, custom native module) cannot be satisfied by Expo's managed APIs. Document the trigger if ejection occurs.
- **Haptics:** Optional tactile feedback on verdict delivery (light impact on 🟢, warning pattern on 🔴); must be user-disableable; must never block or delay verdict display
- **Navigate deep link:** iOS → Apple Maps or Google Maps URI; Android → Google Maps URI or `geo:` intent; must be the **primary CTA** on GO verdicts and all upgrade cards
- **Map library:** Must support custom pin overlays with all four pin states (🟢/🟡/🔴/⚪) at varying zoom levels; pin tap must trigger Place Card without full map re-render; pin refinement transition must be smooth (no flicker)
- **Performance targets:** 60fps map interactions; sub-1.5s from tap to verdict display; <300ms for card expand / upgrade load; pin approximate render immediate, full refinement ≤500ms
- **Confidence signal:** Review count must be included in scoring output even if confidence indicator UI is deferred — enables post-MVP display without scoring changes

## Project Scoping & Phased Development

### MVP Strategy & Philosophy

**MVP Approach:** Validation MVP — prove two things and nothing else:
1. Users trust the verdicts
2. Users act on upgrades (AVOID → navigate to alternative)

Every scoping decision filters through this lens. A feature that does not directly serve these two proof points is deferred. Speed of shipping and reliability of the core loop take priority over feature completeness.

**Resource constraint:** Solo developer. Architecture and implementation decisions must optimise for shipping speed. Prefer simple, proven heuristics over complex models. Avoid abstractions that don't earn their cost.

**Governing rule:** Fast, reliable decision loop > feature completeness.

---

### MVP Feature Set (Phase 1)

**Core User Journeys Supported:**
- Journey 1 (First-Time Activation) — full loop: map → AVOID pin → Place Card → Upgrade → Navigate
- Journey 2 (Returning User / Scan-Only) — map scan as complete decision surface
- Journey 4 (Double-Check) — search → AVOID → Upgrade → Navigate
- Journey 5 (Trap Zone) — partial: 2-state Trap Zone (Best Available + Trap Zone); Deep Trap Zone deferred
- Journey 6 (Degraded Mode) — cache + grey pin + degraded banner

Journeys 3 (Search-driven MAYBE path) — supported but not the focus; MAYBE is a natural output of scoring.

**Must-Have Capabilities:**

| Capability | MVP Scope | Notes |
|---|---|---|
| Trap Score Algorithm | ✅ Basic version | Simple phrase matching for regret signals; weighted multi-signal scoring; deterministic; no over-tuned NLP |
| Map view with color-coded pins | ✅ Map-first | Primary decision surface; all 4 pin states; approximate render + ≤500ms refinement |
| Place Card | ✅ Full | Verdict + distance + ≥2 reasons + secondary score (small/muted) |
| Automatic Upgrade on AVOID | ✅ Critical | Prominent CTA; upgrade card with distance + delta signal; Navigate deep link |
| Trap Zone Mode | ✅ 2 states only | State 1 (Best Available) + State 2 (Trap Zone with escape route); Deep Trap Zone deferred |
| Busy Signal | ✅ Simplified | "Busy now" boolean flag from popular_times data; no time-grid heatmap |
| Degraded Mode | ✅ Full | Session + persistent cache (2–4hr); staleness indicator; grey pin for uncached; degraded banner |
| Search by name/category | ✅ | Required for Journey 3 and 4 |
| Navigate deep link | ✅ | Primary CTA on GO and all upgrade cards |
| Location permission flow | ✅ | Contextual, single prompt, explicit rationale |
| Haptics on verdict | ✅ Optional | Must not block verdict display |

**Explicitly deferred from MVP:**

| Deferred Feature | Reason |
|---|---|
| List view | Map-first is sufficient; list adds UI complexity for no validation gain |
| Trap Zone State 3 (Deep Trap Zone) | Edge case; 2-state coverage is sufficient for MVP |
| Full Dynamic Verdict Clock (weekly heatmap) | Busy now flag covers the signal; heatmap is a growth feature |
| Advanced NLP / transformer-based regret detection | Simple phrase matching is sufficient to validate the concept |
| Save / bookmark | No backend; not required for core validation loop |
| Shareable verdict cards | Growth / viral feature; not needed for validation |
| "Locals say" signal | Requires reviewer history cross-referencing; deferred |
| Community flags and corrections | Requires backend and moderation |
| Personalization | Requires data accumulation; post-MVP |
| UI polish beyond functional baseline | Solo dev constraint; ship fast, iterate |

---

### Post-MVP Features (Phase 2 — Growth)

Validated core loop is prerequisite for all Phase 2 work.

- List view as alternative to map (accessibility + low-data contexts)
- Dynamic Verdict Clock — full weekly best/worst time heatmap
- Trap Zone State 3 (Deep Trap Zone)
- Shareable verdict cards with deep links
- Save / bookmark places
- "Locals say" signal — cross-venue reviewer history weighting
- Enhanced NLP (phrase expansion, weighted regret scoring)
- Confidence signal UI (review count displayed on card)
- Push notifications (requires backend introduction)

---

### Vision Features (Phase 3 — Expansion)

Require data, backend infrastructure, and validated traction.

- Reviewer profiling — locals vs tourists (ML-based)
- Behavioral data layer — "users who avoided X went to Y"
- City-level Trap Reports — viral aggregate content
- Anti-Trap Certification for venues (B2B revenue)
- Decision intelligence API licensing

---

### Risk Mitigation Strategy

**Technical Risks (Priority Order):**

| Risk | Severity | Mitigation |
|---|---|---|
| Places API cost / quota overrun | High | Fetch full place details **only on tap**, never on map load; implement per-session call budget; cache aggressively (derived signals, 2–4hr); monitor quota daily during early testing |
| Map performance — many pins + re-render + scoring updates | High | Render approximate verdicts immediately from cache/partial data; defer full scoring to background; batch pin updates; avoid full map re-render on pin tap; test on low-end Android (API 26) |
| On-device scoring consistency — determinism + speed | Medium | Scoring is arithmetic + keyword matching only; no ML inference; fixed thresholds (non-negotiable); same inputs always produce same output; unit test scoring function with known inputs before shipping |
| Expo managed workflow limitation | Low | Default to managed; if Maps SDK or native module required, eject to bare; document trigger; manageable fallback |
| Simple NLP producing false positives | Low | NLP is 35% of score max; price/volume/crowd signals prevent single-signal misfires; face validity testing pre-launch catches obvious errors |

**Market Risk:**
- Verdict-first UX may break established mental models → mitigated by map pins communicating verdict before any tap; product explains itself in first interaction; no tutorial required
- "Avoid" framing may lose trust on edge-case errors → mitigated by signal-based copy and explainability contract; absolute claims are prohibited

**Resource Risk (Solo Developer):**
- Scope has been trimmed to absolute core loop
- Prefer working over perfect: ship simple phrase matching, not tuned NLP
- Prefer readable over clever: scoring algorithm must be auditable and debuggable by one person
- No feature ships that requires backend infrastructure in MVP
- If implementation velocity drops: list view, Trap Zone State 2, and busy signal are the first things to cut further without breaking the validation goal

## Functional Requirements

> **Capability contract:** Every feature in this product traces to a requirement below. Capabilities not listed here do not exist in the product unless explicitly added.

### Location & Map Display

- **FR1:** User can grant foreground location permission to enable nearby place discovery, with an explicit rationale presented before the prompt
- **FR2:** User can view a map centered on their current location showing color-coded verdict pins for nearby places
- **FR3:** User can see approximate verdict pins immediately on map load, with full scored pins replacing them within ~300–500ms
- **FR4:** User can distinguish four pin states on the map by color and label: GO (green), MAYBE (yellow), AVOID (red), UNKNOWN (grey)
- **FR5:** User can make a complete decision by scanning the map without tapping any pin

### Verdict Engine

- **FR6:** The system can compute a Tourist Trap Score (0–10) for a place from multiple on-device signals including review sentiment, pricing, review volume, photo count, and time-of-day patterns
- **FR7:** The system can classify a Trap Score into a verdict: GO (0–3), MAYBE (4–6), AVOID (7–10)
- **FR8:** The system can detect regret-language signals in review text using phrase matching
- **FR9:** The system can produce a deterministic score — the same inputs always produce the same verdict and score
- **FR10:** The system can generate at least two human-readable reason strings alongside every verdict (e.g., "Overpriced in 12 reviews", "Peak crowd time")
- **FR11:** The system can withhold a verdict and display UNKNOWN when insufficient signals exist to produce ≥2 reasons, when place data is missing, or when the API is unavailable
- **FR12:** The system can incorporate current busy status into the verdict label and reasons when popular_times data is available
- **FR13:** The system can include review count in scoring output to support optional confidence display

### Place Card & Decision Surface

- **FR14:** User can tap a map pin to view a Place Card showing the verdict badge, distance, ≥2 signal reasons, and a secondary Trap Score
- **FR15:** User can see the distance from their current location on every Place Card
- **FR16:** User can see a time-contextual qualifier on the verdict label (e.g., "Right now", "Tonight")
- **FR17:** User can expand a Place Card to view the full signal breakdown behind the verdict
- **FR18:** User can initiate navigation to a GO-verdict place directly from the Place Card

### Primary Action Contract

- **FR19:** Every verdict state exposes a defined primary action:
  - GO verdict → primary action is **Navigate** (deep link to maps)
  - AVOID verdict → primary action is **View Upgrade** (surface best nearby alternative)
  - Upgrade card → primary action is **Navigate** (deep link to maps with upgrade as destination)

### Upgrade Resolution

- **FR20:** The system selects the upgrade candidate as the nearest GO-classified place (Trap Score 0–3) within the upgrade radius (500–800m default; 1.5km in Trap Zone fallback); when multiple GO candidates exist, the closest by distance is selected
- **FR21:** User can view an automatic upgrade suggestion on every AVOID verdict card showing the selected upgrade candidate
- **FR22:** User can see the upgrade place's distance and a comparative delta signal (e.g., "68% less touristy · 350m")
- **FR23:** User can navigate to an upgrade place directly from the upgrade card
- **FR24:** Every upgrade card must display the distance from the user's current location to the upgrade place
- **FR25:** User can see a soft, non-forced upgrade hint on MAYBE verdict cards

### Trap Zone Mode

- **FR26:** The system can detect when no GO-level place exists within the default search radius (500–800m) and expand the search to a 1.5km fallback radius
- **FR27:** User can see a Trap Zone State 1 notification (Best Available) when no GO place exists within the default radius and the best available place has a Trap Score ≤ 6.0
- **FR28:** User can see a Trap Zone State 2 notification with an escape route when no GO place exists within the default radius and the best available place has a Trap Score > 6.0, but a GO place exists within 1.5km
- **FR29:** User can navigate to a Trap Zone escape route directly from the Trap Zone card
- **FR30:** User can dismiss a Trap Zone screen with an explicit action without navigating anywhere

### Search

- **FR31:** User can search for a place by name or category
- **FR32:** User can view a full Place Card for a searched place without navigating the map

### Cache & Degraded Mode

- **FR33:** The system can cache verdict, ≥2 reasons, Trap Score, distance, and timestamp for places seen in the current session; a session ends on explicit app termination or after 4 hours of inactivity — backgrounding the app does not end the session
- **FR34:** The system can persist cached verdicts across sessions for up to 2–4 hours, storing derived signals only (not raw API responses)
- **FR35:** User can see cached verdicts with a staleness indicator showing how recently the verdict was scored
- **FR36:** User can see a degraded mode banner when the app is operating entirely from cached data
- **FR37:** User can see an UNKNOWN grey pin for any place with no cached verdict when connectivity is unavailable
- **FR38:** User can see an explicit informative message on cold start when no internet connection is present

### Accessibility & Compliance

- **FR39:** User can access all verdict information without relying solely on color — every verdict state is communicated via label text and iconography in addition to color
- **FR40:** User can interact with verdict badge, reason text, Trap Score label, Upgrade CTA, and Trap Zone messaging via screen reader
- **FR41:** The system can process location data entirely on-device without transmitting or storing it

### Confidence Signal (Optional)

- **FR42:** User can see an optional confidence indicator alongside a verdict reflecting the strength of available signal data (e.g., "Based on 47 reviews" vs "Based on 6 reviews") — secondary display only, never overrides the verdict

## Non-Functional Requirements

### Performance

- **NFR1:** Initial verdict load time (tap on pin → verdict displayed) must be <1.5 seconds under normal connectivity conditions
- **NFR2:** Pin approximate verdicts must render immediately on map load; full scored verdicts must replace them within ~300–500ms
- **NFR3:** Place Card expand, upgrade load, and signal breakdown interactions must complete within <300ms
- **NFR4:** Map interactions (pan, zoom, pin tap) must maintain 60fps — no jank on pin load or card transitions
- **NFR5:** On-device scoring computation (Trap Score calculation including phrase matching) must not block the UI thread; scoring must complete without perceptible delay on devices running Android API 26+
- **NFR25:** App cold start must reach first meaningful paint (map visible, location acquired or permission prompt shown) within 2 seconds

### Reliability & Stability

- **NFR6:** Crash-free rate must exceed 99% across both iOS and Android
- **NFR7:** The scoring algorithm must be deterministic — identical input signals must always produce the identical Trap Score and verdict; no randomness, no session variance
- **NFR8:** Score thresholds are fixed and non-negotiable: 0–3 → GO, 4–6 → MAYBE, 7–10 → AVOID; these must not vary between builds or devices
- **NFR9:** The app must degrade gracefully on API failure — no crash, no blank screen, no silent error; degraded mode must activate and display cached or UNKNOWN state appropriately
- **NFR10:** Cold start without internet must display an informative message within 2 seconds; the app must not hang or crash
- **NFR26:** A partial Places API failure (one or more place detail calls failing) must not block the map from rendering or prevent interactions with other places; failed places show UNKNOWN pin only

### Privacy & Data Handling

- **NFR11:** User location data must be processed entirely on-device; no location coordinates may be transmitted to any server or third-party service in MVP
- **NFR12:** No analytics pipeline, session tracking, or behavioral data collection may be present in MVP builds
- **NFR13:** Google Places API raw responses must not be persisted beyond the session; only derived signals (Trap Score, verdict, reasons, flags, timestamp) may be written to persistent cache
- **NFR14:** Persistent cache TTL must not exceed 4 hours; stale cache entries must be invalidated and not served as current verdicts without a staleness indicator
- **NFR15:** Location permission must be requested contextually at first meaningful use, not on cold launch; the permission rationale string must accurately state the purpose

### Accessibility

- **NFR16:** All verdict states (GO / MAYBE / AVOID / UNKNOWN) must be communicated via at minimum two channels — color plus label text or iconography; color alone is not sufficient
- **NFR17:** All interactive verdict elements must meet WCAG AA minimum contrast ratios
- **NFR18:** Minimum tap target size for all interactive elements (pins, CTAs, dismiss actions) must be 44×44pt
- **NFR19:** Verdict badge, reason text, Trap Score label, Upgrade CTA, Navigate CTA, and Trap Zone messaging must be accessible via iOS VoiceOver and Android TalkBack

### API Integration

- **NFR20:** Full place detail calls (required for scoring) must only be triggered on explicit user tap — never on map load or background prefetch
- **NFR21:** Places API call budget must be managed per session; redundant calls for already-cached places must be suppressed
- **NFR22:** Navigate deep links must resolve correctly on both platforms: Apple Maps or Google Maps URI on iOS; Google Maps URI or `geo:` intent on Android
- **NFR23:** API timeout must be handled gracefully within a defined threshold; the app must not block indefinitely waiting for a Places API response before activating degraded mode

### Device & Resource Efficiency

- **NFR24:** The app must not perform heavy background processing; no background location polling, no background scoring, no background network activity in MVP
- **NFR27:** Haptic feedback on verdict delivery must be non-blocking — it must not delay verdict display or card rendering; haptics execute after the verdict is already visible
- **NFR28:** In high-density map areas (many nearby places), the app must handle pin rendering without degrading map performance — via clustering, capping visible pin count, or progressive loading; the map must remain responsive regardless of place density
