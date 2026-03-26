---
stepsCompleted: [1, 2, 3, 4]
inputDocuments: []
session_topic: 'Anti-Tourist Guide - React Native app to avoid tourist traps and discover authentic alternatives'
session_goals: 'Differentiation features, killer UX moments, lightweight trap detection, trust-preserving monetization, viral growth loops, long-term vision'
selected_approach: 'progressive-flow'
techniques_used: ['What If Scenarios', 'Six Thinking Hats', 'SCAMPER Method', 'Decision Tree Mapping']
ideas_generated: []
context_file: ''
---

# Brainstorming Session Results

**Facilitator:** Sahil1.salgotra
**Date:** 2026-03-25

## Session Overview

**Topic:** Anti-Tourist Guide — A React Native decision engine that helps users avoid tourist traps and discover authentic alternatives nearby.

**Goals:**
1. Differentiation features vs. Google Maps / TripAdvisor (hard to copy)
2. Killer features — "wow" moments, real-time decision-making
3. Bold, opinionated UX patterns (including "avoid this" without losing trust)
4. Smarter/lightweight tourist trap detection signals
5. Trust-preserving monetization ideas
6. Viral/growth loops and shareable content
7. Long-term category-defining vision

**Core Idea Filters (applied to every idea):**
- Creates a clear user decision in <5 seconds
- Answers: "Should I go here or not?"
- Is explainable (why this is good/bad)
- Works without backend (MVP-friendly preferred)

**Tech Stack:** React Native, Google Maps / Places API, on-device NLP/analysis, no backend for MVP.

### Session Setup

App uses Tourist Trap Score (0–10) based on ratings, review count, pricing, and NLP analysis of reviews (detecting "overpriced", "crowded", etc.). Goal is NOT another discovery app — it's a decision engine.

## Technique Selection

**Approach:** Progressive Technique Flow
**Journey Design:** Systematic development from exploration to action

**Progressive Techniques:**
- **Phase 1 - Exploration:** What If Scenarios — maximum idea generation, shattering assumptions
- **Phase 2 - Pattern Recognition:** Six Thinking Hats — multi-lens prioritization and filtering
- **Phase 3 - Development:** SCAMPER Method — systematic feature refinement
- **Phase 4 - Action Planning:** Decision Tree Mapping — MVP vs v2 vs long-term implementation paths

**Journey Rationale:** Progressive flow matched to the app's complexity — starting with wild possibilities across 7 goal areas, then converging toward shippable, differentiated features with clear build paths.

---

## Technique Execution Results

### Phase 1 — Expansive Exploration (What If Scenarios)

**Interactive Focus:** Shattering assumptions about what a place decision app can be. Applied 4 user-defined idea filters throughout: <5 second decision, answers "should I go?", explainable, MVP-friendly.

**Ideas Generated:**

