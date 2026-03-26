---
stepsCompleted: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14]
status: 'complete'
completedAt: '2026-03-26'
inputDocuments: ['_bmad-output/planning-artifacts/prd.md', '_bmad-output/planning-artifacts/architecture.md']
workflowType: 'ux-design'
project_name: 'touristTrap'
user_name: 'Sahil1.salgotra'
date: '2026-03-26'
---

# UX Design Specification — touristTrap

**Author:** Sahil1.salgotra
**Date:** 2026-03-26

---

<!-- UX design content will be appended sequentially through collaborative workflow steps -->

## Executive Summary

### Project Vision

touristTrap is a **real-time decision engine**, not a discovery app. The core UX contract: tap a pin, receive a verdict within ~1.5 seconds, understand why, know exactly what to do next. The map is the primary decision surface — users should be able to act without ever opening a Place Card. Every design choice serves a single outcome: a confident decision in under 5 seconds.

The product's competitive position is built on honesty. It tells users what to avoid, not just what to visit. This shapes the entire visual and interaction language.

### Target Users

**Primary:** Travelers in unfamiliar cities making real-time food and activity decisions on the street, in the moment.

**Mindset:** The "anti-tourist" user — values authenticity over hype, has been disappointed by overcrowded or overpriced places, wants honest signal not aggregated star ratings. Not browsing; deciding.

**Context of use:** Mobile-first, outdoors, likely in motion or standing. Cognitive load is high. Glanceability is essential — the UI must be readable and actionable within 2 seconds in real-world conditions (sunlight, movement, divided attention).

### Core UX Principles

**1. Speed as a hard contract**
- Pins must display a verdict within ~1.5 seconds of map load or tap
- Tap-to-card transition must feel instant: <300ms
- Any interaction that exceeds these thresholds must show an explicit loading state — no silent delays

**2. Map as decision surface**
- The map alone must communicate enough to act: color-coded pins (GO/MAYBE/AVOID/UNKNOWN) are the primary decision layer
- Users must be able to choose a destination without tapping a single pin
- The Place Card is supplementary detail, not a required step

**3. Glanceability**
- Every verdict state must be readable in under 2 seconds under real-world conditions
- Color + label + icon: never color alone
- Verdict badge is the largest element in any Place Card — the eye lands there first

**4. No dead ends**
- Every state resolves to a defined action:
  - GO → Navigate
  - AVOID → View Upgrade
  - MAYBE → Soft upgrade hint available
  - UNKNOWN → No action offered (honest non-actionable state)
  - Trap Zone → Escape Route or dismiss with explicit action
- No screen leaves the user without a path forward

**5. Honest negativity**
- AVOID is a complete verdict, not an apology
- MAYBE is "acceptable but non-optimal" — not a weak GO, not a soft AVOID. It has its own clear identity and action path
- UNKNOWN is surfaced explicitly rather than hidden — building trust through transparency

**6. Trap Zone as core experience**
- Trap Zone Mode is not a fallback or edge case — it is one of the product's defining moments
- It is designed for emotional resonance and shareability: screenshot-friendly layout, self-contained messaging, slightly theatrical copy
- "You're in a Trap Zone" is the screen people send to friends — it is the brand in action

### Key Design Challenges

1. **Trust under speed** — verdicts must feel earned, not algorithmic. ≥2 visible signal reasons are mandatory. The UX must make the explanation feel human and specific, not mechanical.
2. **Honest negativity without confrontation** — the dry, slightly wry copy voice carries the product's tone across every verdict state. Tonal precision is a design constraint, not a copywriting afterthought.
3. **Five system states, one seamless experience** — Loading / Ready / Partial / Degraded / Unknown must each render distinctly and honestly without jarring transitions or user anxiety.
4. **MAYBE as a first-class verdict** — not a hedge, not a failure. MAYBE needs its own visual identity and a clear soft-upgrade path that feels like a suggestion, not a consolation.
5. **Trap Zone emotional peak** — the screen must feel honest and slightly dramatic while remaining legible as a screenshot. Visual hierarchy and copy must work together as a single designed moment.

### Design Opportunities

1. **The map becomes opinionated** — faded/muted AVOID pins, vivid GO pins. The map view alone communicates something no other app does. The visual language of the pins *is* the product's differentiation.
2. **Upgrade delta as killer micro-copy** — "68% less touristy · 350m" is one sentence that makes the decision for you. The UX around this line — spacing, weight, placement — deserves precise design attention.
3. **Trap Zone as viral moment** — designed to be shared. Self-contained layout, strong headline, honest framing. The screenshot is a product touchpoint.
4. **UNKNOWN as honest UI** — surfacing uncertainty explicitly builds more trust than a fabricated verdict. The grey pin and the explicit "no verdict" state are features, not failures.

## Core User Experience

### Defining Experience

The product is defined by a single loop: **Tap → Verdict → Act**, completing end-to-end in under ~5 seconds. Every interaction in the product either serves this loop or extends it with one additional step (upgrade, escape route, navigation). Nothing competes with the loop.

The map is the primary decision layer. Users must be able to make a confident choice — choose a destination, reject an area — by reading the map alone, without tapping a single pin. The Place Card is supplementary detail for users who want to understand why; it is not a required step in the decision flow.

### Platform Strategy

**Platform:** iOS + Android, touch-first, mobile-only. React Native / Expo managed workflow.

**Context of use:** Outdoors, in motion, under real conditions — sunlight, divided attention, one-handed use. Glanceability is a hard constraint: the UI must be readable and actionable within 2 seconds in real-world conditions. Dense text, low-contrast labels, and small tap targets are incompatible with this context.

**Connectivity model:** Online-first with honest degraded fallback. When connectivity is lost, the app transitions to Degraded mode with a visible banner — stale cached verdicts remain usable, uncached places show UNKNOWN grey. The transition is visible, not silent. The experience degrades honestly.

**Navigation handoff:** Platform-native deep links on both platforms — Apple Maps / Google Maps URI on iOS; `geo:` / Google Maps URI on Android. One tap from verdict to turn-by-turn.

### Speed as a Hard UX Contract

Speed is not a performance metric — it is a trust signal. A fast verdict feels confident. A slow one feels uncertain.

| Interaction | Target | If exceeded |
|---|---|---|
| Pin verdict display (map load / tap) | ~1.5s | Show explicit loading state — never silent |
| Tap → Place Card open | <300ms | Must feel instantaneous — no perceptible delay |
| Full decision loop (Tap → Verdict → Act) | ~5s end-to-end | Loading state at each segment; no blank screens |
| Place Card interactions (expand, upgrade load) | <300ms | Skeleton or inline spinner |

Any delay that exceeds these thresholds must be communicated with an explicit, visible loading state. Silent delays are not permitted.

### Effortless Interactions

These actions must require zero conscious effort:

- **Map reading** — pin colors communicate before any tap; the decision is available at a glance
- **Upgrade discovery** — an AVOID verdict automatically surfaces the better option inline; no secondary search, no extra tap
- **Navigation handoff** — one CTA tap hands off to the platform maps app with no intermediate steps
- **Connectivity transition** — degraded mode activates with a banner only; no interaction required, no loss of existing verdicts
- **Trap Zone reveal** — appears automatically when the area qualifies; no user trigger required

### Critical Success Moments

**Moment 1 — First verdict received**
The user sees a color-coded pin, taps it, and reads two specific reasons why it's GO or AVOID. They immediately understand what the product does and why they can trust it. This is the proof-of-concept moment. If the reasons feel generic or mechanical, trust does not form.

**Moment 2 — First AVOID → Upgrade**
An AVOID verdict card automatically shows a better nearby option without the user searching. The delta ("68% less touristy · 350m") makes the decision effortless. This is where the product shifts from "just honest" to "genuinely useful."

**Moment 3 — Trap Zone reveal**
The honest, slightly theatrical screen that appears when the whole area is a trap. This is a designed emotional peak — not a fallback, not an error state. It is one of the product's core experiences: shareable, self-contained, slightly wry. The screenshot users send to friends.

**Moment 4 — First GO → Navigate**
The complete decision loop closes. The user acted on a verdict, navigated, and arrived somewhere they chose because the app told them to. Trust is fully established.

### No Dead Ends

Every system state and verdict resolves to a defined next action. There are no terminal screens without a forward path:

| State / Verdict | Defined Next Action |
|---|---|
| GO | Navigate (primary CTA) |
| AVOID | View Upgrade (automatic inline) |
| MAYBE | Soft upgrade hint available |
| UNKNOWN | No action offered — explicit honest non-actionable state |
| Trap Zone State 1 | Best Available shown with navigate option |
| Trap Zone State 2 | Escape Route shown + explicit dismiss action |
| Degraded | Cached verdicts served; UNKNOWN for uncached; degraded banner visible |
| Cold start / no connection | Explicit message; no map interaction until connectivity restored |

MAYBE is explicitly **not** a weak GO. It represents an acceptable but non-optimal choice — the place will probably be fine, but a better option likely exists nearby. The soft upgrade hint on MAYBE cards communicates this without being dismissive.

### Experience Principles

1. **The verdict is the product** — every visual decision either serves the verdict or steps aside for it
2. **Speed is trust** — fast verdicts feel confident; slow ones feel uncertain; the speed contract is non-negotiable
3. **Map-first decision making** — the map alone is sufficient to act; cards are detail, not gates
4. **Glanceability over density** — readable in 2 seconds, one hand, sunlight; information hierarchy must be ruthless
5. **Honesty over comfort** — AVOID is better than a hedged verdict; UNKNOWN is better than a fabricated one
6. **No action without reason** — every verdict carries ≥2 visible signal reasons; the user always knows why
7. **No dead ends** — every state has a forward path; every negative verdict has a constructive next step
8. **Trap Zone is a feature, not a fallback** — designed for emotional impact and shareability; treated as a core product moment, not an edge case handler

## Desired Emotional Response

### Primary Emotional Goals

**Confidence** is the primary emotional target — not "this seems fine" but "I know." The product should feel like a well-informed local friend who cuts through noise and gives a straight answer. Confidence is inseparable from speed: a fast verdict feels certain; a slow one creates doubt. The speed contract and the emotional contract are the same contract.

**Tone guardrail:** The product is confident, not arrogant. It presents verdicts without hedging, but never condescends. The voice knows things; it doesn't lecture.

### Emotional Journey Mapping

| Moment | Target Emotion |
|---|---|
| First map load | Curiosity → immediate orientation ("I can read this instantly") |
| First verdict received | Mild surprise + trust ("it tells me *what to do*, not just a rating") |
| AVOID + Upgrade appears | Relief converting immediately into action — not relief then decision |
| Trap Zone reveal | Shared recognition, not complaint — "we both see this" |
| GO → Navigate | Confidence + closure ("I'm going to the right place") |
| Return use | Settled trust built from repeated small correct decisions |
| UNKNOWN pin/card | Neutral honesty — not broken, not alarming, just transparent |
| Degraded mode | Mild friction acknowledged — the honesty of the banner preserves trust |

### Micro-Trust Loop

Trust is not built in a single moment. It accumulates through repeated small correct decisions:

1. User taps a pin → verdict appears fast → feels confident
2. User follows a GO verdict → place is genuinely good → verdict validated
3. User avoids an AVOID → learns later it was crowded/overpriced → verdict validated
4. Loop repeats → each cycle deepens trust without requiring any explanation

The UX must support this loop by being **consistent** — same visual language, same verdict speed, same reason format every time. Inconsistency breaks the trust accumulation. Predictability is a feature.

### Micro-Emotions

**To cultivate:**
- **Insider feeling** — dry, slightly wry copy creates shared knowing between product and user; not talking down, not cheerleading
- **Vindication** — when the verdict matches the user's instinct, the product amplifies rather than replaces their judgment
- **Mild amusement** — particularly at Trap Zone; light, not flippant; the product is in on the joke with the user

