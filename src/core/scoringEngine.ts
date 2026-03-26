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

export function classifyVerdict(score: number): Verdict {
  if (score <= THRESHOLD_GO_MAX) return 'GO';
  if (score <= THRESHOLD_MAYBE_MAX) return 'MAYBE';
  return 'AVOID';
}

export function computeScore(signals: PlaceSignals): ScoringResult {
  const raw =
    signals.reviewCountPenalty * WEIGHT_REVIEW_COUNT +
    signals.priceVsRating      * WEIGHT_PRICE_VS_RATING +
    signals.regretKeywordRatio * WEIGHT_REGRET_KEYWORD +
    signals.photoCountPenalty  * WEIGHT_PHOTO_COUNT +
    signals.oneTimeReviewerPct * WEIGHT_ONE_TIME_REVIEWER;

  const score = Math.round(raw * 10 * 10) / 10;
  const verdict = classifyVerdict(score);

  return { score, verdict, reasons: [], confidence: undefined };
}
