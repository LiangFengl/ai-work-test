import { create } from "zustand";
import { createInitialMatchState, stepMatch } from "@/game/engine/logic";
import type { InputSnapshot, MatchState } from "@/game/types";

interface GameStore {
  match: MatchState;
  resetMatch: () => void;
  step: (input: InputSnapshot, dt: number) => void;
}

export const useGameStore = create<GameStore>((set) => ({
  match: createInitialMatchState(),
  resetMatch: () => set({ match: createInitialMatchState() }),
  step: (input, dt) =>
    set((state) => ({
      match: stepMatch(state.match, input, dt),
    })),
}));
