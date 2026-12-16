import { create } from 'zustand';

interface HomepageState {
  isCLI: boolean;
  setIsCLI: (isCLI: boolean) => void;
}

export const useHomepageStore = create<HomepageState>()((set) => ({
  isCLI: false,
  setIsCLI: (isCLI) => set({ isCLI }),
}));
