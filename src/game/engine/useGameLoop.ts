import { useEffect } from "react";
import type { InputSnapshot } from "@/game/types";
import { useGameStore } from "@/store/useGameStore";

type InputController = {
  getSnapshot: () => InputSnapshot;
  clearTransient: () => void;
};

export function useGameLoop(controller: InputController) {
  const step = useGameStore((state) => state.step);

  useEffect(() => {
    let frameId = 0;
    let last = performance.now();

    const loop = (timestamp: number) => {
      const delta = Math.min((timestamp - last) / 1000, 1 / 20);
      last = timestamp;

      const snapshot = controller.getSnapshot();
      step(snapshot, delta);
      controller.clearTransient();

      frameId = window.requestAnimationFrame(loop);
    };

    frameId = window.requestAnimationFrame(loop);
    return () => window.cancelAnimationFrame(frameId);
  }, [controller, step]);
}