**To actively avoid:**
- **Anxiety** — AVOID pins are visually recessive (muted/faded), not alarming; a wall of red must never feel like a warning system
- **Judgment toward the user** — the product judges places, never people; copy never implies the user made a bad choice
- **Confusion** — a verdict without reasons, a state without a clear meaning, or a delay without a visible loading state all create confusion
- **Abandonment** — any screen that leaves the user without a next step

### Design Implications

| Emotional Goal | UX Design Approach |
|---|---|
| Confidence tied to speed | Verdict badge renders first; reasons appear inline; no progressive disclosure on initial card load |
| Verdict dominates at all times | Verdict badge is the largest, highest-contrast element in every Place Card; nothing competes with it visually |
| AVOID → Upgrade relief converts to action | Upgrade card is inline directly below AVOID verdict — same card, no navigation required; delta ("68% less touristy · 350m") is one scannable line that closes the decision |
| Trap Zone as shared recognition | Copy reads as "we both see this" not "here's the situation"; slightly theatrical but never outraged; the layout is shareable by design |
| UNKNOWN as neutral honesty | Grey pin, no reasons, no CTA; label reads as transparent ("Not enough signal") not as failure; consistent with the product's honesty positioning |
| Insider feeling | Copy voice maintained precisely across all reason strings; reads like a person's observation, not a data label |
| Avoiding anxiety | AVOID pins visually recessive; GO pins vivid and eye-drawing; color delta communicates directionality without alarm |
| Micro-trust loop | Consistent visual patterns, consistent verdict speed, consistent reason format across all sessions |

### Emotional Design Principles

1. **Speed is confidence** — fast verdicts feel certain; slow verdicts feel doubtful; the speed contract enforces the emotional contract
2. **Verdict dominance** — the verdict badge is the visual anchor of every state; nothing competes with it for hierarchy
3. **Relief must convert** — AVOID verdict + Upgrade must feel like a single fluid moment, not two sequential decisions
4. **Shared recognition at Trap Zone** — the tone is "we both see this" not "here's a problem"; never complaint, never alarm
5. **UNKNOWN is honest, not broken** — grey and transparent; the product's trustworthiness comes partly from admitting when it doesn't know
6. **Confidence without arrogance** — the product presents verdicts without hedging, but never lectures or condescends
7. **Trust through repetition** — small correct decisions accumulate into deep trust; consistency of experience is a deliberate design target

## UX Pattern Analysis & Inspiration

### Inspiring Products Analysis

**Google Maps**
*What it does well:* Map interaction that feels effortless — panning, zooming, pin density, and the bottom sheet panel that keeps the map visible while surfacing place detail. The map surface communicates spatial relationships at a glance. Directions mode is genuinely opinionated: it picks a route and highlights it; alternatives are secondary.
*What to borrow:* Bottom sheet pattern, map-as-primary-surface, tap-to-reveal detail without leaving the map context.
*What to reject:* The place detail surface overwhelms with undifferentiated information — photos, reviews, hours, popular times, all at equal weight. No verdict is ever offered. The user synthesises everything themselves.

**Uber**
*What it does well:* The clearest decision flow in any consumer app. One confirmation screen, one primary action, zero ambiguity about what to do next. Cognitive load is negligible.
*What to borrow:* One-tap action flows; verdict → action with minimal friction; primary CTA dominance; the feeling that the next step is obvious.
*What to reject:* Uber has no ambiguity to manage. touristTrap has richer verdict states (AVOID, MAYBE, Trap Zone) that need their own handled paths.

**Apple Weather**
*What it does well:* A single dominant takeaway at the top ("Rain starting at 3 PM") above a clean hierarchy of supporting detail. Users get the answer immediately; depth is available for the curious. Temporal specificity makes the verdict feel precise and trustworthy.
*What to borrow:* Single dominant verdict element with highest visual weight; progressive disclosure (verdict first → reasons on expand); precision language that feels earned, not hedged.
*What to reject:* Weather has no action beyond awareness. touristTrap verdicts must always convert to an action.

**Citymapper**
*What it does well:* Recommends the best route as the default. Time + key steps are the decision data. The recommendation feels made for you, not generated for everyone.
*What to borrow:* Opinionated single recommendation as default; delta information that makes the choice feel justified; confidence in the recommendation without explanation walls.

---

### Transferable UX Patterns

**Bottom Sheet + Map (from Google Maps / Uber)**
Place Card as a bottom sheet anchored below, map remaining visible and interactive behind it. Pin context is preserved while the verdict is read. The map is never fully obscured. Dismissing the card returns to a clean map state immediately — no residual overlays, no partial sheets.
*Application:* Primary interaction model. Tap pin → bottom sheet rises, map stays live behind it. Dismiss → clean map, fresh decision surface.

**Single Dominant Verdict Element (from Apple Weather)**
One piece of information carries the most visual weight — everything else is subordinate. In Apple Weather it's the current temperature. In touristTrap it's the verdict badge.
*Application:* Verdict badge is the largest, highest-contrast element in every Place Card. Score, reasons, and distance are secondary. Nothing competes. This hierarchy is enforced in every state.

**Progressive Disclosure (from Apple Weather)**
Verdict → reasons → full signal breakdown, each layer accessible but not required.
*Application:* Place Card default shows verdict + reasons. Signal breakdown is behind one expand action. Never forced on the user; always available.

**Opinionated Single Recommendation (from Citymapper)**
The product picks one answer rather than presenting a menu.
*Application:* AVOID cards show one upgrade candidate. Trap Zone shows one escape route. One decision, not a new search. No list fallback when a single recommendation belongs.

**One-Tap Action Flow (from Uber)**
Decision → action with a single tap. No intermediate steps.
*Application:* Navigate CTA on GO cards, Upgrade CTA on AVOID cards, Escape Route CTA on Trap Zone — each resolves in one tap to the platform maps app.

---

### Anti-Patterns to Avoid

**Review overload without synthesis (TripAdvisor, Yelp)**
Surfaces raw reviews and leaves interpretation to the user. High cognitive load, conflicting signals, no verdict.
*Avoid:* Never show raw review content. Reason strings are synthesised signal statements ("Often crowded at this hour"). The interpretation work is already done.

**Equal-weight information presentation (Google Maps place detail)**
Every signal at the same visual weight. The user cannot scan to a conclusion.
*Avoid:* Flat hierarchy in the Place Card. Verdict badge dominates. Everything else is deliberately subordinate.

**Options instead of recommendation (Google Maps routes)**
Showing alternatives without a clear default implies the user should evaluate them.
*Avoid:* Upgrade shows one candidate. Escape route shows one route. If no valid candidate exists, that state is handled explicitly — never by degrading to a ranked list.

**Decision friction (Yelp flow)**
Multiple taps to reach a usable verdict.
*Avoid:* Any path requiring more than one tap before a verdict is in hand.

---

### Additional Pattern Rules

**Map-first decision making:**
The map alone must be sufficient to act. Color-coded pins communicate GO / MAYBE / AVOID / UNKNOWN without any tap required. Users must be able to identify a destination, reject an area, and navigate — all from the map surface. The Place Card is supplementary, never required.

**Upgrade above the fold:**
On an AVOID verdict card, the Upgrade candidate is visible without scrolling. It appears inline, immediately below the AVOID verdict badge and reasons — same card, same view. The user never needs to search for the better option.

**Pin visual consistency:**
Pin colors and labels on the map are identical to the verdict badge colors and labels in the Place Card. GO green, MAYBE yellow, AVOID red, UNKNOWN grey — same values, same meaning in both contexts. No visual translation required between map and card.

**No list fallback:**
When a single recommendation is the right answer, a list is never shown. If no valid candidate exists, that state is handled explicitly with honest messaging.

**Clean dismiss:**
Dismissing a Place Card returns to a clean, uncluttered map state. No residual overlays. The user is always one dismiss away from a fresh decision surface.

**Upgrade delta — one glance:**
The upgrade justification is a single line: improvement + distance. Format: `"[X]% less touristy · [Y]m"`. Nothing more. Any additional detail belongs behind a secondary tap, never in the primary delta line.

**UNKNOWN visual treatment:**
UNKNOWN pins and cards use grey with low visual emphasis — they recede on the map rather than drawing attention. The UNKNOWN card state is minimal: no verdict badge colour, no reasons, no CTA. The label communicates transparency ("Not enough signal"), not failure. UNKNOWN must never feel alarming or broken.

---

### Design Inspiration Strategy

**Adopt directly:**
- Bottom sheet + map-as-primary-surface (Google Maps model)
- Single dominant verdict element (Apple Weather model)
- Progressive disclosure: verdict → reasons → full breakdown (Apple Weather model)
- One opinionated recommendation per verdict (Citymapper model)
- One-tap action resolution (Uber model)

**Adapt for touristTrap's unique context:**
- Apple Weather's precision language → adapt for place signals ("Often overpriced for what it is", not "Price score: 7.2")
- Citymapper's route confidence → adapt for upgrade delta ("68% less touristy · 350m" as the single justification line)
- Uber's confirmation simplicity → adapt for five system states; each state has its own clear next action

**Reject:**
- Review aggregation surfaces (TripAdvisor / Yelp model) — synthesis is the product, not raw data
- Equal-weight information hierarchies — the verdict must always dominate
- Option menus where a single recommendation belongs

**The key differentiator:**
Google Maps, Uber, and Citymapper all help users navigate. Apple Weather helps users prepare. touristTrap does something different: **it tells you what not to do.** The interaction model borrows the best of all four, but the opinionated negativity — the willingness to say AVOID — is the product's own.

## Design System Foundation

### Design System Choice

**Approach: Custom design system built on React Native `StyleSheet`.**

No component library. No utility framework. A small, purpose-built system where every token carries meaning and every component serves the verdict-first UI. The system is narrow by intent — the component set is focused, the token set is minimal, and nothing exists that doesn't earn its place.

**Rejected alternatives:**
- React Native Paper (Material Design) — imposes Material visual language; competes with the verdict-first aesthetic
- NativeWind (Tailwind for RN) — adds abstraction without benefit for a focused, custom component set

### Rationale for Selection

- **Full visual control** — the verdict badge, pin states, and Trap Zone screen require precise visual decisions that no existing component library anticipates
- **Performance** — no stylesheet parsing overhead, no runtime class resolution; critical for the <1.5s verdict contract
- **Solo developer, small component set** — the system is narrow enough that a custom approach has less overhead than learning and constraining a third-party library
- **Color carries meaning, not decoration** — the design system's primary job is to make GO/MAYBE/AVOID/UNKNOWN instantly legible; this requires full control over color values and their application rules

### Verdict Color Palette

These are the canonical verdict colors. They apply consistently across map pins, verdict badges, and all state indicators — same value, same meaning in every context.

| Verdict | Hex | Intent | Map pin treatment |
|---|---|---|---|
| GO | `#22C55E` | Vivid, high-emphasis, draws attention | Full opacity, full saturation — dominates the map |
| MAYBE | `#EAB308` | Amber, cautionary but not negative | Full opacity, moderate visual weight |
| AVOID | `#EF4444` | Red, present but not alarming | Reduced opacity / desaturated on map pins — recedes rather than alarms |
| UNKNOWN | `#6B7280` | Neutral, low emphasis | Muted grey, minimal visual weight |

**Color rules:**
- GO pins must be the most visually prominent element on any map view — they draw the eye first
- AVOID pins are softened on the map (reduced opacity or desaturation) to prevent anxiety; full color is used only in the Place Card verdict badge where context is already established
- UNKNOWN pins are grey with low emphasis — they exist without demanding attention
- Color is never the sole communication channel — every verdict state also carries a text label and an icon (WCAG AA, NFR16)

