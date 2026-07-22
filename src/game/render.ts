import { ARENA_HEIGHT, ARENA_WIDTH, FLOOR_HEIGHT, FLOOR_Y } from "@/game/config";
import type { MatchState, PlayerState } from "@/game/types";

function pixel(ctx: CanvasRenderingContext2D, x: number, y: number, width: number, height: number, color: string) {
  ctx.fillStyle = color;
  ctx.fillRect(Math.round(x), Math.round(y), Math.round(width), Math.round(height));
}

function drawStars(ctx: CanvasRenderingContext2D) {
  for (let i = 0; i < 42; i += 1) {
    const x = (i * 37) % ARENA_WIDTH;
    const y = 10 + ((i * 17) % 74);
    pixel(ctx, x, y, i % 3 === 0 ? 2 : 1, 1, i % 4 === 0 ? "#f8f4c2" : "#87dbff");
  }
}

function drawBackground(ctx: CanvasRenderingContext2D) {
  const sky = ctx.createLinearGradient(0, 0, 0, FLOOR_Y);
  sky.addColorStop(0, "#090d24");
  sky.addColorStop(0.55, "#171d47");
  sky.addColorStop(1, "#28335d");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, ARENA_WIDTH, FLOOR_Y);

  drawStars(ctx);
  pixel(ctx, 286, 28, 24, 24, "#ffe381");
  pixel(ctx, 290, 32, 16, 16, "#fff8bb");

  for (let i = 0; i < 10; i += 1) {
    const x = i * 38 + (i % 2) * 6;
    const width = 22 + (i % 3) * 6;
    const height = 42 + (i % 5) * 12;
    pixel(ctx, x, FLOOR_Y - height, width, height, "#1b213f");
    pixel(ctx, x + 4, FLOOR_Y - height + 6, 3, 3, "#56f3ff");
    pixel(ctx, x + 11, FLOOR_Y - height + 14, 2, 4, "#ffd46a");
    pixel(ctx, x + width - 7, FLOOR_Y - height + 10, 3, 3, "#56f3ff");
  }

  pixel(ctx, 0, FLOOR_Y - 14, ARENA_WIDTH, 14, "rgba(86,243,255,0.08)");
  pixel(ctx, 0, FLOOR_Y, ARENA_WIDTH, FLOOR_HEIGHT, "#3f4a6f");
  pixel(ctx, 0, FLOOR_Y + 8, ARENA_WIDTH, 4, "#707aa1");
  pixel(ctx, 0, FLOOR_Y + 20, ARENA_WIDTH, 4, "#2b314d");

  for (let x = 0; x < ARENA_WIDTH; x += 24) {
    pixel(ctx, x, FLOOR_Y + 24, 12, 2, "#f5b94b");
    pixel(ctx, x + 16, FLOOR_Y + 30, 6, 2, "#9df7ff");
  }
}

function drawAttackFx(ctx: CanvasRenderingContext2D, player: PlayerState) {
  if (player.attackTimer <= 0) {
    return;
  }
  const progress = 1 - player.attackTimer / 0.42;
  if (progress < 0.28 || progress > 0.72) {
    return;
  }
  const direction = player.facing;
  const slashX = player.position.x + player.width / 2 + direction * 18;
  const slashY = player.position.y + 18;
  pixel(ctx, slashX, slashY, 16 * direction, 2, player.palette.glow);
  pixel(ctx, slashX + direction * 4, slashY - 4, 10 * direction, 2, "#ffffff");
  pixel(ctx, slashX + direction * 7, slashY + 4, 8 * direction, 2, "#ffd777");
}

function drawGuardFx(ctx: CanvasRenderingContext2D, player: PlayerState) {
  if (!player.isGuarding) {
    return;
  }
  ctx.strokeStyle = player.palette.glow;
  ctx.lineWidth = 2;
  ctx.strokeRect(player.position.x - 5, player.position.y + 6, player.width + 10, player.height - 14);
}

function drawDamageFlash(ctx: CanvasRenderingContext2D, player: PlayerState) {
  if (player.flashTimer <= 0) {
    return;
  }
  ctx.globalAlpha = 0.7;
  pixel(ctx, player.position.x - 2, player.position.y - 2, player.width + 4, player.height + 4, "#fff1cf");
  ctx.globalAlpha = 1;
}

