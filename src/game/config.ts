import type { AttackProfile, MechPalette, PlayerId } from "@/game/types";

export const ARENA_WIDTH = 384;
export const ARENA_HEIGHT = 216;
export const FLOOR_HEIGHT = 38;
export const FLOOR_Y = ARENA_HEIGHT - FLOOR_HEIGHT;

export const MATCH_DURATION = 60;
export const MAX_HEALTH = 100;
export const MOVE_SPEED = 92;
export const GUARD_SPEED_MULTIPLIER = 0.42;
export const JUMP_VELOCITY = -190;
export const GRAVITY = 520;
export const ATTACK_DURATION = 0.42;
export const ATTACK_COOLDOWN = 0.52;
export const HITSTUN_DURATION = 0.22;
export const FLASH_DURATION = 0.12;
export const GUARD_DAMAGE_MULTIPLIER = 0.35;
export const SHAKE_ON_HIT = 5;
export const ROUND_END_SHAKE = 8;
export const PLAYER_WIDTH = 26;
export const PLAYER_HEIGHT = 54;

export const ATTACKS: Record<PlayerId, AttackProfile> = {
  p1: {
    offsetX: 18,
    offsetY: 12,
    width: 28,
    height: 18,
    activeStart: 0.12,
    activeEnd: 0.26,
    damage: 14,
    knockback: 64,
  },
  p2: {
    offsetX: 16,
    offsetY: 10,
    width: 26,
    height: 20,
    activeStart: 0.1,
    activeEnd: 0.24,
    damage: 12,
    knockback: 58,
  },
};

export const PLAYER_PALETTES: Record<PlayerId, MechPalette> = {
  p1: {
    base: "#c44c45",
    trim: "#f8d36d",
    glow: "#ff8a65",
    cockpit: "#ffe5a8",
    shadow: "#5a1e2b",
  },
  p2: {
    base: "#49b7c9",
    trim: "#8df2f3",
    glow: "#7cf8ff",
    cockpit: "#d1f8ff",
    shadow: "#123e52",
  },
};

export const PLAYER_NAMES: Record<PlayerId, string> = {
  p1: "赤焰重虎机",
  p2: "苍穹突击机",
};

export const KEYMAP = {
  p1: {
    left: "KeyA",
    right: "KeyD",
    jump: "KeyW",
    attack: "KeyF",
    guard: "KeyG",
  },
  p2: {
    left: "ArrowLeft",
    right: "ArrowRight",
    jump: "ArrowUp",
    attack: "KeyK",
    guard: "KeyL",
  },
} as const;

export const CONTROL_GUIDE = {
  p1: [
    ["移动", "A / D"],
    ["跳跃", "W"],
    ["攻击", "F"],
    ["防御", "G"],
  ],
  p2: [
    ["移动", "← / →"],
    ["跳跃", "↑"],
    ["攻击", "K"],
    ["防御", "L"],
  ],
} as const;