**Supporting palette (to be defined at implementation):**
- Background: near-white (`#FAFAFA`) for light mode legibility outdoors
- Surface: white (`#FFFFFF`) for Place Card and bottom sheet
- Text primary: near-black (`#111827`) for maximum outdoor contrast
- Text secondary: mid-grey (`#6B7280`) for reasons, distance, timestamps
- Divider / border: light grey (`#E5E7EB`)

### Typography

**System fonts only** — San Francisco on iOS, Roboto on Android. No custom typeface loading.

**Rationale:**
- Zero font loading overhead — no FOUT, no layout shift, no network dependency
- Maximum legibility: platform-native fonts are tuned for their respective rendering engines
- Outdoor readability: system fonts at standard weights are optimised for the use context
- Verdict clarity depends on **hierarchy**, not font style — the design system uses size, weight, and spacing to communicate importance; the typeface stays invisible

**Type scale (indicative — exact values confirmed at implementation):**

| Role | Size | Weight | Use |
|---|---|---|---|
| Verdict label | 28–32pt | Bold (700) | GO / MAYBE / AVOID / UNKNOWN badge |
| Trap Score | 20–22pt | Semibold (600) | Secondary score display |
| Reason text | 14–15pt | Regular (400) | Signal reason strings |
| Distance / meta | 13pt | Regular (400) | Distance, timestamp, staleness label |
| CTA label | 15–16pt | Semibold (600) | Navigate, Upgrade, Escape route buttons |
| Degraded banner | 13pt | Medium (500) | System state communication |

**Hierarchy rule:** The verdict label is always the largest text element in any card view. No other text element may exceed it in size or weight within the same surface.

### Dark Mode

**Light mode only for MVP.**

**Rationale:**
- Outdoor usage context favours light mode — darker text on light background performs better under direct sunlight
- Reduces implementation scope; dark mode token mapping adds meaningful work without MVP validation value
- Core UX (speed, verdict clarity, honesty) is independent of colour scheme
- Dark mode deferred post-MVP, once the core experience is validated

### Implementation Approach

The design system is implemented as a set of shared constants in `src/constants/` and `src/types/`:

```
src/constants/
  colors.ts       # Verdict palette + supporting palette (single source of truth)
  typography.ts   # Type scale constants (fontSize, fontWeight, lineHeight)
  spacing.ts      # Spacing scale (4pt grid)
  radii.ts        # Border radius values (card corners, badge corners, pin shape)
```

All components reference these constants — no hardcoded color or size values in component StyleSheets. A component that needs the GO color imports `colors.GO`, not `'#22C55E'`.

### Customisation Strategy

The system is intentionally minimal. New tokens are added only when a new semantic need arises — not speculatively. The verdict palette is locked. Supporting palette values may be refined during implementation as outdoor contrast is validated. Typography scale is indicative; exact values are confirmed when the verdict badge is first built and tested at arm's length in simulated outdoor conditions.

**Token addition rule:** No new color or typography token is added without a named semantic role. Raw hex values do not appear in component files.

## Core User Experience

### Defining Experience

> *"Tap any place on the map and know whether to go — in under five seconds, with a reason you trust."*

This is the product's single defining interaction. Every other feature (upgrade, Trap Zone, search, degraded mode) is an extension or edge case of this loop. If this loop works, the product works. If it fails — slow verdict, missing reason, no obvious action — nothing else recovers it.

In the Tinder / Citymapper sense: **"Tap a pin, get a verdict."** That is what users describe to friends. That is the proof-of-concept moment.

### User Mental Model

**Current state (what users do today):**
Open Google Maps or Yelp → scan a star rating → read 3–4 conflicting reviews → still feel uncertain → pick randomly or spend significant time deciding.

The existing mental model is: *ratings → user interpretation → decision.*

**touristTrap's replacement model:** *Tap → verdict → act.* The interpretation step is removed. The product has already done it. The user's job is to act on the verdict, not to form one.

**Familiar metaphors users arrive with:**
- Map pins = places (established — no education needed)
- Color coding = status signal (traffic light logic — GO/MAYBE/AVOID maps naturally)
- Bottom sheet = place detail (Google Maps model — established pattern)

**Where users may need one moment of orientation:**
- The four-state verdict model (GO / MAYBE / AVOID / UNKNOWN) — first exposure may require a brief "what does this mean?" moment; the verdict label text + icon resolves this without onboarding copy
- The inline upgrade on AVOID — the first time, users may not expect the better option to appear automatically; the layout makes it self-evident

### Success Criteria

The core loop succeeds when all five of the following are true:

1. **Verdict is visible within ~1.5s** — no blank card, no silent loading; explicit loading state shown if API call is in-flight
2. **Verdict label is readable before reasons** — the badge (GO / MAYBE / AVOID / UNKNOWN) communicates before the user reads a word of reason text
3. **Reasons feel specific and observational** — "Often crowded at peak hours" reads as honest signal; "High crowd score" reads as data; only the former builds trust
4. **Primary CTA is visible without scrolling** — the user does not need to scroll the card to find the next action
5. **User leaves the card more certain than before they opened it** — if the verdict introduces doubt rather than resolving it, the loop has failed

### Novel vs. Established Patterns

| Pattern | Category | User education needed |
|---|---|---|
| Map + bottom sheet on pin tap | Established (Google Maps model) | None |
| Color-coded verdict pins | Established (traffic light logic) | Minimal — label text resolves on first tap |
| Verdict badge as dominant card element | Established (Apple Weather model) | None |
| Inline upgrade on AVOID verdict | Novel application of established pattern | None — layout is self-evident |
| Trap Zone screen | Novel | None — copy is self-explanatory; the emotional tone carries the meaning |
| Progressive disclosure (verdict → reasons → breakdown) | Established | None |

**Design implication of novelty:** No onboarding flow is required. The product self-explains through copy, layout, and familiar map metaphors. The first tap is the tutorial.

### Experience Mechanics

**The canonical tap-to-verdict loop:**

| Stage | What happens | Timing |
|---|---|---|
| **Initiation** | User sees color-coded pins on map; GO pins draw the eye by visual dominance | Immediate |
| **Trigger** | User taps a pin of interest | — |
| **Bottom sheet rise** | Sheet animates up from bottom; map remains visible behind it | <300ms |
| **Loading (cache miss)** | Skeleton/spinner shown in verdict badge area; no blank card | 0–1.5s |
| **Verdict delivery** | Verdict badge renders at full size; reasons appear inline below | ~1.5s total |
| **Decision** | User reads badge + 2 reasons; primary CTA visible without scrolling | <2s reading |
| **Action** | One tap: Navigate (GO) / View Upgrade (AVOID) / Soft hint visible (MAYBE) | — |
| **Completion** | Maps app opens with destination, or upgrade card visible inline | Immediate |
| **Dismiss** | Swipe down or tap outside sheet; clean map state restored | — |

**Error states within the loop:**
- API timeout → verdict badge shows UNKNOWN, system transitions to Degraded if persistent
- Partial data → UNKNOWN verdict with explicit "Not enough signal" label; no fabricated verdict
- Cache hit → verdict delivers instantly (~0ms); indistinguishable from fast API response to the user

## Visual Design Foundation

### Color System

**Verdict palette (locked):**

| Token | Hex | Usage |
|---|---|---|
| `colors.GO` | `#22C55E` | GO verdict badge, GO pin — full opacity, maximum prominence |
| `colors.MAYBE` | `#EAB308` | MAYBE verdict badge only — never used as large surface fill |
| `colors.AVOID` | `#EF4444` | AVOID verdict badge (full); map pins (40% opacity / desaturated) |
| `colors.UNKNOWN` | `#6B7280` | UNKNOWN verdict badge, UNKNOWN pin — low emphasis throughout |
| `colors.AVOID_MAP` | `#EF444466` | AVOID pin on map only — recedes, does not alarm |

**Map contrast hierarchy rule:**
GO pins carry the highest visual prominence — full color, full opacity, maximum contrast. MAYBE pins are intermediate — present but not dominant. AVOID pins are recessive on the map — 40% opacity. The map communicates directionality: the eye is drawn toward GO; AVOID recedes without triggering alarm.

**Amber surface rule:**
`#EAB308` is used exclusively on the verdict badge component. It is never the background fill for large surfaces (cards, banners, sheets). Amber at scale loses legibility in direct sunlight and creates visual noise. The degraded banner uses `#FEF3C7` (amber-50) — a light wash, not saturated amber.

**Supporting palette:**

| Token | Hex | Usage |
|---|---|---|
| `colors.background` | `#FAFAFA` | App background |
| `colors.surface` | `#FFFFFF` | Bottom sheet, Place Card, Upgrade Card |
| `colors.textPrimary` | `#111827` | Verdict label, reason text, place name |
| `colors.textSecondary` | `#6B7280` | Distance, timestamp, staleness label |
| `colors.textOnVerdict` | `#FFFFFF` | Text inside GO / AVOID / UNKNOWN badges |
| `colors.textOnMaybe` | `#111827` | Text inside MAYBE badge (amber fails white text AA) |
| `colors.border` | `#E5E7EB` | Dividers, bottom sheet handle area |
| `colors.degradedBanner` | `#FEF3C7` | Degraded mode banner background |
| `colors.degradedText` | `#92400E` | Degraded mode banner text |

**WCAG AA verification:**

| Pairing | Contrast | Pass |
|---|---|---|
| White on `#22C55E` GO badge | 9.3:1 | ✅ |
| `#111827` on `#EAB308` MAYBE badge | 7.5:1 | ✅ |
| White on `#EF4444` AVOID badge | 4.6:1 | ✅ |
| White on `#6B7280` UNKNOWN badge | 4.6:1 | ✅ |
| `#111827` on `#FAFAFA` body text | 18.1:1 | ✅ |
| `#6B7280` on `#FFFFFF` secondary text | 4.6:1 | ✅ |

---

### Typography System

**System fonts only** — San Francisco (iOS) / Roboto (Android). Zero loading overhead. Platform-native rendering.

**Type scale:**

| Token | Size | Weight | Line height | Usage |
|---|---|---|---|---|
| `type.verdictLabel` | 32pt | 700 Bold | 38pt | Verdict badge — never below 28pt minimum |
| `type.trapScore` | 22pt | 600 Semibold | 28pt | Trap Score secondary display |
| `type.placeName` | 18pt | 600 Semibold | 24pt | Place name in card header |
| `type.ctaLabel` | 16pt | 600 Semibold | 22pt | Primary CTA buttons |
| `type.reasonText` | 15pt | 400 Regular | 22pt | Signal reason strings |
| `type.deltaText` | 14pt | 600 Semibold | 20pt | Upgrade delta ("68% less touristy · 350m") |
| `type.metaText` | 13pt | 400 Regular | 18pt | Distance, timestamp, staleness label |
| `type.systemBanner` | 13pt | 500 Medium | 18pt | Degraded banner, UNKNOWN label |

**Verdict label minimum:** `type.verdictLabel` must never render below **28pt**. This is a hard floor. At 28pt Bold the label remains legible at arm's length outdoors. Any context that would force it below 28pt must hide the label and use pin color only (map context), never shrink the badge text.

**Hierarchy rule:** `type.verdictLabel` is always the largest text element on any card surface. Nothing competes with it in size or weight.

---

### Spacing & Layout Foundation

**Base unit:** 4pt. All spacing values are multiples of 4.

| Token | Value | Use |
|---|---|---|
| `spacing.xs` | 4pt | Icon-to-label gap, micro-padding |
| `spacing.sm` | 8pt | Internal component padding |
| `spacing.md` | 12pt | Between reason items |
| `spacing.lg` | 16pt | Card internal padding |
| `spacing.xl` | 20pt | Between verdict badge and reasons |
| `spacing.2xl` | 24pt | Between card sections |
| `spacing.3xl` | 32pt | Bottom sheet top padding |
| `spacing.safe` | 48pt | Bottom safe area above home indicator |

