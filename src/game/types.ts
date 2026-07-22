export type PlayerId = "p1" | "p2";

export type Winner = PlayerId | "draw" | null;

export type ActionState =
  | "idle"
  | "move"
  | "jump"
  | "attack"
  | "guard"
  | "hit"
  | "down"
  | "victory";

export interface Vec2 {
  x: number;
  y: number;
}

export interface PlayerInput {
  left: boolean;
  right: boolean;
  jump: boolean;
  attack: boolean;
  guard: boolean;
}

export interface InputSnapshot {
  p1: PlayerInput;
  p2: PlayerInput;
}

export interface AttackProfile {
  offsetX: number;
  offsetY: number;
  width: number;
  height: number;
  activeStart: number;
  activeEnd: number;
  damage: number;
  knockback: number;
}

export interface MechPalette {
  base: string;
  trim: string;
  glow: string;
  cockpit: string;
  shadow: string;
}

export interface PlayerState {
  id: PlayerId;
  name: string;
  palette: MechPalette;
  health: number;
  maxHealth: number;
  position: Vec2;
  velocity: Vec2;
  width: number;
  height: number;
  facing: 1 | -1;
  action: ActionState;
  isGrounded: boolean;
  isGuarding: boolean;
  attackTimer: number;
  attackCooldown: number;
  attackConnected: boolean;
  hitstun: number;
  flashTimer: number;
  animationTime: number;
}

export interface MatchState {
  players: Record<PlayerId, PlayerState>;
  remainingTime: number;
  phase: "fighting" | "finished";
  winner: Winner;
  screenShake: number;
  message: string;
}
