export type UpgradeCandidate = {
  placeId: string;
  verdict: 'GO'; // upgrade candidates are always GO
  score: number;
  reasons: string[]; // ≥2 required — enforced at runtime in upgradeEngine
  distanceMeters: number;
  deltaScore: number; // current place score − candidate score; must be ≥ 2.0
};