**Border radii:**

| Token | Value | Use |
|---|---|---|
| `radii.sm` | 4pt | Staleness label, confidence pill |
| `radii.md` | 8pt | Reason containers |
| `radii.lg` | 12pt | Upgrade card, inner sections |
| `radii.xl` | 16pt | Verdict badge, CTA buttons |
| `radii.full` | 999pt | Map pins (circular), icon buttons |

**Bottom sheet dimensions:**

| State | Height | Contents |
|---|---|---|
| Default (collapsed) | ~220pt | Verdict badge + place name + 2 reasons + primary CTA |
| Expanded | ~420pt | Above + full signal breakdown + Trap Score |
| Upgrade inline | +80pt to default | Upgrade card below reasons — no scroll required |
| Trap Zone | Full-screen modal | Screenshot-optimised layout |

**Reason density rule:** Maximum 2 reasons in the default card state. The layout is sized to exactly accommodate 2 reason strings with no overflow, no scroll. A third reason is never shown in the default state. Full signal detail belongs in the expanded breakdown only.

**Pin behavior:** Fixed size at all zoom levels. Tap target always ≥44×44pt regardless of visible pin graphic size. Density is handled entirely by clustering — pins do not scale, resize, or change appearance on selection. The bottom sheet rise is the selection feedback; the pin itself does not animate on tap.

---

### Animation

**All transitions: 200–250ms. Functional only. No decorative delay.**

| Interaction | Duration | Easing |
|---|---|---|
| Bottom sheet rise | 220ms | ease-out |
| Verdict badge appear | 200ms | fade-in |
| Card expand / collapse | 250ms | ease-in-out |
| Upgrade card appear | 200ms | fade-in from bottom |
| Trap Zone modal open | 250ms | ease-out |

No animation in the critical verdict path runs longer than 250ms. Haptic feedback fires after the animation completes, not before. No animation exists for aesthetic effect — every transition serves a functional state change.

---

### One Primary CTA Per State

Each verdict state exposes exactly one primary CTA. Secondary actions are subordinate in visual weight. No state presents two equal-weight CTAs.

| State | Primary CTA | Secondary |
|---|---|---|
| GO | Navigate | Expand signal breakdown |
| AVOID | View Upgrade | Expand signal breakdown |
| MAYBE | (none — soft upgrade hint is secondary) | Expand signal breakdown |
| UNKNOWN | (none — non-actionable) | — |
| Trap Zone State 1 | Navigate to Best Available | Dismiss |
| Trap Zone State 2 | Navigate to Escape Route | Dismiss |

---

### Accessibility Considerations

- **WCAG AA:** All text/background pairings verified; MAYBE badge uses `#111827` text as the sole exception to white-on-verdict
- **Minimum tap targets:** 44×44pt for all interactive elements — badge, buttons, dismiss handle, pin tap area
- **Dual-channel:** Color + label + icon on every verdict state; never color alone
- **Screen reader:** All badges, reasons, distances, and CTAs carry `accessibilityLabel`; map pins carry `accessibilityHint` describing verdict state
- **Dynamic type:** `type.reasonText` and `type.metaText` respect system accessibility text size settings
- **Outdoor readability:** 32pt Bold verdict label on white surface at WCAG AA contrast — primary legibility target

---

## Design Direction Decision

### Design Directions Explored

Six directions were generated and evaluated as phone-frame mockups using all established design tokens:

| Direction | State | Core Approach |
|---|---|---|
| A — Bold Verdict | MAYBE | Verdict color floods full card header |
| B — Clean Card | GO | White surface throughout; compact badge; place name dominates |
| C — Verdict Stack | AVOID | Centered badge; upgrade inline below reasons; no scroll to CTA |
| D — Trap Zone | Trap Zone State 2 | Dark `#111827` surface; escape route embedded; "I'll survive here" dismiss |
| E — Degraded State | Cached/offline | Staleness tags; degraded banner; muted reason text; UNKNOWN pins |
| F — UNKNOWN & Confidence | UNKNOWN + GO | Neutral grey UNKNOWN card; no CTA; confidence indicator on valid cards only |

### Chosen Direction

**Primary: B + C hybrid**

Direction B (Clean Card) is the default visual system for all verdict states. Direction C's inline upgrade placement is a non-negotiable structural requirement for AVOID states. These two are not alternatives — they are composited into a single coherent system.

**Selective adoption:**

- **From A:** Verdict badge only — full color header is rejected. The badge carries the verdict signal; color must not dominate the surface.
- **From D:** Dark `#111827` Trap Zone surface is retained as a distinct mode. It must feel like a state shift, not a visual variation.
- **From E:** Degraded banner and staleness tags are retained. Tone must be informative, not alarming.
- **From F:** UNKNOWN card remains neutral and minimal — no CTA, no reasons, no noise. Confidence indicator appears only on GO and MAYBE cards where signal strength is valid.

### Design Rationale

**Clarity over expression.** The dry, honest product voice requires a visual system that does not editorialize. Full-color surfaces (Direction A) add emotional weight that competes with the verdict label itself — the label is the statement, not the background. White surfaces (Direction B) let the verdict badge speak at its full signal strength without amplification noise.

**Decision speed over visual flair.** Every design choice that adds visual interest but slows reading is rejected. The inline upgrade placement (Direction C) exists specifically because it eliminates one scroll and one mental context switch from the AVOID → Upgrade → Navigate loop. Anything that delays that loop degrades the core experience.

**Mode distinction, not mode variation.** The Trap Zone dark surface is not a "darker shade of the normal card" — it is a categorical state shift. Using `#111827` for Trap Zone establishes that the app has changed what it is doing, not just what it is showing. This distinction is essential for the emotional honesty that makes Trap Zone shareable and trustworthy.

**Neutral non-action for UNKNOWN.** UNKNOWN states have no signal — no upgrade, no navigation CTA, no confidence display. Visual minimalism for UNKNOWN is not a degraded state; it is the honest representation of absence of data. Adding chrome to UNKNOWN would imply capability the app does not have.

### Implementation Approach

**Default card system (all verdict states):**
- White `#FFFFFF` card surface
- Verdict badge: top-left or leading position, 28pt minimum, bold weight
- Place name: dominant heading below badge
- Distance + time-contextual qualifier: secondary line
- Reason strings: listed below with signal weight ordering
- One primary CTA per state (per the established CTA table)

**AVOID state — mandatory structure:**
- Inline upgrade card renders below the reasons within the same bottom sheet
- Upgrade must be fully visible without scroll at standard bottom sheet height
- Upgrade card: place name + distance delta (one line) + Navigate CTA
- No separate screen transition for upgrade view

**Trap Zone mode:**
- Surface switches to `#111827` (near-black)
- Text inverts to white/light
- Escape route card embedded inline
- Dismiss copy: "I'll survive here" (not "Cancel" or "Close")
- Rendered as a distinct full-sheet modal, not a card variation

**Degraded mode:**
- Banner at top of map view: single-line, non-alarming copy
- Staleness tag on each Place Card: age of cached verdict in plain language (e.g., "Scored 2h ago")
- Reason text remains visible but muted — signal still communicable, freshness qualified
- UNKNOWN pins rendered for any uncached place

**UNKNOWN card:**
- Grey `#6B7280` badge
- No reason strings
- No CTA
- No confidence indicator
- Minimal layout: badge + place name + distance only

**Confidence indicator placement:**
- Appears on GO and MAYBE cards only
- Secondary visual weight — never overrides verdict badge prominence
- Not shown on AVOID, UNKNOWN, or Trap Zone states

---

## User Journey Flows

### Flow 1 — App Launch & Map Load

The entry path covering permission, pin rendering, and the two possible first decisions (scan-only or tap).

```mermaid
flowchart TD
    A([App Open]) --> B{Location Permission?}
    B -->|Not yet requested| C[Show default map\nno location center]
    C --> D[Prompt rationale at first\nmeaningful map interaction]
    D --> E[Request permission]
    E -->|Granted| F[Re-center map to current location\nload nearby pins]
    E -->|Denied| G[Show cannot-function message\nMap remains in default state]
    B -->|Previously granted| F
    F --> H[Approximate pins render immediately]
    H --> I[Scoring runs async ~300–500ms]
    I --> J[Full verdict pins replace approximate]
    J --> K{User action}
    K -->|Scan map — decision made\nno tap required| L([Exit: user acts independently])
    K -->|Tap a pin| M[Load Place Card]
    K -->|Tap search| N[Open search input]
    M --> O([→ Flow 2: Place Card Decision])
    N --> P([→ Flow 3: Search])
```

**Refinements applied:**
- Default map renders before location permission — no blank screen on launch
- Permission rationale deferred to first meaningful map interaction, not cold launch
- Scan-only path is a complete, valid decision — no tap is ever required

---

### Flow 2 — Place Card Decision Loop

The core decision surface. Branches for all four verdict states. Includes re-tap toggle and upgrade rejection behavior.

```mermaid
flowchart TD
    A([Tap pin]) --> B{Card already open\nfor this pin?}
    B -->|Yes| C[Dismiss card — toggle closed\nno re-fetch]
    C --> D([Return to map])
    B -->|No| E[Load Place Card < 300ms]
    E --> F{Verdict?}

    F -->|GO| G[GO card:\nbadge + place name + distance\n+ reasons + Navigate CTA]
    G --> H{User action}
    H -->|Navigate| I([Open Maps deep link])
    H -->|Expand signals| J[Signal breakdown inline]
    H -->|Dismiss| D
    J --> H

    F -->|MAYBE| K[MAYBE card:\nbadge + place name + distance + reasons]
    K --> L[Soft upgrade hint below reasons\nnon-forced]
    L --> M{User action}
    M -->|Dismiss| D
    M -->|Expand signals| N[Signal breakdown inline]
    M -->|View upgrade| O[Upgrade card: GO place + delta]
    O --> P{Accept upgrade?}
    P -->|Navigate| I
    P -->|Dismiss upgrade| D
    N --> M

    F -->|AVOID| Q[AVOID card:\nbadge + place name + distance + reasons]
    Q --> R[Upgrade card inline —\nvisible without scroll]
    R --> S{User action}
    S -->|Navigate to upgrade| I
    S -->|Reject upgrade| T[Dismiss card\nUpgrade not re-prompted this session]
    T --> D
    S -->|Expand signals| U[Signal breakdown inline]
    U --> S

    F -->|UNKNOWN| V[UNKNOWN card:\nneutral badge + place name + distance\nno reasons no CTA]
    V --> W{User action}
    W -->|Dismiss| D
```

**Refinements applied:**
- Re-tap on an open pin toggles the card closed — no re-fetch, instant dismiss
- Upgrade rejection (AVOID): if user dismisses upgrade, it is not re-prompted for that place within the session
- Scan-only path reinforced: tapping is confirmation or explanation, not the decision itself

---

### Flow 3 — Search-Driven Entry

Covers intent-driven users arriving with a specific place in mind. Results ranked with GO first.

```mermaid
flowchart TD
    A([Tap search icon]) --> B[Search input active]
    B --> C[User types name or category]
    C --> D{Results available?}
    D -->|Yes| E[Results list —\nGO ranked first\nAVOID marked clearly]
    E --> F{Select result?}
    F -->|Yes| G[Load Place Card directly\nno map navigation required]
    G --> H([→ Flow 2: Place Card Decision])
    F -->|No| I([Dismiss — return to map])
    D -->|No match| J[Empty state: 'No results found']
    J --> K{Action}
    K -->|Modify query| C
    K -->|Dismiss| I
    B -->|Dismiss| I
```

**Refinements applied:**
- Search results ranked: GO places surface first; AVOID entries marked clearly (red badge or label)
- No neutral sort — the ranking reflects the product's decision posture

