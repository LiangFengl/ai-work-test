import {
  ATTACK_COOLDOWN,
  ATTACK_DURATION,
  ATTACKS,
  FLASH_DURATION,
  FLOOR_Y,
  GRAVITY,
  GUARD_DAMAGE_MULTIPLIER,
  GUARD_SPEED_MULTIPLIER,
  HITSTUN_DURATION,
  JUMP_VELOCITY,
  MATCH_DURATION,
  MAX_HEALTH,
  MOVE_SPEED,
  PLAYER_HEIGHT,
  PLAYER_NAMES,
  PLAYER_PALETTES,
  PLAYER_WIDTH,
  ROUND_END_SHAKE,
  SHAKE_ON_HIT,
  ARENA_WIDTH,
} from "@/game/config";
import type {
  ActionState,
  AttackProfile,
  InputSnapshot,
  MatchState,
  PlayerId,
  PlayerState,
  Winner,
} from "@/game/types";

const GROUND_TOP = FLOOR_Y - PLAYER_HEIGHT;

function createPlayer(id: PlayerId, x: number): PlayerState {
  return {
    id,
    name: PLAYER_NAMES[id],
    palette: PLAYER_PALETTES[id],
    health: MAX_HEALTH,
    maxHealth: MAX_HEALTH,
    position: { x, y: GROUND_TOP },
    velocity: { x: 0, y: 0 },
    width: PLAYER_WIDTH,
    height: PLAYER_HEIGHT,
    facing: id === "p1" ? 1 : -1,
    action: "idle",
    isGrounded: true,
    isGuarding: false,
    attackTimer: 0,
    attackCooldown: 0,
    attackConnected: false,
    hitstun: 0,
    flashTimer: 0,
    animationTime: 0,
  };
}

