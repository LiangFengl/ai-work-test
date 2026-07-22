import { RotateCcw, Trophy } from "lucide-react";
import type { MatchState } from "@/game/types";

interface ResultOverlayProps {
  match: MatchState;
  onRestart: () => void;
}

export function ResultOverlay({ match, onRestart }: ResultOverlayProps) {
  if (match.phase !== "finished") {
    return null;
  }

  const title = match.winner === "draw" ? "平局" : match.message;
  const subtitle =
    match.winner === "draw"
      ? "双方同时耗尽火力，重新校准后再战。"
      : "反应速度、站位与防御时机共同决定了这场胜负。";

  return (
    <div className="result-overlay" role="dialog" aria-modal="true">
      <div className="result-card">
        <div className="result-icon">
          <Trophy size={28} />
        </div>
        <h2>{title}</h2>
        <p>{subtitle}</p>
        <button type="button" className="pixel-button" onClick={onRestart}>
          <RotateCcw size={16} />
          重新开始
        </button>
        <span className="result-tip">也可以按下 R 键立刻开始下一局</span>
      </div>
    </div>
  );
}