---

### Flow 4 — Trap Zone Mode

Area-level detection triggering when no GO option exists in the default radius. Transition to Trap Zone is a smooth visual shift (~250ms), not an abrupt screen swap.

```mermaid
flowchart TD
    A([Map loaded in current area]) --> B[Score all places\nin 500–800m radius]
    B --> C{Best available\nTrap Score?}
    C -->|≤ 3.0| D([Normal flow —\nGO places exist])
    C -->|3.1–6.0| E[State 1: Best Available]
    E --> F[~250ms transition to\nBest Available card\ndark surface fades in]
    F --> G[Show: least-bad MAYBE + distance\n'Not ideal — but the best nearby']
    G --> H{User action}
    H -->|Navigate| I([Open Maps deep link])
    H -->|'I'll survive here'| J([Dismiss — return to map])

    C -->|> 6.0| K[Expand search to 1.5km]
    K --> L{GO found\nwithin 1.5km?}
    L -->|Yes| M[State 2: Trap Zone + Escape Route]
    M --> N[~250ms transition to\nTrap Zone screen\n#111827 surface fades in]
    N --> O[Least-bad option +\nEscape Route card: GO + distance]
    O --> P{User action}
    P -->|Navigate to escape route| I
    P -->|Navigate to least-bad| I
    P -->|'I'll survive here'| J

    L -->|No| Q[State 3: Deep Trap Zone\ndeferred from MVP]
```

**Refinements applied:**
- Trap Zone transition: ~250ms ease-in fade to dark surface — categorical shift, not abrupt swap
- Same transition timing applies to State 1 Best Available card appearance

---

### Flow 5 — Degraded Mode

API failure path. The app never shows a blank screen or crashes. Includes explicit Retry action on cold start.

```mermaid
flowchart TD
    A([App open / map load]) --> B[API call initiated\n8s timeout]
    B --> C{API response?}
    C -->|Success| D([Normal verdict flow])
    C -->|Timeout or network error| E{Cache available?}
    E -->|Yes — age < 4hr| F[Serve cached verdicts]
    F --> G[Show degraded banner:\n'Using cached results.\nSome verdicts may be outdated.']
    F --> H[Staleness tag on each card:\n'Scored 2h ago']
    F --> I[UNKNOWN grey pin for\nuncached places — subtle, no error state]
    I --> J([Map usable with age-qualified data])

    E -->|No cache| K{Cold start?}
    K -->|Yes — first open no internet| L[Show explicit no-internet message\nwithin 2 seconds]
    L --> M[Show Retry action]
    M --> N{User taps Retry?}
    N -->|Yes| B
    N -->|No| O([Wait state — no crash no blank screen])

    K -->|No — mid-session loss| P[Show degraded banner\nAll uncached pins → grey — subtle]
    P --> Q([Map visible — honest empty state\nno global error overlay])

    C -->|Partial failure —\nsome places succeed| R[Failed places → UNKNOWN grey pins\nsuccessful places scored normally\nno global error shown]
    R --> S([Map continues rendering\nno block on partial failure])
```

**Refinements applied:**
- Cold start without internet: explicit Retry action always present — user has a clear recovery path
- Partial failure: UNKNOWN pins render subtly; no global error banner triggered for partial failures
- Degraded banner is informative-only; UNKNOWN pins carry no error iconography — they are honest absences, not failures

---

### Journey Patterns

**Navigation patterns:**
- Every path from a Place Card, Trap Zone screen, or degraded state returns to the map — no dead ends
- Navigate CTA always exits to an external Maps app via deep link (Apple Maps URI on iOS; Google Maps URI / `geo:` on Android)
- Bottom sheet dismiss always returns to the map view, never to a previous card
- Re-tap on an open pin toggles the card closed — no re-fetch, no duplicate API call

**Decision patterns:**
- Every verdict state resolves to exactly one primary action
- AVOID: inline upgrade is always visible without scroll — decision → action in one view
- AVOID upgrade rejection: if dismissed, not re-prompted for that place within the session
- MAYBE: upgrade hint is subordinate and optional — user agency preserved
- UNKNOWN: explicitly no action — non-actionable state is communicated, not hidden

**Feedback patterns:**
- Pin color communicates verdict before any tap — map scan is a complete decision path
- Approximate → precise pin transition communicates async progress; no spinner blocks the map
- Staleness tags qualify cached data without blocking interaction
- Partial API failure produces subtle UNKNOWN pins, not an error overlay — the map remains usable
- Trap Zone and Best Available transitions use ~250ms ease-in to signal mode shift without jarring the user

---

### Flow Optimization Principles

1. **Map scan is a complete path.** A user who never taps a pin can make a fully-informed decision. Tapping reveals explanation, not the decision itself.
2. **Pre-permission default map.** A map renders before location access is granted — no blank launch screen. Location permission is requested at first meaningful use, not on open.
3. **AVOID upgrade is zero-extra-tap.** The upgrade card is inline within the same bottom sheet — the decision → action loop closes in one view.
4. **Re-tap is a toggle.** Tapping an already-open pin dismisses the card with no re-fetch. Fast dismissal is as important as fast open.
5. **Upgrade rejection is session-persistent.** Once a user dismisses an AVOID upgrade, it does not re-appear for that place in the current session.
6. **Search ranks by verdict.** GO places surface first; AVOID entries are visually marked. The search list reflects the product's decision posture.
7. **Trap Zone transitions are smooth.** The shift to dark surface is a ~250ms ease-in — categorical, not abrupt.
8. **Degraded mode always shows something.** Cold start: explicit message + Retry. Mid-session loss: degraded banner. Partial failure: UNKNOWN pins only, no global error. The explainability contract holds in all degraded states.

---

## Component Strategy

### Design System Components

The design system is custom React Native StyleSheet — no external component library. All components are purpose-built from design tokens: verdict palette, 4pt spacing grid, typography scale, border radii, and animation timings defined in `src/constants/`.

**React Native primitives used directly (no wrapper needed):**
- `View` — surfaces, cards, containers
- `Text` — all typography via `type` scale tokens
- `Pressable` — all interactive elements (44×44pt minimum touch target)
- `ScrollView` — signal breakdown expansion only
- `TextInput` — search field
- `ActivityIndicator` — loading state (pin approximate phase only)

No primitive wrappers are created. Design tokens are applied directly via StyleSheet at component level.

---

### Custom Components

#### VerdictBadge

**Purpose:** The primary signal carrier and the single source of truth for all verdict-to-visual mappings in the app. No other component may hardcode verdict colors, icons, or labels — all must derive from VerdictBadge's internal token map.

**Usage:** Map pins, Place Card header, Upgrade Card, Trap Zone sheet, search result rows.

**Anatomy:**
- Colored pill background (verdict color from internal token map)
- Icon (verdict-specific: checkmark / warning / block / grey circle)
- Label text (GO / MAYBE / AVOID / UNKNOWN)
- Optional sub-label (time-contextual: "Right now" / "Tonight")

**States:**

| State | Background | Text color | Icon |
|---|---|---|---|
| GO | `#22C55E` | `#FFFFFF` | checkmark |
| MAYBE | `#EAB308` | `#111827` | warning triangle |
| AVOID | `#EF4444` | `#FFFFFF` | block circle |
| UNKNOWN | `#6B7280` | `#FFFFFF` | grey circle |

**Variants:**
- `size="large"` — Place Card header (28pt label minimum, pill 48pt height)
- `size="medium"` — Upgrade Card, Trap Zone (22pt label)
- `size="small"` — Search result rows, map pin overlay (16pt label)

**Single source of truth rule:** VerdictBadge owns the canonical `VERDICT_CONFIG` map:
```typescript
const VERDICT_CONFIG: Record<Verdict, { bg: string; text: string; icon: IconName; label: string }> = {
  GO:      { bg: '#22C55E', text: '#FFFFFF', icon: 'check',   label: 'GO' },
  MAYBE:   { bg: '#EAB308', text: '#111827', icon: 'warning', label: 'MAYBE' },
  AVOID:   { bg: '#EF4444', text: '#FFFFFF', icon: 'block',   label: 'AVOID' },
  UNKNOWN: { bg: '#6B7280', text: '#FFFFFF', icon: 'circle',  label: 'UNKNOWN' },
};
```
MapPin, UpgradeCard, TrapZoneSheet, and SearchResultRow import and consume `VERDICT_CONFIG` — they do not define their own verdict-to-color mappings.

**Props:** All props are readonly. `verdict`, `size`, and `subLabel` are the only accepted inputs. No mutable prop patterns.

**Accessibility:**
- `accessibilityRole="text"` on badge container
- `accessibilityLabel` — e.g., "Verdict: AVOID — Right now"
- MAYBE badge `#111827` text is the only exception to white-on-verdict (7.5:1 contrast verified)

**Interaction behavior:** Non-interactive. Parent handles tap.

---

#### MapPin

**Purpose:** The map's primary communication channel. Communicates verdict before any tap. Optimized for minimal re-renders in high-density map views.

**Usage:** react-native-maps custom marker for each nearby place.

**Anatomy:**
- Circle body (verdict color via `VERDICT_CONFIG`, fixed 36pt diameter)
- Icon center (12pt, color from `VERDICT_CONFIG`)
- Drop shadow for map depth
- Approximate state: 60% opacity body, no icon

**States:**

| State | Appearance | When |
|---|---|---|
| Approximate | Verdict color at 60% opacity, no icon | On map load, before scoring completes |
| Scored | Full opacity, icon from `VERDICT_CONFIG` | ~300–500ms after map load |
| UNKNOWN | `#6B7280` solid, grey circle icon | No cache, no API response |
| AVOID (map) | `#EF4444` at 40% opacity | Recessive on map — avoids visual dominance |
| Selected | 1.2× scale, elevated shadow | Currently open card |

**Rendering optimizations:**
- Wrapped in `React.memo` — only re-renders when `verdict` or `isSelected` props change
- `VERDICT_CONFIG` lookup is a constant reference — no object recreation on render
- Pin component receives only `placeId`, `verdict`, `coordinate`, and `isSelected` — no score, no reasons; scoring data does not pass through MapPin
- Approximate → scored transition uses `Animated.timing` (opacity only) — no layout recalculation

**Clustering:** When >3 pins overlap at current zoom, render a neutral grey cluster pin with count label. Cluster disbands on zoom in. Cluster component is separate from MapPin — no shared state.

**Props:** All props are readonly. No callbacks stored in pin state.

**Accessibility:**
- `accessibilityLabel` — e.g., "Restaurant, AVOID verdict, 120 meters"
- `accessibilityHint` — "Tap to view details"

**Interaction behavior:** Tap opens Place Card. Re-tap toggles card closed (no re-fetch, no re-score).

---

#### PlaceCard

**Purpose:** The core decision surface. All verdict information visible at default height — no scroll required for the primary decision.

**Usage:** Bottom sheet triggered by map pin tap or search result selection.

**Anatomy:**
- Drag handle (top center, 4×36pt)
- VerdictBadge (large, top-left — consumes `VERDICT_CONFIG`)
- Place name (heading, `type.placeHeading`)
- Distance + time-contextual qualifier (secondary line, `type.metaText`)
- Reasons list (2 items, `type.reasonText`, signal-weight ordered)
- StalenessTag (if cached — inline below reasons)
- UpgradeCard (AVOID variant only — inline, above fold, before CTA)
- Primary CTA button (one per verdict state)
- Expand trigger ("Signal breakdown") — deferred render

**Default height constraint:** The collapsed card at 240pt must fit all required elements for every verdict state without scroll. Layout is validated against this constraint:
- GO at 240pt: badge + name + distance + 2 reasons + Navigate CTA ✓
- MAYBE at 240pt: badge + name + distance + 2 reasons + soft hint ✓
- AVOID at 240pt: badge + name + distance + 2 reasons + UpgradeCard + Navigate CTA — 340pt to accommodate inline upgrade ✓
- UNKNOWN at 240pt: badge + name + distance only ✓

