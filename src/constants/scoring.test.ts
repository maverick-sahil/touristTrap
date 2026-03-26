import {
  WEIGHT_REVIEW_COUNT,
  WEIGHT_PRICE_VS_RATING,
  WEIGHT_REGRET_KEYWORD,
  WEIGHT_PHOTO_COUNT,
  WEIGHT_ONE_TIME_REVIEWER,
  THRESHOLD_GO_MAX,
  THRESHOLD_MAYBE_MAX,
} from './scoring';

describe('scoring constants', () => {
  it('scoring weights sum to exactly 1.0', () => {
    const sum =
      WEIGHT_REVIEW_COUNT +
      WEIGHT_PRICE_VS_RATING +
      WEIGHT_REGRET_KEYWORD +
      WEIGHT_PHOTO_COUNT +
      WEIGHT_ONE_TIME_REVIEWER;
    expect(sum).toBe(1.0);
  });

  it('GO threshold is strictly less than MAYBE threshold', () => {
    expect(THRESHOLD_GO_MAX).toBeLessThan(THRESHOLD_MAYBE_MAX);
  });
});
