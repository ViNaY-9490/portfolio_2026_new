import { create } from 'zustand';

export type VisualMode = 'default' | 'mono' | 'grid' | 'signal';

interface AppState {
  visualMode: VisualMode;
  setVisualMode: (mode: VisualMode) => void;
  commandPaletteOpen: boolean;
  setCommandPaletteOpen: (open: boolean) => void;
  toggleCommandPalette: () => void;
}

export const useAppStore = create<AppState>((set) => ({
  visualMode: 'default',
  setVisualMode: (mode) => set({ visualMode: mode }),
  commandPaletteOpen: false,
  setCommandPaletteOpen: (open) => set({ commandPaletteOpen: open }),
  toggleCommandPalette: () => set((state) => ({ commandPaletteOpen: !state.commandPaletteOpen })),
}));