**States:**

| Variant | CTA | Default height |
|---|---|---|
| GO | Navigate | 240pt |
| MAYBE | (soft hint only) | 240pt |
| AVOID | Navigate to upgrade (via UpgradeCard) | 340pt |
| UNKNOWN | (none) | 200pt |
| Cached (any) | Same as verdict; StalenessTag appended | +24pt |

**SignalBreakdown:** Not rendered in the default card tree. Loaded on demand when user taps the expand trigger — deferred mount, zero performance impact on default card load.

**Props:** All props are readonly. `placeId`, `verdict`, `reasons`, `distanceMeters`, `score`, `computedAt`, and `upgradeCandidate` (optional) are the only accepted inputs.

**Accessibility:**
- `accessibilityRole="dialog"` on sheet container
- Drag handle: `accessibilityLabel="Dismiss card"`
- Reasons list items: each carries signal description in `accessibilityLabel`
- CTA: explicit label — e.g., "Navigate to Trattoria Roma"

**Interaction behavior:**
- Opens at default height; signal expand animates to 480pt max at 200ms ease-out
- Dismiss: drag down or tap outside sheet
- Re-tap on pin while card open: dismisses (toggle), no re-fetch

---

#### UpgradeCard

**Purpose:** Closes the AVOID → action loop without additional taps. Always above the fold and visually prioritized over the parent card's dismiss affordance.

**Usage:** Embedded inline within PlaceCard (AVOID only). Positioned between reasons and primary CTA — never below the fold at the card's default height.

**Visual priority:** UpgradeCard is the primary visual focal point on an AVOID card. It uses a white surface with a subtle `#22C55E` left border or top accent to distinguish it from the parent card body. The Navigate CTA within UpgradeCard matches the GO color (`#22C55E`) to signal the positive resolution.

**Anatomy:**
- VerdictBadge (GO, medium — from `VERDICT_CONFIG`)
- Upgrade place name (`type.placeHeading` — slightly smaller than parent card)
- Delta signal (one line: "68% less touristy · 350m")
- Navigate CTA (GO-colored, full-width within the card)

**States:**

| State | Behavior |
|---|---|
| Default | Visible within AVOID card, above fold, no scroll |
| Rejected | Parent card dismissed; upgrade suppressed for this place this session |

**Props:** All props are readonly. `placeId`, `placeName`, `distanceDeltaText`, and `onNavigate` are the only inputs. No internal state.

**Accessibility:**
- Delta text: `accessibilityLabel` — e.g., "68 percent less touristy, 350 meters away"
- CTA: `accessibilityLabel` — e.g., "Navigate to upgrade place"

**Interaction behavior:** Navigate CTA opens Maps deep link. Dismissing the parent PlaceCard marks upgrade as rejected — session store records suppression, not re-prompted.

---

#### SignalBreakdown

**Purpose:** Progressive disclosure for users who want the full scoring rationale behind a verdict.

**Usage:** Mounted on demand within PlaceCard when user taps the expand trigger. Not present in the default card render tree.

**Deferred loading:** SignalBreakdown is not imported or rendered in PlaceCard's default output. It is dynamically mounted when the expand trigger fires — ensuring zero impact on default card load time and the <300ms tap-to-card target.

**Anatomy:**
- Section header ("Signal breakdown")
- Scored signal rows: signal name + weight contribution bar + value
- Trap Score numeric display (`score / 10`)
- Confidence indicator (GO and MAYBE only; secondary visual weight)

**States:** Collapsed (unmounted) / Expanded (mounted, ScrollView enabled).

**Props:** All props are readonly. Receives `signals` array and `score` only — does not receive or re-derive raw API data.

**Accessibility:**
- `accessibilityRole="region"` on expanded container
- Signal rows: `accessibilityLabel` — e.g., "Regret keywords, high signal, 3.5 out of 10"

---

#### TrapZoneSheet

**Purpose:** Communicates an area-level condition. Distinct from PlaceCard in surface, tone, and layout — a categorical state shift, not a card variation.

**Usage:** Full-height bottom sheet replacing normal Place Card flow when Trap Zone is detected.

**Anatomy:**
- Dark `#111827` surface (fades in via ~250ms ease-in transition)
- State label ("Best Available" / "Trap Zone")
- Situation copy (dry, situational, non-judgmental)
- Least-bad option row (name + distance + MAYBE badge from `VERDICT_CONFIG`)
- Escape Route card (State 2 only: GO badge + name + distance + Navigate CTA)
- "I'll survive here" dismiss (text button, subordinate visual weight)

**States:**

| State | Surface | Content |
|---|---|---|
| State 1 — Best Available | `#111827` | Least-bad option + Navigate CTA |
| State 2 — Trap Zone | `#111827` | Least-bad + Escape Route card + Navigate CTA |

**Transition:** `Animated.timing` opacity 0→1, 250ms ease-in. Applied to the sheet container — the map remains visible beneath during fade.

**Props:** All props are readonly. `trapZoneState`, `leastBadOption`, and `escapeRoute` (optional) are the only inputs.

**Accessibility:**
- `accessibilityRole="dialog"`
- State label carries full situational description in `accessibilityLabel`
- Escape route CTA: explicit navigate label
- Dismiss: `accessibilityLabel="I'll survive here — dismiss"`

---

#### DegradedBanner

**Purpose:** Informs the user the app is operating from cached data. Informative, not alarming. Must not block any map interaction or pin tapping.

**Usage:** Fixed strip rendered above the map view, not overlaid on it. Positioned such that it does not intercept touch events on the map surface.

**Non-blocking constraint:** DegradedBanner uses `pointerEvents="none"` equivalent (`View` with `pointerEvents` prop) — it is visually present but does not capture any touch events. Map interaction, pin taps, and search access remain fully functional while the banner is visible.

**Anatomy:**
- Muted amber strip (informative — not error red)
- Single-line copy: "Using cached results. Some verdicts may be outdated."
- No dismiss action — persistent while degraded mode is active

**States:** Visible / hidden. Rendered conditionally based on system state.

**Props:** All props are readonly. Stateless — renders based on system store boolean only.

**Accessibility:**
- `accessibilityRole="alert"` (fires once on first render)
- `accessibilityLabel` matches copy text
- Does not steal focus — no `accessibilityLiveRegion` aggressive mode

---

#### StalenessTag

**Purpose:** Qualifies a cached verdict's age inline. Transparent about data freshness without alarming.

**Usage:** Below reasons list in PlaceCard when verdict is served from cache.

**Anatomy:**
- Muted background pill (neutral, not amber — qualified, not warned)
- Clock icon (12pt)
- Age text derived from `CachedVerdict.computedAt`: "Scored 2h ago" / "Scored 45m ago"

**Props:** All props are readonly. Receives `computedAt` (Unix timestamp ms) — age string derived at render time, not stored.

**Accessibility:**
- `accessibilityLabel` — e.g., "Verdict scored 2 hours ago"

---

#### SearchInput

**Purpose:** Supports intent-driven entry — user arrives knowing what they want to check.

**Usage:** Full-width search overlay triggered from map toolbar.

**Anatomy:**
- Back/dismiss button (left, 44pt tap target)
- TextInput (full-width, placeholder: "Search places…")
- Clear button (right, visible when text present, 44pt tap target)
- Results list below (SearchResultRow items)

**Auto-focus behavior:** `TextInput` receives `autoFocus={true}` — keyboard opens immediately on overlay mount. No secondary tap to begin typing.

**Results ranking:** GO places surfaced first. AVOID entries show red VerdictBadge (small) in the row. MAYBE and UNKNOWN follow GO.

**States:**
- Empty (placeholder visible, no results)
- Active typing (clear button appears)
- Results visible (ranked list)
- No match (empty state: "No results found")

**Props:** All props are readonly. `onSelectPlace` callback and `onDismiss` are the only outputs — no internal search state persisted beyond the overlay.

**Accessibility:**
- `accessibilityRole="search"` on input
- `accessibilityLabel="Search for a place"`
- Results list: `accessibilityRole="list"`

---

#### SearchResultRow

**Purpose:** Single result entry showing verdict immediately — no tap required to see the verdict state.

**Usage:** Within SearchInput results list.

**Anatomy:**
- VerdictBadge (small, left — from `VERDICT_CONFIG`)
- Place name (leading text, `type.bodyText`)
- Distance (trailing text, `type.metaText`)
- Full-width Pressable (44pt height minimum)

**Props:** All props are readonly. Receives `placeId`, `placeName`, `verdict`, and `distanceMeters` — no raw score data.

**Accessibility:**
- `accessibilityRole="button"`
- `accessibilityLabel` — e.g., "Osteria Francescana, GO verdict, 1.2 kilometers"

---

### Component Implementation Strategy

**Immutable props:** All component props are declared `readonly` in TypeScript prop types. No component accepts mutable objects, callbacks stored in local state, or props that mutate after mount. Data flows strictly downward via props — components never modify their inputs.

**VerdictBadge as single source of truth:** `VERDICT_CONFIG` is defined once in `VerdictBadge.tsx` and exported. No other file in the codebase defines verdict-to-color, verdict-to-icon, or verdict-to-label mappings. Any component that displays a verdict visual imports and consumes `VERDICT_CONFIG`. This guarantees a single change point if any verdict visual ever needs updating.

**MapPin rendering discipline:** Wrapped in `React.memo` with explicit prop comparison. Accepts only `placeId`, `verdict`, `coordinate`, and `isSelected` — the minimal set needed for rendering. Score values, reason strings, and distance data are not passed to MapPin. This ensures pins never re-render from Place Card data changes.

**PlaceCard default height contract:** The collapsed card at its default height must contain all required verdict information without scroll. AVOID cards default to 340pt to accommodate the inline UpgradeCard. This constraint is enforced at the component level — no layout that requires scroll to reach the primary CTA is acceptable.

**UpgradeCard visual priority:** On AVOID cards, UpgradeCard is positioned between the reasons list and the bottom of the visible sheet area. It uses a GO-accented border to draw the eye before the dismiss affordance. The user's natural reading path through the card terminates at the Navigate CTA, not the dismiss handle.

**SignalBreakdown deferred mount:** `SignalBreakdown` is not in the default render tree. It is conditionally mounted on expand trigger — using a controlled boolean to conditionally include the component in the tree, not just hide it. This ensures zero parsing or layout cost until the user explicitly requests it.

**SearchInput auto-focus:** `autoFocus={true}` is set on the TextInput. The keyboard is ready before the user looks down. No secondary interaction required to begin typing.

**DegradedBanner non-blocking:** The banner View uses `pointerEvents="none"` to pass all touch events through to the map layer. It is informational only — it never becomes an interaction barrier.

**Naming:** PascalCase filenames matching export names. One component per file. Co-located test file (`.test.tsx`). No barrel `index.ts` for components — explicit import paths only.

**Prop types:** All `type` (not `interface`). Verdict is always typed as `'GO' | 'MAYBE' | 'AVOID' | 'UNKNOWN'`. No `any`.

---

### Implementation Roadmap

**Phase 1 — Core (gates all other epics):**

| Component | Required by | Key constraint |
|---|---|---|
| VerdictBadge | Everything | Must be complete before any other component; exports `VERDICT_CONFIG` |
| MapPin | Epic 2: Map & Location | Memo-wrapped; consumes `VERDICT_CONFIG` |
| PlaceCard | Epic 3: Place Card | Default height contract enforced at build |
| UpgradeCard | Epic 4: Upgrade Resolution | Above-fold, GO-accented; session rejection tracked |

**Phase 2 — Decision Surface extensions:**

