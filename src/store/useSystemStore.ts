// TODO: implement fully in Epic 2 Story 2.1
import { create } from 'zustand';
import type { SystemState } from '@/types/system';

type SystemStore = {
  systemState: SystemState;
  isReduceMotionEnabled: boolean;
  locale: string;
  setSystemState: (state: SystemState) => void;
  setReduceMotion: (enabled: boolean) => void;
  setLocale: (locale: string) => void;
};

export const useSystemStore = create<SystemStore>((set) => ({
  systemState: 'LOADING',
  isReduceMotionEnabled: false,
  locale: 'en-US',
  setSystemState: (systemState) => set({ systemState }),
  setReduceMotion: (isReduceMotionEnabled) => set({ isReduceMotionEnabled }),
  setLocale: (locale) => set({ locale }),
}));