export function createInitialMatchState(): MatchState {
  return {
    players: {
      p1: createPlayer("p1", 84),
      p2: createPlayer("p2", ARENA_WIDTH - 84 - PLAYER_WIDTH),
    },
    remainingTime: MATCH_DURATION,
    phase: "fighting",
    winner: null,
    screenShake: 0,
    message: "FIGHT",
  };
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function rectsIntersect(a: { x: number; y: number; width: number; height: number }, b: { x: number; y: number; width: number; height: number }) {
  return a.x < b.x + b.width && a.x + a.width > b.x && a.y < b.y + b.height && a.y + a.height > b.y;
}

function getAttackBox(player: PlayerState, profile: AttackProfile) {
  const originX = player.facing === 1 ? player.position.x + profile.offsetX : player.position.x - profile.width + (player.width - profile.offsetX);
  return {
    x: originX,
    y: player.position.y + profile.offsetY,
    width: profile.width,
    height: profile.height,
  };
}

function getPlayerBox(player: PlayerState) {
  return {
    x: player.position.x,
    y: player.position.y,
    width: player.width,
    height: player.height,
  };
}

function setAction(player: PlayerState, movementAxis: number): ActionState {
  if (player.health <= 0) {
    return "down";
  }
  if (player.hitstun > 0) {
    return "hit";
  }
  if (player.attackTimer > 0) {
    return "attack";
  }
  if (player.isGuarding) {
    return "guard";
  }
  if (!player.isGrounded) {
    return "jump";
  }
  if (movementAxis !== 0) {
    return "move";
  }
  return "idle";
}

function applyMovement(player: PlayerState, input: InputSnapshot[PlayerId], dt: number) {
  const canAct = player.health > 0 && player.hitstun <= 0 && player.attackTimer <= 0;
  player.isGuarding = canAct && player.isGrounded && input.guard;

  if (canAct && input.attack && player.attackCooldown <= 0) {
    player.attackTimer = ATTACK_DURATION;
    player.attackCooldown = ATTACK_COOLDOWN;
    player.attackConnected = false;
  }

  const speed = player.isGuarding ? MOVE_SPEED * GUARD_SPEED_MULTIPLIER : MOVE_SPEED;
  const movementAxis = canAct ? Number(input.right) - Number(input.left) : 0;

  if (canAct && input.jump && player.isGrounded) {
    player.velocity.y = JUMP_VELOCITY;
    player.isGrounded = false;
  }

  if (player.attackTimer > 0 || player.hitstun > 0 || player.health <= 0) {
    player.velocity.x = 0;
  } else {
    player.velocity.x = movementAxis * speed;
  }

  if (!player.isGrounded) {
    player.velocity.y += GRAVITY * dt;
  }

  player.position.x += player.velocity.x * dt;
  player.position.y += player.velocity.y * dt;

  if (player.position.y >= GROUND_TOP) {
    player.position.y = GROUND_TOP;
    player.velocity.y = 0;
    player.isGrounded = true;
  }

  player.position.x = clamp(player.position.x, 10, ARENA_WIDTH - player.width - 10);
  player.action = setAction(player, movementAxis);
}

function resolveFacing(p1: PlayerState, p2: PlayerState) {
  const p1Center = p1.position.x + p1.width / 2;
  const p2Center = p2.position.x + p2.width / 2;
  if (p1Center <= p2Center) {
    p1.facing = 1;
    p2.facing = -1;
  } else {
    p1.facing = -1;
    p2.facing = 1;
  }
}

function resolveBodyOverlap(p1: PlayerState, p2: PlayerState) {
  const p1Right = p1.position.x + p1.width;
  const overlap = p1Right - p2.position.x;
  if (overlap > 0) {
    const push = overlap / 2;
    p1.position.x = clamp(p1.position.x - push, 10, ARENA_WIDTH - p1.width - 10);
    p2.position.x = clamp(p2.position.x + push, 10, ARENA_WIDTH - p2.width - 10);
  }
}

function applyAttack(attacker: PlayerState, defender: PlayerState, match: MatchState) {
  if (attacker.attackTimer <= 0 || attacker.attackConnected || attacker.health <= 0) {
    return;
  }
  const profile = ATTACKS[attacker.id];
  const elapsed = ATTACK_DURATION - attacker.attackTimer;
  const isActive = elapsed >= profile.activeStart && elapsed <= profile.activeEnd;
  if (!isActive) {
    return;
  }
  if (!rectsIntersect(getAttackBox(attacker, profile), getPlayerBox(defender))) {
    return;
  }

  attacker.attackConnected = true;
  const guarded = defender.isGuarding && defender.facing !== attacker.facing;
  const damage = guarded ? Math.ceil(profile.damage * GUARD_DAMAGE_MULTIPLIER) : profile.damage;

  defender.health = clamp(defender.health - damage, 0, defender.maxHealth);
  defender.flashTimer = FLASH_DURATION;
  defender.hitstun = guarded ? HITSTUN_DURATION * 0.5 : HITSTUN_DURATION;
  defender.velocity.x = attacker.facing * profile.knockback;
  if (!guarded) {
    defender.velocity.y = -40;
    defender.isGrounded = false;
  }
  match.screenShake = guarded ? SHAKE_ON_HIT * 0.5 : SHAKE_ON_HIT;
  match.message = guarded ? "GUARD BREAK" : "DIRECT HIT";
}

function updateTimers(player: PlayerState, dt: number) {
  player.attackTimer = Math.max(0, player.attackTimer - dt);
  player.attackCooldown = Math.max(0, player.attackCooldown - dt);
  player.hitstun = Math.max(0, player.hitstun - dt);
  player.flashTimer = Math.max(0, player.flashTimer - dt);
  player.animationTime += dt;
  if (player.attackTimer === 0) {
    player.attackConnected = false;
  }
}

export function evaluateWinner(match: MatchState): Winner {
  const { p1, p2 } = match.players;
  if (p1.health <= 0 && p2.health <= 0) {
    return "draw";
  }
  if (p1.health <= 0) {
    return "p2";
  }
  if (p2.health <= 0) {
    return "p1";
  }
  if (match.remainingTime > 0) {
    return null;
  }
  if (p1.health === p2.health) {
    return "draw";
  }
  return p1.health > p2.health ? "p1" : "p2";
}

export function stepMatch(previous: MatchState, input: InputSnapshot, dt: number): MatchState {
  const match: MatchState = {
    ...previous,
    players: {
      p1: { ...previous.players.p1, position: { ...previous.players.p1.position }, velocity: { ...previous.players.p1.velocity } },
      p2: { ...previous.players.p2, position: { ...previous.players.p2.position }, velocity: { ...previous.players.p2.velocity } },
    },
    screenShake: Math.max(0, previous.screenShake - dt * 18),
  };

  if (match.phase === "finished") {
    return match;
  }

  match.remainingTime = Math.max(0, previous.remainingTime - dt);
  updateTimers(match.players.p1, dt);
  updateTimers(match.players.p2, dt);

  applyMovement(match.players.p1, input.p1, dt);
  applyMovement(match.players.p2, input.p2, dt);
  resolveBodyOverlap(match.players.p1, match.players.p2);
  resolveFacing(match.players.p1, match.players.p2);

  applyAttack(match.players.p1, match.players.p2, match);
  applyAttack(match.players.p2, match.players.p1, match);

  const winner = evaluateWinner(match);
  if (winner) {
    match.phase = "finished";
    match.winner = winner;
    match.screenShake = ROUND_END_SHAKE;
    match.message = winner === "draw" ? "DRAW GAME" : `${match.players[winner].name} WINS`;
    match.players.p1.action = winner === "p1" ? "victory" : "down";
    match.players.p2.action = winner === "p2" ? "victory" : "down";
    return match;
  }

  match.winner = null;
  return match;
}
