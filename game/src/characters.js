// The two people in the scene: the keeper 老莫, who stands by the cottage
// door and remembers everything you have done, and the player, a young
// lamp-lighter who walks to whatever you click. Both are drawn as simple
// silhouettes with a clear outline, so they read at a glance.
import { WALK_Y } from './config.js';

/** The keeper, idling by the door: a slow breath, a white beard, a flat cap. */
export function drawKeeper(ctx, state, t) {
  const x = 528, y = 452;
  const breathe = Math.sin(t * 1.4) * 1.5;
  // Shadow.
  ctx.fillStyle = 'rgba(0,0,0,0.3)';
  ctx.beginPath(); ctx.ellipse(x, y + 62, 26, 6, 0, 0, Math.PI * 2); ctx.fill();
  // Long coat.
  ctx.fillStyle = '#4a3a5e';
  ctx.beginPath();
  ctx.moveTo(x - 20, y + 60); ctx.lineTo(x - 14, y - 6 + breathe);
  ctx.lineTo(x + 14, y - 6 + breathe); ctx.lineTo(x + 20, y + 60);
  ctx.closePath(); ctx.fill();
  // Arms: one holds a small lantern when the lamp is lit, else rests.
  ctx.strokeStyle = '#4a3a5e'; ctx.lineWidth = 8; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x - 12, y + 6); ctx.lineTo(x - 26, y + 30); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x + 12, y + 6); ctx.lineTo(x + 24, y + 28); ctx.stroke();
  if (state.lampLit) {
    ctx.fillStyle = '#ffca6a';
    ctx.fillRect(x + 22, y + 30, 10, 14);
    ctx.strokeStyle = '#2e2a26'; ctx.lineWidth = 2;
    ctx.strokeRect(x + 22, y + 30, 10, 14);
  }
  // Head, beard and flat cap.
  ctx.fillStyle = '#e8b88a';
  ctx.beginPath(); ctx.arc(x, y - 22, 13, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#f2f2ee';
  ctx.beginPath();
  ctx.moveTo(x - 12, y - 18); ctx.lineTo(x + 12, y - 18);
  ctx.lineTo(x + 8, y + 2); ctx.lineTo(x - 8, y + 2);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#3a3a44';
  ctx.beginPath(); ctx.ellipse(x, y - 32, 15, 5, 0, Math.PI, 0); ctx.fill();
  ctx.fillRect(x - 15, y - 36, 30, 5);
  // Eyes, watching you.
  ctx.fillStyle = '#2e2118';
  ctx.fillRect(x - 6, y - 24, 2, 3);
  ctx.fillRect(x + 4, y - 24, 2, 3);
}

/** The player: a hooded lamp-lighter in a rust cloak, walking the cliff path. */
export function drawPlayer(ctx, player, t) {
  const x = player.x, y = WALK_Y;
  const walking = player.walking;
  const bob = walking ? Math.abs(Math.sin(t * 10)) * 3 : Math.sin(t * 1.6) * 1;
  const swing = walking ? Math.sin(t * 10) * 6 : 0;
  // Shadow.
  ctx.fillStyle = 'rgba(0,0,0,0.3)';
  ctx.beginPath(); ctx.ellipse(x, y + 58, 20, 5, 0, 0, Math.PI * 2); ctx.fill();
  // Legs, stepping when walking.
  ctx.strokeStyle = '#3a2a1e'; ctx.lineWidth = 6; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x - 4, y + 30); ctx.lineTo(x - 6 + swing, y + 56); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x + 4, y + 30); ctx.lineTo(x + 6 - swing, y + 56); ctx.stroke();
  // Rust cloak, flaring as they move.
  ctx.fillStyle = '#b95a2e';
  ctx.beginPath();
  ctx.moveTo(x - 10, y - 8 - bob);
  ctx.lineTo(x + 10, y - 8 - bob);
  ctx.lineTo(x + 16, y + 34 - bob);
  ctx.lineTo(x - 16, y + 34 - bob);
  ctx.closePath(); ctx.fill();
  // Hooded head, facing the way they walk.
  ctx.fillStyle = '#8a3a1e';
  ctx.beginPath(); ctx.arc(x + player.facing * 2, y - 18 - bob, 11, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#e8b88a';
  ctx.beginPath(); ctx.arc(x + player.facing * 5, y - 16 - bob, 6, 0, Math.PI * 2); ctx.fill();
  // The oil can, carried in hand once you own it.
  if (player.hasOilCan) {
    ctx.fillStyle = '#7a6a3a';
    ctx.fillRect(x - 22, y + 6 - bob, 12, 14);
    ctx.strokeStyle = '#5a4a2a'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(x - 16, y + 6 - bob); ctx.lineTo(x - 12, y - 2 - bob); ctx.stroke();
  }
}
