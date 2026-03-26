// Scoring weights — must sum to 1.0
export const WEIGHT_REVIEW_COUNT = 0.20;
export const WEIGHT_PRICE_VS_RATING = 0.25;
export const WEIGHT_REGRET_KEYWORD = 0.35;
export const WEIGHT_PHOTO_COUNT = 0.10;
export const WEIGHT_ONE_TIME_REVIEWER = 0.10;

// Verdict thresholds (score ranges 0–10)
// Boundary convention: score ≤ THRESHOLD_GO_MAX → GO; score ≤ THRESHOLD_MAYBE_MAX → MAYBE; else → AVOID
export const THRESHOLD_GO_MAX = 3; // 0–3 inclusive → GO
export const THRESHOLD_MAYBE_MAX = 6; // 4–6 inclusive → MAYBE
// 7–10 → AVOID (implicit: score > THRESHOLD_MAYBE_MAX)

// UNKNOWN: verdict withheld if fewer than this many reasons can be generated
export const MIN_REASONS_FOR_VERDICT = 2;

// Upgrade: minimum score delta to show an upgrade candidate
export const MIN_UPGRADE_DELTA = 2.0;

// Confidence thresholds (min review count)
export const CONFIDENCE_HIGH_THRESHOLD = 50;
export const CONFIDENCE_MEDIUM_THRESHOLD = 15;

// Review sample limit for regret keyword analysis
export const REVIEW_SAMPLE_LIMIT = 20;