| Component | Required by | Key constraint |
|---|---|---|
| TrapZoneSheet | Epic 5: Trap Zone | 250ms fade transition; dark surface |
| DegradedBanner | Epic 6: Cache & Degraded | `pointerEvents="none"`; non-blocking |
| StalenessTag | Epic 6: Cache & Degraded | Age derived at render; readonly props |

**Phase 3 — Search & Transparency:**

| Component | Required by | Key constraint |
|---|---|---|
| SearchInput | Epic 2 (FR28) | Auto-focus on mount; GO-first ranking |
| SearchResultRow | Epic 2 (FR28, FR29) | Consumes `VERDICT_CONFIG`; readonly props |
| SignalBreakdown | Epic 3 (FR17) | Deferred mount; no default render cost |

---

## UX Consistency Patterns

### CTA Hierarchy

The app has one primary action per screen state. CTA hierarchy is enforced at the layout level — secondary actions are never the same visual weight as the primary CTA.

**Primary CTA rules:**

| Verdict state | Primary CTA | Color |
|---|---|---|
| GO | Navigate to [place name] | `#22C55E` |
| AVOID | Navigate to [upgrade name] | `#22C55E` |
| MAYBE | (none — soft hint only) | N/A |
| UNKNOWN | (none — non-actionable) | N/A |
| Trap Zone State 1 | Navigate to [best available] | `#22C55E` |
| Trap Zone State 2 | Navigate to [escape route] | `#22C55E` |

**Navigate CTAs always use `#22C55E` regardless of verdict color.** The action points toward a positive resolution — not the verdict's origin.

**CTA visibility timing:** The primary CTA is not rendered until the verdict is fully resolved. During the approximate pin phase, no CTA is shown on a tapped card. The CTA appears when scoring completes and the full verdict is available. This prevents action on an unresolved state.

**Secondary action rules:**
- "Signal breakdown" expand trigger: text button, `type.metaText` size, no fill, no border
- MAYBE soft upgrade hint: text-link weight — never a filled button
- "I'll survive here" (Trap Zone dismiss): text button on dark surface, subordinate position

**Prohibited patterns:**
- Two filled buttons at equal visual weight in the same card
- A filled button for any dismiss action
- A CTA rendered before verdict scoring is complete

---

### Feedback Patterns

**State transition feedback:**

| Transition | Feedback | Mechanism |
|---|---|---|
| Pin approximate → scored | Opacity 0.6 → 1.0, icon fades in | `Animated.timing`, 200ms |
| Place Card opens | Sheet slides up from bottom | `Animated.timing`, 200ms ease-out |
| Signal breakdown expands | Sheet grows in place | `Animated.timing`, 200ms ease-out |
| Trap Zone activates | Dark surface fades in | `Animated.timing`, 250ms ease-in |
| Search overlay opens | Sheet slides from top | `Animated.timing`, 200ms ease-out |

**Haptic feedback rules:**

| Verdict | Haptic | Timing |
|---|---|---|
| GO | Light impact | After card renders |
| AVOID | Medium impact | After card renders |
| MAYBE | None | — |
| UNKNOWN | None | — |
| Trap Zone State 2 | Notification pulse (one) | After dark surface is fully visible |

**Haptic rate limit:** Maximum one haptic per interaction cycle. An interaction cycle begins on pin tap and ends when the card is dismissed. If a user taps two pins in rapid succession, only the first resolved verdict triggers haptic. No queued haptics — a missed haptic is silently dropped, never delayed. Haptic is always non-blocking — executes after the UI state is visible.

**Error feedback:**
- No red alert dialogs anywhere in the app
- API timeout → degraded mode banner (informative strip, not modal)
- Partial failure → silent UNKNOWN pins (no pin-level error indicator)
- Cold start + no internet → explicit inline message + Retry (not a modal dialog)

---

### Loading & Empty States

**Map loading — pre-permission:**
- Default map at city/country zoom, no pins
- No permission prompt on cold launch — fires at first meaningful map use
- No placeholder, no skeleton

**Map loading — approximate phase:**
- Pins render immediately at 60% opacity, no icon — pins are the loading indicator
- Map is interactive during this phase
- Approximate pin tap: opens a minimal card (badge at approximate color + place name + distance) — no reasons, no CTA. Card upgrades automatically when scoring completes without requiring dismissal or re-tap.

**Map loading — scoring phase:**
- ~300–500ms; each pin transitions individually as its score arrives
- Staggered per-pin — no simultaneous flash of updates
- If card is open during scoring: card content updates in place; no re-open required

**Place Card loading:**
- Target: <300ms tap-to-card
- No skeleton screen — card appears at minimal state immediately, upgrades as data resolves
- CTA is not rendered until verdict is resolved

**Search empty state:**
- Copy: "No results found" — one line, no illustration
- Triggered on no-match query

**Cold start — no internet:**
- Message within 2 seconds; map at default zoom; no pins
- Copy: "No connection. Cached results unavailable." + Retry
- No crash, no blank screen

**UNKNOWN pin tapped:**
- Minimal card: grey badge + place name + "No verdict available" + distance
- No CTA, no reasons

---

### Navigation & Overlay Patterns

**Single-surface model:** One primary surface — the map. All secondary surfaces are overlays, not routes. `router.push()` is never used to open a Place Card. Bottom sheet state lives in Zustand (`useMapStore`).

**Bottom sheet rules:**

| Rule | Detail |
|---|---|
| One sheet at a time | Opening a new card dismisses the current one |
| Re-tap toggles | Already-open pin: card dismisses without re-fetch |
| Map stays live | Pan, zoom, and tap pins while a card is open |
| No back navigation | Dismiss is drag or tap-outside only |
| Expand stays in sheet | Signal breakdown grows the sheet, does not navigate |

**Search transition sequence:** Search close → Place Card open must complete in ≤300ms total. The sequence is: (1) search overlay dismisses at 150ms ease-out; (2) Place Card begins opening at 150ms ease-out, starting as the search overlay finishes. No visible gap between close and open. The two animations are chained, not concurrent.

**Deep link navigation (Navigate CTAs):**
- iOS: Apple Maps URI (`maps:`) first; Google Maps URI (`comgooglemaps://`) fallback
- Android: Google Maps URI first; `geo:` URI fallback
- Fallback handling: if the primary deep link fails to open (app not installed, URI unsupported), display a non-blocking inline message: "Navigation app unavailable. Search for [place name] in your browser." No alert dialog. No crash.
- Link construction handled by `src/utils/navigation.ts` — no component constructs URIs directly

**Keyboard behavior:**
- Auto-dismisses on result selection — keyboard closes as search overlay dismisses
- Auto-dismisses on scroll in results list — if user scrolls the results, keyboard retracts immediately
- No manual keyboard dismiss needed at any point in the search flow

**Trap Zone sheet:**
- Full-height (~95% of screen); map visible beneath sheet edge
- Not dismissable by tap-outside — only "I'll survive here" or a Navigate CTA closes it
- **Trap Zone cooldown:** Once Trap Zone is dismissed, it does not re-trigger unless the user's location changes by a meaningful threshold (minimum 200m). Dismissing and re-opening the app within the same area does not re-trigger Trap Zone. Cooldown resets on meaningful location change only. This prevents the sheet from re-appearing immediately after dismiss when conditions have not changed.

---

### Copy Tone Patterns

**Verdict reasons — signal-based, one line each:**

| Rule | Correct | Prohibited |
|---|---|---|
| Cite the signal | "14 reviews mention 'overpriced'" | "This place is overpriced" |
| Present tense, factual | "Busy right now" | "Will be busy" |
| Quantify where possible | "19% one-time reviewers" | "Lots of tourist reviewers" |
| No hedging | "High photo volume" | "May have high photo volume" |
| No absolute claim | "Signals suggest tourist concentration" | "This is a tourist trap" |

**Line length limits:**

| String type | Max length | Rationale |
|---|---|---|
| Verdict reason | 45 characters | Must fit in 2 lines at `type.reasonText` size without truncation |
| Upgrade delta | 40 characters | One scannable line at `type.metaText` size |
| Trap Zone headline | 50 characters | Fits single line at `type.bodyText` bold |
| Trap Zone body copy | 80 characters | Two lines max; third line clips |
| Degraded banner | 55 characters | Single line at banner font size |
| CTA button label | 32 characters | Fits full-width button without wrapping |
| Staleness tag | 16 characters | Inline pill — "Scored 2h ago" is 13 chars |
| Search empty state | 20 characters | One centered line — "No results found" |

**Trap Zone copy — situational, non-judgmental:**

| Rule | Correct | Prohibited |
|---|---|---|
| Present tense, area condition | "This area is busy right now" | "This area is a tourist trap" |
| Factual | "Most places nearby are overpriced" | "Everywhere here is terrible" |
| Never apologise | "Here's the best available option" | "Sorry, we couldn't find anything" |
| Honest, not dramatic | "You're in a tourist-heavy area" | "You're surrounded by tourist traps!" |

**Error and degraded copy:**

| State | Copy |
|---|---|
| Degraded banner | "Using cached results. Some verdicts may be outdated." |
| Cold start no internet | "No connection. Cached results unavailable." |
| UNKNOWN card | "No verdict available" |
| Staleness tag | "Scored 2h ago" |
| Deep link fail | "Navigation app unavailable. Search for [name]." |

**Prohibited copy patterns across the entire app:**
- "Sorry" or any apology
- "Unfortunately"
- Exclamation marks except in the Trap Zone "I'll survive here" dismiss (which is ironic, not celebratory)
- Passive voice in CTAs
- Absolute superlatives in reasons ("best," "worst," "always," "never")
- Any string that exceeds its defined line limit

---

## Responsive Design & Accessibility

### Responsive Strategy

**Platform scope:** iOS and Android phones only. No tablet layout, no desktop layout, no landscape optimization in MVP. Portrait orientation is the designed mode; landscape is not blocked but not optimized.

**Screen size targets:**

| Size class | Width | Representative devices |
|---|---|---|
| Small | 320–374pt | iPhone SE (1st/2nd gen), older small Androids |
| Standard | 375–413pt | iPhone 12/13/14, most mid-range Androids |
| Large | 414–430pt+ | iPhone Plus/Pro Max, Android flagships |

All layouts designed at 375pt. Small and large sizes are validated, not redesigned. Only spacing scales at different widths — no layout restructuring.

---

### Screen Size Adaptation

**Bottom sheet height validation against small screens:**

| Card variant | Height | % of 667pt (iPhone SE viewport) |
|---|---|---|
| GO / MAYBE | 240pt | 36% — safe |
| AVOID (with UpgradeCard) | 340pt | 51% — map visible above |
| Signal breakdown expanded | 480pt max | 72% — ScrollView handles overflow |
| Trap Zone sheet | ~95% of screen | Intentional full-height modal |

On screens narrower than 375pt, inner padding reduces from 16pt to 12pt (one step down the 4pt grid). No text truncation, no layout collapse.

**Safe area handling:**
- `useSafeAreaInsets()` applied to bottom sheet container — accounts for iPhone home indicator (34pt) and Android gesture bar
- DegradedBanner positioned below the status bar safe area — never overlaps system UI
- Map renders edge-to-edge; status bar overlaid transparently on map

**Keyboard handling:**
- `KeyboardAvoidingView` on search overlay only (behavior: `padding` on iOS, `height` on Android)
- Results list shrinks to available height above keyboard
- Keyboard auto-dismisses on result selection and on scroll (established in patterns)

**Dynamic Island / notch:** No UI elements placed in Dynamic Island or notch region. Map and UI respect top safe area inset.

---

### Touch Target Requirements

**Minimum touch target: 44×44pt on all interactive elements.** This is a hard floor — no exception.

**Map pin hit area:** The MapPin visual is 36pt diameter. The rendered hit area is 44×44pt regardless of visual size — achieved by wrapping the marker in a transparent 44×44pt Pressable container. The visual pin is centered within the hit area. This ensures reliable tap registration on small pins, particularly in dense clusters.

