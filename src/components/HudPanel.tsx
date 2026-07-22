import { Shield, Swords, TimerReset } from "lucide-react";
import type { MatchState, PlayerId } from "@/game/types";

const statusMap: Record<string, string> = {
  idle: "待机",
  move: "移动",
  jump: "跃起",
  attack: "攻击",
  guard: "防御",
  hit: "受击",
  down: "停机",
  victory: "胜利",
};

function meterWidth(value: number, max: number) {
  return `${Math.max(0, (value / max) * 100)}%`;
}

function PlayerHudCard({ match, playerId }: { match: MatchState; playerId: PlayerId }) {
  const player = match.players[playerId];
  return (
    <section className={`hud-card hud-card-${playerId}`}>
      <div className="hud-headline">
        <span className="hud-badge">{playerId === "p1" ? "P1" : "P2"}</span>
        <strong>{player.name}</strong>
      </div>
      <div className="hud-meter">
        <div className="hud-meter-fill" style={{ width: meterWidth(player.health, player.maxHealth) }} />
      </div>
      <div className="hud-meta">
        <span>
          <Swords size={14} />
          HP {player.health}
        </span>
        <span>
          <Shield size={14} />
          {statusMap[player.action]}
        </span>
      </div>
    </section>
  );
}

export function HudPanel({ match }: { match: MatchState }) {
  return (
    <div className="hud-panel">
      <PlayerHudCard match={match} playerId="p1" />
      <div className="round-chip">
        <TimerReset size={16} />
        <span>{Math.ceil(match.remainingTime)}</span>
      </div>
      <PlayerHudCard match={match} playerId="p2" />
    </div>
  );
}
