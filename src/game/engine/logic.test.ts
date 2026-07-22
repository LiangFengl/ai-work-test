import { describe, expect, it } from "vitest";
import { createInitialMatchState, evaluateWinner, stepMatch } from "@/game/engine/logic";
import type { InputSnapshot } from "@/game/types";

const idleInput: InputSnapshot = {
  p1: { left: false, right: false, jump: false, attack: false, guard: false },
  p2: { left: false, right: false, jump: false, attack: false, guard: false },
};

describe("stepMatch", () => {
  it("applies direct attack damage when the enemy is in range", () => {
    let match = createInitialMatchState();
    match.players.p1.position.x = 150;
    match.players.p2.position.x = 178;

    match = stepMatch(match, { ...idleInput, p1: { ...idleInput.p1, attack: true } }, 0.016);
    match = stepMatch(match, idleInput, 0.15);

    expect(match.players.p2.health).toBeLessThan(100);
    expect(match.message).toBe("DIRECT HIT");
  });

  it("reduces damage when the defender is guarding", () => {
    let match = createInitialMatchState();
    match.players.p1.position.x = 150;
    match.players.p2.position.x = 178;

    match = stepMatch(
      match,
      {
        p1: { ...idleInput.p1, attack: true },
        p2: { ...idleInput.p2, guard: true },
      },
      0.016,
    );
    match = stepMatch(match, { ...idleInput, p2: { ...idleInput.p2, guard: true } }, 0.15);

    expect(match.players.p2.health).toBe(95);
    expect(match.message).toBe("GUARD BREAK");
  });

  it("declares the healthier player the winner when time expires", () => {
    const match = createInitialMatchState();
    match.remainingTime = 0;
    match.players.p1.health = 67;
    match.players.p2.health = 33;

    expect(evaluateWinner(match)).toBe("p1");
  });
});