**[Differentiation #1]: The Verdict Engine**
*Concept:* Three-state verdict (🟢 GO / 🟡 MAYBE / 🔴 AVOID) as the primary UI. Tap = instant explanation using real signals (review sentiment, price tier, review count, crowd data). No hidden steps.
*Novelty:* Most apps show 4.2★ and leave interpretation to the user. This tells you what to *do*. MAYBE handles the honest middle ground most apps ignore.

**[Differentiation #2]: Dynamic Verdict Clock**
*Concept:* Verdict changes by time of day and day of week. A place is 🔴 AVOID at 7pm Friday (peak tourist crush) but 🟢 GO at 1pm Tuesday (locals only). The card shows: "🔴 Right now. 🟢 Come back at 2pm."
*Novelty:* No other app shows a place's "tourist trap window." You're rating the *experience of going there right now*, not the place in the abstract.

**[Differentiation #3]: Trap Forecast**
*Concept:* A weekly heatmap per place — best and worst times to visit, calculated on-device from popular_times data. "Tuesday lunch = locals. Friday dinner = avoid."
*Novelty:* Turns a static score into a planning tool. Answers "when should I go?" not just "should I go?"

**[Killer Feature #1]: The Automatic Upgrade**
*Concept:* Every 🔴 AVOID card has one tap: "Better option nearby →" — same category, better score, within 500m. Calculated on-device. No API beyond Places.
*Novelty:* Google Maps shows alternatives. This shows *the upgrade*. Framing matters — it's not "other options," it's "the smarter choice."

**[Killer Feature #2]: Upgrade Confidence Tier**
*Concept:* The alternative shows a delta: "87% less touristy. 6 min walk." Simple ratio between the two trap scores + distance. Single sentence, instantly scannable.
*Novelty:* Removes decision paralysis. You're not comparing 5 places — you're accepting or rejecting one specific upgrade.

**[Killer Feature #3]: The Contrarian Map**
*Concept:* Map view where 🔴 places are visually faded/grayed and 🟢 places glow. Every 🔴 has an arrow pointing to its nearest 🟢. The map literally shows where *not* to walk.
*Novelty:* Most maps guide you toward places. This map guides you *away*. Visually unlike anything on the market.

**[Intelligence #1]: The Regret Score**
*Concept:* On-device NLP scans reviews for regret language — "not worth it," "expected better," "tourist trap," "disappointed," "overpriced for what it is." High regret language = high trap score, even if star rating is 4.1★.
*Novelty:* A place with 4.2★ from first-time tourists is different from 4.2★ from repeat locals. Regret signals catch the gap between hype and reality.

**[Intelligence #2]: The Tourist Review Filter**
*Concept:* Detect reviewer patterns on-device — reviewers who have only reviewed tourist-heavy places, one-time reviewers, reviews mentioning travel/visiting. Weight local repeat reviewers higher.
*Novelty:* The wisdom of locals vs. the noise of tourists. No backend needed — review metadata available via Places API.

**[Intelligence #3]: Expectation Gap Detector**
*Concept:* Compare a place's "marketing signals" (high photo count, premium price, famous category) against its regret signals. Wide gap = trap. Narrow gap = honest place.
*Novelty:* Catches aspirational traps — places that *look* premium but disappoint. The Instagram vs. reality detector.

---

### Phase 3 — Idea Development (Combined User Flow)

**Top 3 concepts selected for development:**
1. Verdict Engine (GO / MAYBE / AVOID)
2. Dynamic Verdict Clock (time-based decisions)
3. Automatic Upgrade (better alternative nearby)

**Combined User Flow:**

```
MAP VIEW
   │
   ├── 🔴 Places: faded pins, subtle arrow → toward nearest 🟢
   ├── 🟡 Places: amber pins
   └── 🟢 Places: bright glowing pins
         │
         ▼
   TAP ANY PIN
         │
         ▼
PLACE CARD (Bottom Sheet)
   │
   ├── Verdict Badge: 🟢 GO / 🟡 MAYBE / 🔴 AVOID (large, centered)
   ├── Sub-label: "Right now" (time-sensitive context)
   ├── [Tap badge] → inline signal breakdown (no new screen)
   ├── Dynamic Clock strip: Mon–Sun × Morning/Lunch/Dinner heatmap
   └── [Better option nearby →] CTA (shown on AVOID only)
         │
         ▼
UPGRADE CARD
   │
   ├── Place name, category, distance
   ├── Verdict: 🟢 GO
   ├── Delta: "68% less touristy · 6 min walk"
   └── [Open in Maps] [See Why]
```

**Trap Score Formula (on-device):**
```
score = (
  review_count_penalty  × 0.20   // too many = tourist magnet
  price_vs_rating       × 0.25   // high price + mediocre rating
  regret_keyword_ratio  × 0.35   // "overpriced", "tourist trap" etc
  photo_count_penalty   × 0.10   // heavily marketed = trap signal
  one_time_reviewer_pct × 0.10   // tourist footprint in reviews
)
→ normalized 0–10
→ 0–3 = 🟢 GO, 4–6 = 🟡 MAYBE, 7–10 = 🔴 AVOID
```

**Client-Side vs Backend:**

MVP (on-device only):
- Trap Score calculation (weighted formula on Places API data)
- NLP keyword matching for regret signals
- popular_times lookup for Dynamic Clock
- Upgrade candidate query + scoring + sort
- Trap Zone fallback detection

Future backend:
- ML-based NLP (transformer models)
- Cross-venue reviewer profiling ("locals vs tourists")
- User behavioral data (where people went after avoiding)
- User accounts, personalization, saved places
- Community signals and moderation

---

### [Killer Feature #4]: Trap Zone Mode

**[Differentiation #4]: Trap Zone Mode**
*Concept:* When no GO-level alternative exists nearby, the app shifts into honest survival mode — stops pretending a good option exists, shows the least-bad choice, and offers an escape route.
*Novelty:* Every other app always shows you *something* as if it's good. This is the first app to say: "You're in a trap zone. Here's the truth."

**Detection Logic:**
```
bestCandidate = min(trapScore) in nearby results (800m radius)

if bestCandidate.score ≤ 3.5  → Normal Upgrade flow
if bestCandidate.score ≤ 6.0  → "Best Available" mode (MAYBE fallback)
if bestCandidate.score > 6.0  → TRAP ZONE MODE
   → Expand search to 1500m
   → Found GO? → Show Escape Route
   → Still no GO? → Deep Trap Zone (Survival Pick + furthest escape)
```

**UI States:**
- State 1 (Best Available): "Not ideal — but the least touristy option in range."
- State 2 (Trap Zone): "Every place nearby is overrated or overpriced." + Least Bad + Escape Route
- State 3 (Deep Trap Zone): "You're in one of the most tourist-heavy areas nearby." + Survival Pick + "I'll survive" dismiss

**Copy Principles:** Dry, honest, slightly wry. Never apologize for the verdict. Always explain why. "I'll survive" not "Cancel."

**Viral potential:** "You're in a Trap Zone" is the screen people screenshot and share. Honesty is the brand and the growth mechanic.

---

## Idea Organization and Prioritization

### Thematic Clusters

**Theme 1: The Decision Engine Core**
- Verdict Engine (GO/MAYBE/AVOID) — primary differentiator
- Verdict Explanation (signal breakdown) — trust mechanism
- Trap Score Algorithm — the invisible foundation
- *Pattern:* All about making a clear, trustworthy, instant decision

**Theme 2: Time Intelligence**
- Dynamic Verdict Clock — "right now" context
- Trap Forecast (weekly heatmap) — planning tool
- *Pattern:* Transforms a static rating into a temporal decision

**Theme 3: Spatial Navigation**
- Automatic Upgrade — the "smarter choice" CTA
- Contrarian Map (grayed bad pins, arrows to good)
- Trap Zone Mode — honest fallback UX
- *Pattern:* Guides movement through space, not just evaluation of a single place

**Theme 4: Signal Intelligence**
- Regret Score (NLP on review language)
- Tourist Review Filter (local vs tourist reviewer weighting)
- Expectation Gap Detector (marketing vs reality)
- *Pattern:* All about extracting honest signal from noisy data

### Prioritization Results

**Top Priority (MVP Core — build in this order):**
1. Trap Score Algorithm (gates everything)
2. Map View with colored pins
3. Place Card + Verdict Badge
4. Verdict Explanation
5. Automatic Upgrade
6. Trap Zone Mode
7. Dynamic Verdict Clock (MVP v1.1)

**Breakthrough Concepts:**
- Trap Zone Mode — most emotionally honest UX in the market, highest viral potential
- Regret Score — fundamentally different metric from ratings, true competitive moat

**Long-term Bets:**
- City-level Trap Reports (viral content from own data)
- Anti-Trap Certification (B2B revenue)
- API licensing to travel products

---

## Phase 4: Action Planning — Decision Tree Map

### MVP Build Sequence

| Step | Feature | Builds on | Gate |
|------|---------|-----------|------|
| 1 | Trap Score Algorithm | Places API | Foundation |
| 2 | Map View (colored pins) | Trap Score | Spatial context |
| 3 | Place Card + Verdict Badge | Trap Score | Decision UI |
| 4 | Verdict Explanation | Reviews + NLP | Trust |
| 5 | Automatic Upgrade | Trap Score + nearby query | AVOID needs a next step |
| 6 | Trap Zone Mode | Automatic Upgrade | Edge case coverage |
| 7 | Dynamic Verdict Clock | popular_times | Enhancement |

### V2 Path (lightweight backend, post-traction)
- Save / bookmark places
- Share verdict cards (deep links)
- "Locals say" signal (cross-venue reviewer history)
- Community flags
- Personalization

### V3 Path (ML + data pipeline, category-defining)
- ML review NLP
- Behavioral data ("people who avoided X went to Y")
- City-level Trap Reports (viral content loop)
- Anti-Trap Certification for venues (B2B)
- API licensing to travel products

### Risk Register
| Risk | Mitigation |
|---|---|
| Places API quota cost | Cache aggressively on-device |
| popular_times missing | Degrade gracefully — static verdict |
| Review text unavailable | Score still works from non-NLP signals |
| Keyword NLP false positives | Tune list; show signal count not just verdict |
| No GO alternative too often | Trap Zone Mode handles it; monitor rate |

---

## Session Summary and Insights

**Total Ideas Generated:** 12 named concepts across 4 themes
**Breakthrough Concepts:** Trap Zone Mode, Regret Score, Contrarian Map
**MVP-Ready Features:** All 4 core features (Verdict Engine, Dynamic Clock, Automatic Upgrade, Trap Zone Mode)

**Key Session Insights:**
1. The biggest differentiator is *honesty* — every design choice that leans into "we'll tell you what to avoid" is stronger than anything that hedges
2. The Trap Zone Mode is simultaneously a UX fallback AND the most shareable moment in the product — design it for screenshots
3. Regret signals (NLP on review language) vs. star ratings is the core intellectual moat — if this signal works, it's very hard to copy without the same approach
4. The build sequence is a strict dependency chain — everything gates on the Trap Score Algorithm

**Long-Term Vision:**
> MVP: A tool that tells you where not to go.
> V3: The intelligence layer that every travel product licenses because nobody else built honest place scoring at scale.

**Next Step:** Run `bmad-bmm-create-prd` in a fresh context window to convert these ideas into a full Product Requirements Document.
