import { useEffect, useRef } from "react";
import { ARENA_HEIGHT, ARENA_WIDTH } from "@/game/config";
import { useGameLoop } from "@/game/engine/useGameLoop";
import { drawMatch } from "@/game/render";
import { useGameStore } from "@/store/useGameStore";
import type { InputSnapshot } from "@/game/types";

type InputController = {
  getSnapshot: () => InputSnapshot;
  clearTransient: () => void;
};

interface GameCanvasProps {
  controller: InputController;
}

export function GameCanvas({ controller }: GameCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const match = useGameStore((state) => state.match);

  useGameLoop(controller);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }
    const context = canvas.getContext("2d");
    if (!context) {
      return;
    }
    context.imageSmoothingEnabled = false;
    drawMatch(context, match);
  }, [match]);

  return (
    <div className="arena-shell">
      <canvas
        ref={canvasRef}
        className="game-canvas"
        width={ARENA_WIDTH}
        height={ARENA_HEIGHT}
        aria-label="像素机甲战斗画布"
      />
    </div>
  );
}