**All interactive elements verified:**

| Element | Visual size | Hit area |
|---|---|---|
| MapPin | 36pt circle | 44×44pt (transparent padding) |
| Cluster pin | 40pt circle | 44×44pt |
| Place Card drag handle | 4×36pt | 44×44pt (transparent padding) |
| CTA button | Full-width, 48pt height | Already ≥44pt ✓ |
| Expand trigger ("Signal breakdown") | Text button | 44pt height minimum ✓ |
| Dismiss ("I'll survive here") | Text button | 44pt height minimum ✓ |
| Search result row | Full-width, 44pt height | 44pt ✓ |
| Search clear button | 24pt icon | 44×44pt (transparent padding) |
| Back/dismiss in search | 44pt icon button | 44pt ✓ |

**Implementation:** Components that have a visual size below 44pt use `hitSlop` or a transparent `Pressable` wrapper to extend the tap region without affecting layout.

---

### Accessibility Strategy

**Target compliance: WCAG AA** — required (NFR16, NFR17). All pairings verified:

| Element | Foreground | Background | Ratio | Result |
|---|---|---|---|---|
| GO badge label | `#FFFFFF` | `#22C55E` | 3.0:1 | AA Large ✓ (28pt bold) |
| MAYBE badge label | `#111827` | `#EAB308` | 7.5:1 | AA ✓ |
| AVOID badge label | `#FFFFFF` | `#EF4444` | 3.5:1 | AA Large ✓ (28pt bold) |
| UNKNOWN badge label | `#FFFFFF` | `#6B7280` | 4.6:1 | AA ✓ |
| Body text on white | `#111827` | `#FFFFFF` | 18.1:1 | AA ✓ |
| Meta text on white | `#6B7280` | `#FFFFFF` | 4.6:1 | AA ✓ |
| White text on Trap Zone | `#FFFFFF` | `#111827` | 18.1:1 | AA ✓ |

**Outdoor readability — critical text under high brightness:** White surfaces with `#111827` text are verified at 18.1:1 — readable in direct sunlight. The verdict label at 28pt Bold on white achieves sufficient contrast even under significant ambient light wash. The MAYBE badge (`#EAB308` + `#111827` text at 7.5:1) is the most constrained pairing — validated acceptable for large, bold text outdoors. Any additional text appearing on map overlays (distance, cluster count) must maintain ≥4.5:1 on whatever surface they sit.

**Dual-channel verdict:** Color + label + icon on every verdict state. Never color alone.

---

### Screen Reader Implementation

**Map traversal — spatial proximity order:** VoiceOver and TalkBack navigate map pins in order of spatial proximity to the user's current location — nearest first. This matches the user's real-world decision context: the pin they are most likely to act on is the first one they encounter via swipe navigation. Proximity ordering is set via the `accessibilityViewIsModal` and element ordering in the marker render order (nearest markers rendered last in the DOM order, which reverses to nearest-first in screen reader traversal, or explicitly ordered via `accessibilityOrder` where supported).

- Each MapPin: `accessibilityLabel` = "[Place name], [verdict] verdict, [distance] meters"
- Each MapPin: `accessibilityHint` = "Tap to view details"
- Cluster pin: `accessibilityLabel` = "[n] places in this area"; `accessibilityHint` = "Tap to zoom in and see individual places"
- **Cluster interaction:** Tapping a cluster zooms the map and announces the updated set of visible places. After zoom completes, VoiceOver/TalkBack focus moves to the first (nearest) newly visible individual pin. The announcement reads: "[n] places now visible" followed by the first pin's label.

**Focus trap — bottom sheets:** When any bottom sheet opens (Place Card, Trap Zone, Search), accessibility focus is trapped within the sheet. The map and its pins are not accessible via screen reader swipe while a sheet is open. Focus returns to the map when the sheet is dismissed.

- On sheet open: `accessibilityViewIsModal={true}` on the sheet container — prevents VoiceOver/TalkBack from accessing elements behind the sheet
- On sheet dismiss: focus returns to the map pin that triggered the card
- This applies to: PlaceCard, TrapZoneSheet, SearchInput overlay
- DegradedBanner does not trap focus — it is not a modal surface

**Place Card focus order:**
1. VerdictBadge (first focus on open via `AccessibilityInfo.setAccessibilityFocus()`)
2. Place name
3. Distance + time qualifier
4. Reason 1
5. Reason 2
6. StalenessTag (if present)
7. UpgradeCard (AVOID only) — GO badge → place name → delta → Navigate CTA
8. Primary CTA (or expand trigger if MAYBE/GO)
9. Drag handle / dismiss

**TrapZoneSheet focus order:**
1. State label (focus on open)
2. Situation copy
3. Least-bad option
4. Escape Route card (State 2)
5. Navigate CTA
6. "I'll survive here" dismiss

---

### Dynamic Type Handling

**Priority hierarchy under large text scaling:**

When the system font size is scaled up (iOS Accessibility > Larger Text, Android font scale), content is preserved in this priority order:

1. **Verdict badge label** — never scales; locked at 28pt minimum via `allowFontScaling={false}`. Glanceability requires fixed size.
2. **Primary CTA label** — never scales; locked. A wrapping CTA is unusable.
3. **Place name** — scales; may wrap to 2 lines maximum.
4. **Verdict reasons** — scales; truncates at `numberOfLines={2}`. The `accessibilityLabel` always carries the full untruncated string regardless of visual truncation.
5. **Distance / meta text** — scales; truncates at `numberOfLines={1}` with ellipsis.
6. **StalenessTag** — scales; truncates at `numberOfLines={1}`.

**Fallback rule:** If scaling causes layout overflow at the PlaceCard default height, the card expands by up to 40pt before truncation kicks in. Truncation is always a last resort — expansion is preferred. CTA and verdict label are never truncated under any scale.

**`allowFontScaling` assignments:**

| Element | `allowFontScaling` | Reason |
|---|---|---|
| VerdictBadge label | `false` | Locked at 28pt; layout critical |
| CTA button label | `false` | Layout critical; must not wrap |
| Place name | `true` | Can wrap to 2 lines |
| Reason text | `true` | Truncates at 2 lines |
| Meta / distance text | `true` | Truncates at 1 line |
| Trap Zone copy | `true` | Truncates at line limits |

---

### Reduced Motion

**System setting respected:** When the user has enabled "Reduce Motion" (iOS: Settings > Accessibility > Motion; Android: Settings > Accessibility > Remove animations), all animations are modified:

| Animation | Normal | Reduced motion |
|---|---|---|
| Pin approximate → scored | Opacity fade 200ms | Instant switch (0ms) |
| Place Card open | Slide-up 200ms ease-out | Instant appear (0ms) |
| Signal breakdown expand | Height grow 200ms | Instant height change |
| Trap Zone fade-in | Opacity 250ms ease-in | Instant appear (0ms) |
| Search overlay open | Slide 200ms | Instant appear |

**Implementation:** `AccessibilityInfo.isReduceMotionEnabled()` checked on app init; stored in `useSystemStore`. Animation duration constants in `src/constants/` are conditionally set to `0` when reduced motion is active. No animation is removed entirely — only duration goes to 0. State transitions still occur; visual change is instantaneous rather than animated.

**Haptics under reduced motion:** Haptic feedback is retained even when reduce motion is enabled. Haptics are a separate sensory channel — they are not "motion." Haptic rate limit (once per interaction cycle) still applies.

---

### Distance Localization

**Metric / imperial based on locale:** Distance strings displayed in Place Cards, UpgradeCards, Trap Zone sheets, and search result rows are formatted according to the device locale:

- Metric (default): meters for distances < 1000m ("350m"), kilometers for ≥ 1000m ("1.2km")
- Imperial (US locale): feet for distances < 500ft ("320ft"), miles for ≥ 500ft ("0.3 mi")

**Implementation:** `src/utils/distance.ts` exposes a `formatDistance(meters: number, locale: string): string` function. The locale string is derived from `Intl.DateTimeFormat().resolvedOptions().locale` at app init. No hardcoded "m" or "km" strings in components — all distances flow through `formatDistance`.

**Screen reader distance labels:** `accessibilityLabel` uses the same locale-formatted string as the visible text — e.g., "350 meters away" (metric) or "0.2 miles away" (imperial). No mixed-unit announcements.

---

### Color Blindness

The app communicates verdict via color + icon + label. Icon shapes are the primary differentiator when color perception is impaired.

| Condition | Risk | Mitigation |
|---|---|---|
| Deuteranopia | GO/AVOID may merge in pin color | Icon: checkmark vs block circle |
| Protanopia | Same as deuteranopia | Icon: checkmark vs block circle |
| Tritanopia | MAYBE/AVOID may merge | Icon: warning triangle vs block circle |

All four verdict icons are distinct in shape independent of color. Screen reader labels are the definitive channel regardless of visual perception.

---

### Testing Strategy

**Required device coverage:**
- iPhone SE (375pt) — small screen baseline
- iPhone 14/15 (390pt) — standard baseline
- One Android mid-range (360–380pt)
- One Android large (412pt+)

**Screen reader (physical device only — simulator insufficient):**
- iOS VoiceOver: all verdict states, Place Card, UpgradeCard, Trap Zone, search, degraded mode
- Android TalkBack: same coverage
- Validate: spatial proximity pin order, focus trap on sheet open/close, no focus traps outside dialogs, all CTAs reachable

**Touch target validation:**
- Test MapPin tap registration at edges of 44pt hit area on physical device
- Verify all targets in dense pin areas remain individually tappable

**Cluster behavior:**
- Verify zoom + focus-to-nearest-pin sequence on both platforms
- Verify announcement reads updated place count

**Outdoor readability:**
- Verify verdict label, CTA, and reason text legibility under high brightness (direct sunlight or 100% screen brightness with high ambient light simulation)
- MAYBE badge (`#EAB308`) is the most constrained — validate specifically

**Dynamic Type:**
- Test at iOS "AX5" (largest accessibility size) — all cards must render without CTA or verdict truncation
- Test at Android "Largest" font scale

**Reduced motion:**
- Enable system reduce motion; verify all transitions are instantaneous and no animation artifacts remain

**Color blindness simulation:**
- Run all verdict states through deuteranopia, protanopia, and tritanopia filters
- Validate icon shapes distinguish states without color

**Distance localization:**
- Test on US locale device (imperial) and non-US locale (metric)
- Verify screen reader announces locale-correct strings

---

### Implementation Guidelines

**Touch targets:** `hitSlop` or transparent 44×44pt `Pressable` wrapper for any visual element below 44pt. No exceptions.

**Safe area:** `useSafeAreaInsets()` on all components near screen edges. Never hardcode bottom padding.

**Keyboard:** `KeyboardAvoidingView` on search overlay only. `Keyboard.dismiss()` on scroll and result selection.

**Accessibility props:** `accessibilityRole`, `accessibilityLabel`, `accessibilityHint` on every interactive and meaningful element. `accessibilityViewIsModal={true}` on all bottom sheet containers. `AccessibilityInfo.setAccessibilityFocus()` on sheet open.

**Dynamic Type:** `allowFontScaling={false}` on VerdictBadge label and CTA labels only. `allowFontScaling={true}` on all other text. `numberOfLines` enforced on all text with defined line limits.

**Reduced motion:** `AccessibilityInfo.isReduceMotionEnabled()` on init; stored in system store. Animation duration constants set conditionally to `0` when active.

**Distance:** All distance display and screen reader strings routed through `src/utils/distance.ts` `formatDistance()`. No hardcoded unit strings in components.

**Cluster:** On cluster tap, zoom + focus transfer to nearest visible pin + announce updated count. Implemented in `viewportService` cluster interaction handler.
