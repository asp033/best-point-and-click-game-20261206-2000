// Paints the whole dusk scene on the canvas: sky, sea, cliff, lighthouse,
// cottage, telescope, lamp and chest. Everything is drawn with canvas paths,
// no images. `state` carries the puzzle flags and the animation clock.
import { VIEW, HORIZON_Y, SEA_BOTTOM, GROUND_TOP, PALETTE as P } from './config.js';

function sky(ctx, t) {
  const g = ctx.createLinearGradient(0, 0, 0, HORIZON_Y);
  g.addColorStop(0, P.skyTop);
  g.addColorStop(0.55, P.skyMid);
  g.addColorStop(1, P.skyLow);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, VIEW.width, HORIZON_Y);
  // Low sun, half sunk, with a soft halo.
  const sunX = 246, sunY = 356;
  const halo = ctx.createRadialGradient(sunX, sunY, 8, sunX, sunY, 150);
  halo.addColorStop(0, 'rgba(255,157,92,0.85)');
  halo.addColorStop(1, 'rgba(255,157,92,0)');
  ctx.fillStyle = halo;
  ctx.fillRect(sunX - 160, sunY - 160, 320, 320);
  ctx.fillStyle = P.sunCore;
  ctx.beginPath();
  ctx.arc(sunX, sunY, 44, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = P.skyLow;
  ctx.fillRect(sunX - 46, sunY + 6, 92, 44);
  // A few slow clouds, pink at the edges.
  ctx.fillStyle = 'rgba(240,170,140,0.55)';
  for (const [cx, cy, w] of [[700, 96, 220], [980, 150, 180], [420, 60, 150]]) {
    ctx.beginPath();
    ctx.ellipse(cx + Math.sin(t * 0.05 + cx) * 8, cy, w / 2, 16, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  // Early stars pricking through at the top.
  ctx.fillStyle = 'rgba(255,255,240,0.8)';
  for (let i = 0; i < 26; i += 1) {
    const x = (i * 173 + 41) % VIEW.width;
    const y = (i * 67 + 13) % 120;
    const tw = 0.4 + 0.6 * Math.abs(Math.sin(t * 0.8 + i));
    ctx.globalAlpha = tw * (y < 90 ? 0.9 : 0.3);
    ctx.fillRect(x, y, 2, 2);
  }
  ctx.globalAlpha = 1;
}

function sea(ctx, t) {
  const g = ctx.createLinearGradient(0, HORIZON_Y, 0, SEA_BOTTOM);
  g.addColorStop(0, P.seaShallow);
  g.addColorStop(1, P.seaDeep);
  ctx.fillStyle = g;
  ctx.fillRect(0, HORIZON_Y, VIEW.width, SEA_BOTTOM - HORIZON_Y);
  // Sun road: a glittering path on the water under the sun.
  ctx.fillStyle = 'rgba(255,190,110,0.35)';
  for (let i = 0; i < 7; i += 1) {
    const y = HORIZON_Y + 12 + i * 15;
    const w = 60 + i * 26 + Math.sin(t * 1.3 + i * 2) * 10;
    ctx.fillRect(246 - w / 2, y, w, 3);
  }
  // Rolling wave lines.
  ctx.strokeStyle = 'rgba(190,220,240,0.35)';
  ctx.lineWidth = 2;
  for (let row = 0; row < 4; row += 1) {
    const y = HORIZON_Y + 26 + row * 26;
    ctx.beginPath();
    for (let x = 0; x <= VIEW.width; x += 16) {
      const yy = y + Math.sin(x * 0.02 + t * 1.1 + row * 1.7) * 3;
      if (x === 0) ctx.moveTo(x, yy); else ctx.lineTo(x, yy);
    }
    ctx.stroke();
  }
  // A distant fishing boat, heading home before the fog.
  ctx.fillStyle = '#141c2e';
  ctx.beginPath();
  ctx.moveTo(820, 428); ctx.lineTo(880, 428); ctx.lineTo(868, 442); ctx.lineTo(832, 442);
  ctx.closePath(); ctx.fill();
  ctx.fillRect(848, 400, 4, 28);
  ctx.beginPath();
  ctx.moveTo(852, 402); ctx.lineTo(878, 424); ctx.lineTo(852, 424);
  ctx.closePath(); ctx.fill();
}

function ground(ctx) {
  const g = ctx.createLinearGradient(0, GROUND_TOP, 0, VIEW.height);
  g.addColorStop(0, P.cliffFar);
  g.addColorStop(1, P.cliffNear);
  ctx.fillStyle = g;
  ctx.fillRect(0, GROUND_TOP, VIEW.width, VIEW.height - GROUND_TOP);
  // Cliff edge falling to the sea on the left.
  ctx.fillStyle = '#24301e';
  ctx.beginPath();
  ctx.moveTo(0, GROUND_TOP); ctx.lineTo(150, GROUND_TOP);
  ctx.lineTo(96, 600); ctx.lineTo(0, 640);
  ctx.closePath(); ctx.fill();
  // Footpath of worn stones from the cottage door to the lighthouse.
  ctx.fillStyle = P.pathStone;
  for (let i = 0; i < 14; i += 1) {
    const x = 560 + i * 40;
    const y = 500 + Math.sin(i * 0.8) * 4;
    ctx.beginPath();
    ctx.ellipse(x, y, 16, 6, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  // Tufts of grass and a few wildflowers.
  ctx.strokeStyle = '#5a7040';
  ctx.lineWidth = 2;
  for (let i = 0; i < 40; i += 1) {
    const x = (i * 97 + 30) % 1240 + 20;
    const y = 528 + ((i * 53) % 90);
    ctx.beginPath();
    ctx.moveTo(x, y); ctx.lineTo(x - 3, y - 9); ctx.moveTo(x, y); ctx.lineTo(x + 3, y - 8);
    ctx.stroke();
  }
  ctx.fillStyle = '#c98a9a';
  for (const [x, y] of [[90, 560], [330, 540], [980, 560], [1200, 545]]) {
    ctx.beginPath(); ctx.arc(x, y, 3, 0, Math.PI * 2); ctx.fill();
  }
  // Two wind-bent pines on the left.
  for (const [tx, ty, s] of [[96, 470, 1], [300, 486, 0.8]]) {
    ctx.fillStyle = '#3a2c1e';
    ctx.fillRect(tx - 3 * s, ty, 6 * s, 44 * s);
    ctx.fillStyle = '#2c4a2e';
    for (let k = 0; k < 3; k += 1) {
      ctx.beginPath();
      ctx.moveTo(tx - 34 * s + k * 8, ty - k * 22 * s);
      ctx.lineTo(tx + 4 * s, ty - 34 * s - k * 22 * s);
      ctx.lineTo(tx + 42 * s - k * 8, ty - k * 22 * s);
      ctx.closePath(); ctx.fill();
    }
  }
}

function lighthouse(ctx, state, t) {
  const baseX = 1030, baseW = 130, topY = 118, baseY = 560;
  // Rocks at its foot.
  ctx.fillStyle = '#4a4a52';
  for (const [rx, ry, rw, rh] of [[1010, 540, 60, 26], [1080, 548, 70, 22], [1150, 542, 56, 24]]) {
    ctx.beginPath(); ctx.ellipse(rx, ry, rw / 2, rh / 2, 0, 0, Math.PI * 2); ctx.fill();
  }
  // Tapered tower with red bands.
  ctx.fillStyle = P.lighthouseWhite;
  ctx.beginPath();
  ctx.moveTo(baseX, baseY); ctx.lineTo(baseX + 18, topY + 66);
  ctx.lineTo(baseX + baseW - 18, topY + 66); ctx.lineTo(baseX + baseW, baseY);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = P.lighthouseRed;
  for (const [by, bh] of [[330, 46], [440, 46]]) {
    const wTop = baseW - (by - topY) * 0.16;
    ctx.beginPath();
    ctx.moveTo(baseX + (baseW - wTop) / 2, by);
    ctx.lineTo(baseX + (baseW + wTop) / 2, by);
    ctx.lineTo(baseX + (baseW + wTop) / 2 + 4, by + bh);
    ctx.lineTo(baseX + (baseW - wTop) / 2 - 4, by + bh);
    ctx.closePath(); ctx.fill();
  }
  // Gallery and lamp room.
  ctx.fillStyle = '#2e2a26';
  ctx.fillRect(baseX + 8, topY + 46, baseW - 16, 20);
  const lampGlow = state.lighthouseLit ? P.lampGlow : '#3a3f4a';
  ctx.fillStyle = lampGlow;
  ctx.fillRect(baseX + 34, topY + 12, baseW - 68, 34);
  ctx.strokeStyle = '#2e2a26';
  ctx.lineWidth = 3;
  ctx.strokeRect(baseX + 34, topY + 12, baseW - 68, 34);
  ctx.beginPath();
  ctx.moveTo(baseX + 26, topY + 12); ctx.lineTo(baseX + baseW / 2, topY - 12); ctx.lineTo(baseX + baseW - 26, topY + 12);
  ctx.closePath();
  ctx.fillStyle = P.lighthouseRed; ctx.fill();
  // The great beam, sweeping slowly once the lamp is lit.
  if (state.lighthouseLit) {
    const lampX = baseX + baseW / 2, lampY = topY + 29;
    const angle = -0.5 + Math.sin(t * 0.45) * 0.42;
    ctx.save();
    ctx.translate(lampX, lampY);
    ctx.rotate(angle);
    const beam = ctx.createLinearGradient(0, 0, 620, 0);
    beam.addColorStop(0, 'rgba(255,233,168,0.55)');
    beam.addColorStop(1, 'rgba(255,233,168,0)');
    ctx.fillStyle = beam;
    ctx.beginPath();
    ctx.moveTo(0, -8); ctx.lineTo(620, -64); ctx.lineTo(620, 64); ctx.lineTo(0, 8);
    ctx.closePath(); ctx.fill();
    ctx.restore();
    const glow = ctx.createRadialGradient(lampX, lampY, 4, lampX, lampY, 90);
    glow.addColorStop(0, 'rgba(255,220,130,0.9)');
    glow.addColorStop(1, 'rgba(255,220,130,0)');
    ctx.fillStyle = glow;
    ctx.fillRect(lampX - 90, lampY - 90, 180, 180);
  }
  // The pull lever at the tower's foot, glowing once it matters.
  if (!state.lighthouseLit && state.logGiven) {
    const pulse = 0.5 + 0.5 * Math.sin(t * 4);
    ctx.strokeStyle = `rgba(255,202,106,${0.5 + pulse * 0.5})`;
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(1092, 528, 26 + pulse * 5, 0, Math.PI * 2); ctx.stroke();
  }
  ctx.fillStyle = '#6a4a2a';
  ctx.fillRect(1084, 512, 8, 34);
  ctx.fillStyle = '#d9a441';
  ctx.beginPath(); ctx.arc(1088, 508, 7, 0, Math.PI * 2); ctx.fill();
}

function cottage(ctx, state, t) {
  const x = 380, y = 380, w = 270, h = 150;
  // Walls and roof.
  ctx.fillStyle = P.cottageWall;
  ctx.fillRect(x, y, w, h);
  ctx.fillStyle = P.cottageRoof;
  ctx.beginPath();
  ctx.moveTo(x - 18, y); ctx.lineTo(x + w / 2, y - 84); ctx.lineTo(x + w + 18, y); ctx.closePath(); ctx.fill();
  // Chimney with drifting smoke.
  ctx.fillStyle = '#8a7a6a';
  ctx.fillRect(x + w - 52, y - 96, 26, 52);
  ctx.fillStyle = 'rgba(220,220,220,0.5)';
  for (let i = 0; i < 4; i += 1) {
    const age = (t * 0.4 + i * 0.25) % 1;
    ctx.globalAlpha = 0.5 * (1 - age);
    ctx.beginPath();
    ctx.arc(x + w - 39 + age * 26, y - 104 - age * 54, 6 + age * 12, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  // Door, warm window, and the hanging oil lamp.
  ctx.fillStyle = P.cottageDoor;
  ctx.fillRect(x + 96, y + 62, 52, 88);
  ctx.fillStyle = '#d9a441';
  ctx.beginPath(); ctx.arc(x + 138, y + 108, 4, 0, Math.PI * 2); ctx.fill();
  const windowLit = state.lampLit || state.lighthouseLit;
  ctx.fillStyle = windowLit ? '#ffd98a' : '#3a3f52';
  ctx.fillRect(x + 176, y + 34, 56, 48);
  ctx.strokeStyle = '#5d3a24'; ctx.lineWidth = 3;
  ctx.strokeRect(x + 176, y + 34, 56, 48);
  ctx.beginPath(); ctx.moveTo(x + 204, y + 34); ctx.lineTo(x + 204, y + 82); ctx.moveTo(x + 176, y + 58); ctx.lineTo(x + 232, y + 58); ctx.stroke();
  if (windowLit) {
    const glow = ctx.createRadialGradient(x + 204, y + 58, 4, x + 204, y + 58, 70);
    glow.addColorStop(0, 'rgba(255,210,120,0.5)');
    glow.addColorStop(1, 'rgba(255,210,120,0)');
    ctx.fillStyle = glow;
    ctx.fillRect(x + 134, y - 12, 140, 140);
  }
  // The oil lamp hangs on a bracket beside the door.
  ctx.strokeStyle = '#2e2a26'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(x + 232, y + 30); ctx.lineTo(x + 252, y + 8); ctx.stroke();
  ctx.fillStyle = '#2e2a26';
  ctx.fillRect(612 - 2, 372, 4, 12);
  ctx.fillStyle = '#8a6a2a';
  ctx.beginPath(); ctx.moveTo(598, 384); ctx.lineTo(626, 384); ctx.lineTo(620, 414); ctx.lineTo(604, 414); ctx.closePath(); ctx.fill();
  ctx.fillStyle = state.lampLit ? '#ffe9a8' : '#5a4a2a';
  ctx.fillRect(604, 390, 16, 18);
  if (state.lampLit) {
    const glow = ctx.createRadialGradient(612, 398, 4, 612, 398, 64);
    glow.addColorStop(0, 'rgba(255,202,106,0.75)');
    glow.addColorStop(1, 'rgba(255,202,106,0)');
    ctx.fillStyle = glow;
    ctx.fillRect(548, 334, 128, 128);
  }
}

function telescope(ctx) {
  // Brass telescope on a wooden tripod, pointing at the foggy west.
  ctx.strokeStyle = '#5d3a24'; ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(168, 470); ctx.lineTo(146, 522);
  ctx.moveTo(168, 470); ctx.lineTo(190, 522);
  ctx.moveTo(168, 470); ctx.lineTo(168, 524);
  ctx.stroke();
  ctx.save();
  ctx.translate(168, 452); ctx.rotate(-0.5);
  ctx.fillStyle = '#b98a3a';
  ctx.fillRect(-52, -9, 96, 18);
  ctx.fillStyle = '#8a6a2a';
  ctx.fillRect(38, -12, 18, 24);
  ctx.fillStyle = '#2e4a6a';
  ctx.beginPath(); ctx.arc(-54, 0, 8, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

function chest(ctx, state) {
  const x = 700, y = 486, w = 84, h = 52;
  ctx.fillStyle = '#6a4426';
  ctx.fillRect(x, y, w, h);
  ctx.fillStyle = '#54341c';
  ctx.fillRect(x, y, w, 10);
  ctx.fillStyle = '#d9a441';
  ctx.fillRect(x + 8, y, 8, h);
  ctx.fillRect(x + w - 16, y, 8, h);
  // Lid: shut, or thrown open once the key turns.
  if (state.chestOpen) {
    ctx.save();
    ctx.translate(x, y); ctx.rotate(-1.9);
    ctx.fillStyle = '#7a4f2c';
    ctx.fillRect(0, -14, w, 14);
    ctx.restore();
    // The rolled log waits inside.
    if (!state.logTaken) {
      ctx.fillStyle = '#f2e3c2';
      ctx.fillRect(x + 22, y + 8, 40, 14);
      ctx.strokeStyle = '#a03a2c'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(x + 26, y + 15); ctx.lineTo(x + 58, y + 15); ctx.stroke();
    }
  } else {
    ctx.fillStyle = '#7a4f2c';
    ctx.beginPath();
    ctx.ellipse(x + w / 2, y, w / 2, 14, 0, Math.PI, 0);
    ctx.fill();
    ctx.fillStyle = '#d9a441';
    ctx.fillRect(x + w / 2 - 7, y - 4, 14, 16);
    ctx.fillStyle = '#2e2a26';
    ctx.beginPath(); ctx.arc(x + w / 2, y + 6, 4, 0, Math.PI * 2); ctx.fill();
  }
}

/** Draw the whole scene for the current state and clock time `t` (seconds). */
export function drawScene(ctx, state, t) {
  sky(ctx, t);
  sea(ctx, t);
  ground(ctx);
  lighthouse(ctx, state, t);
  cottage(ctx, state, t);
  telescope(ctx);
  chest(ctx, state);
  // Birds crossing the dusk, far off.
  ctx.strokeStyle = 'rgba(30,30,40,0.8)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 3; i += 1) {
    const bx = ((t * 22 + i * 260) % 1400) - 60;
    const by = 120 + i * 36 + Math.sin(t + i) * 6;
    const flap = Math.sin(t * 6 + i * 2) * 4;
    ctx.beginPath();
    ctx.moveTo(bx - 8, by + flap); ctx.quadraticCurveTo(bx, by - 4, bx, by);
    ctx.quadraticCurveTo(bx, by - 4, bx + 8, by + flap);
    ctx.stroke();
  }
}
