// TODO: implement fully in Epic 2 Story 2.1
import { create } from 'zustand';
import type { CachedVerdict } from '@/types/verdict';

type MapStore = {
  verdicts: Record<string, CachedVerdict>;
  loadingPlaceIds: Set<string>;
  setVerdict: (verdict: CachedVerdict) => void;
  setPlaceLoading: (placeId: string, loading: boolean) => void;
  clearCache: () => void;
};

export const useMapStore = create<MapStore>((set) => ({
  verdicts: {},
  loadingPlaceIds: new Set(),
  setVerdict: (verdict) =>
    set((state) => ({ verdicts: { ...state.verdicts, [verdict.placeId]: verdict } })),
  setPlaceLoading: (placeId, loading) =>
    set((state) => {
      const next = new Set(state.loadingPlaceIds);
      loading ? next.add(placeId) : next.delete(placeId);
      return { loadingPlaceIds: next };
    }),
  clearCache: () => set({ verdicts: {}, loadingPlaceIds: new Set() }),
}));