function drawShadow(ctx: CanvasRenderingContext2D, player: PlayerState) {
  ctx.globalAlpha = 0.35;
  pixel(ctx, player.position.x + 4, FLOOR_Y - 2, player.width - 8, 4, player.palette.shadow);
  ctx.globalAlpha = 1;
}

function drawMech(ctx: CanvasRenderingContext2D, player: PlayerState) {
  const bob = player.action === "move" ? Math.sin(player.animationTime * 14) * 1.5 : Math.sin(player.animationTime * 4) * 0.8;
  const crouch = player.action === "guard" ? 4 : 0;
  const torsoY = player.position.y + 14 + bob + crouch;
  const legOffset = player.action === "move" ? Math.sin(player.animationTime * 14) * 3 : 0;
  const armOffset = player.action === "attack" ? 7 : player.action === "guard" ? -2 : Math.sin(player.animationTime * 6) * 1.5;
  const direction = player.facing;

  drawShadow(ctx, player);
  drawDamageFlash(ctx, player);

  pixel(ctx, player.position.x + 6, torsoY, 14, 18, player.palette.base);
  pixel(ctx, player.position.x + 8, torsoY + 4, 10, 8, player.palette.trim);
  pixel(ctx, player.position.x + 9, torsoY + 6, 8, 5, player.palette.cockpit);
  pixel(ctx, player.position.x + 8, player.position.y + 6 + bob, 10, 8, player.palette.base);
  pixel(ctx, player.position.x + 10, player.position.y + 8 + bob, 6, 4, player.palette.glow);

  pixel(ctx, player.position.x + 2, torsoY + 3, 5, 12, player.palette.base);
  pixel(ctx, player.position.x + 19, torsoY + 3, 5, 12, player.palette.base);
  pixel(ctx, player.position.x + 1 + direction * armOffset, torsoY + 6, 6, 4, player.palette.trim);
  pixel(ctx, player.position.x + 19 + direction * Math.max(armOffset * 0.5, -2), torsoY + 7, 6, 4, player.palette.trim);

  pixel(ctx, player.position.x + 7, player.position.y + 32, 5, 16, player.palette.base);
  pixel(ctx, player.position.x + 14, player.position.y + 32, 5, 16, player.palette.base);
  pixel(ctx, player.position.x + 6 + legOffset, player.position.y + 42, 6, 10, player.palette.trim);
  pixel(ctx, player.position.x + 14 - legOffset, player.position.y + 42, 6, 10, player.palette.trim);
  pixel(ctx, player.position.x + 5, player.position.y + 50, 8, 3, player.palette.shadow);
  pixel(ctx, player.position.x + 14, player.position.y + 50, 8, 3, player.palette.shadow);

  if (player.action === "victory") {
    pixel(ctx, player.position.x + 20, player.position.y + 4, 4, 12, player.palette.glow);
  }
  if (player.action === "down") {
    pixel(ctx, player.position.x - 4, player.position.y + 42, 34, 8, player.palette.shadow);
  }

  drawGuardFx(ctx, player);
  drawAttackFx(ctx, player);
}

function drawScanlines(ctx: CanvasRenderingContext2D) {
  ctx.globalAlpha = 0.08;
  for (let y = 0; y < ARENA_HEIGHT; y += 4) {
    pixel(ctx, 0, y, ARENA_WIDTH, 1, "#ffffff");
  }
  ctx.globalAlpha = 1;
}

function drawCenterMessage(ctx: CanvasRenderingContext2D, match: MatchState) {
  ctx.fillStyle = "rgba(8, 10, 20, 0.7)";
  ctx.fillRect(118, 18, 148, 20);
  ctx.fillStyle = "#f3df88";
  ctx.font = '10px "Press Start 2P", monospace';
  ctx.textAlign = "center";
  ctx.fillText(match.message, ARENA_WIDTH / 2, 31);
}

export function drawMatch(ctx: CanvasRenderingContext2D, match: MatchState) {
  const shakeX = match.screenShake > 0 ? (Math.random() - 0.5) * match.screenShake : 0;
  const shakeY = match.screenShake > 0 ? (Math.random() - 0.5) * match.screenShake : 0;

  ctx.save();
  ctx.clearRect(0, 0, ARENA_WIDTH, ARENA_HEIGHT);
  ctx.translate(shakeX, shakeY);
  drawBackground(ctx);
  drawMech(ctx, match.players.p1);
  drawMech(ctx, match.players.p2);
  drawScanlines(ctx);
  drawCenterMessage(ctx, match);
  ctx.restore();
}
