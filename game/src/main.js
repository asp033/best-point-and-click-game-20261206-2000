// The Lighthouse Keeper's Last Night — game loop and state machine.
// One dusk scene, one NPC who remembers, one puzzle chain:
//   oil the lamp -> light the lamp -> unlock the chest with the brass key
//   -> take the log -> give it to the keeper -> pull the lighthouse lever.
import { VIEW, WALK_Y, PLAYER_START_X, DIALOGUE, INVENTORY } from './config.js';
import { drawScene } from './scene.js';
import { drawKeeper, drawPlayer } from './characters.js';
import { activeHotspots, hotspotAt, drawHotspots, useHotspot } from './hotspots.js';
import { drawDialogue, OPENING_LINE } from './dialogue.js';
import { drawInventory, slotAt, ITEM_KEY, ITEM_OIL } from './inventory.js';
import { playSound } from './audio.js';
import { bindInput, cursorFor } from './input.js';
import { stageShot } from './shots.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
canvas.width = VIEW.width;
canvas.height = VIEW.height;

const state = {
  lampFueled: false,
  lampLit: false,
  chestOpen: false,
  logTaken: false,
  logGiven: false,
  lighthouseLit: false,
  done: false,
};

const player = {
  x: PLAYER_START_X,
  targetX: PLAYER_START_X,
  walking: false,
  facing: 1,
  hasOilCan: true,
  pendingHotspot: null,
};

const inventory = [ITEM_KEY, ITEM_OIL];
let selected = null;
let dialogue = OPENING_LINE;
let hoverHotspot = null;
let hoverSlot = null;
let tabIndex = -1;
let completeAt = 0;
let completeSeconds = null;
let startTime = performance.now();

/** Show a line in the dialogue bar. */
function say(line) {
  dialogue = line;
}

/** The player walks to x, then runs `after` when they arrive. */
function walkTo(x, after) {
  player.targetX = Math.max(60, Math.min(1220, x));
  player.facing = player.targetX >= player.x ? 1 : -1;
  player.walking = true;
  player.pendingHotspot = after;
}

/** The ending panel: the lighthouse is lit and the night is saved. */
function drawComplete(ctx, t) {
  ctx.fillStyle = 'rgba(10,10,24,0.55)';
  ctx.fillRect(0, 0, VIEW.width, VIEW.height);
  const w = 640, h = 260, x = (VIEW.width - w) / 2, y = 150;
  ctx.fillStyle = '#f2e3c2';
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = '#d9a441';
  ctx.lineWidth = 4;
  ctx.strokeRect(x, y, w, h);
  ctx.fillStyle = '#2e2118';
  ctx.textAlign = 'center';
  ctx.font = 'bold 40px serif';
  ctx.fillText('灯塔亮了！', VIEW.width / 2, y + 66);
  ctx.font = '21px serif';
  ctx.fillText('雾夜里，归航的船都看得见回家的路。', VIEW.width / 2, y + 116);
  ctx.fillText('老莫拍了拍你的肩膀：今晚，你就是守夜人。', VIEW.width / 2, y + 152);
  const seconds = completeSeconds !== null
    ? completeSeconds
    : Math.max(0, Math.round((completeAt - startTime) / 1000));
  ctx.font = '17px serif';
  ctx.fillStyle = '#7a5a3a';
  ctx.fillText(`用时 ${seconds} 秒 · 点击任意处再玩一次`, VIEW.width / 2, y + 210);
  ctx.textAlign = 'left';
}

function render(t) {
  ctx.clearRect(0, 0, VIEW.width, VIEW.height);
  drawScene(ctx, state, t);
  drawKeeper(ctx, state, t);
  drawPlayer(ctx, player, t);
  drawHotspots(ctx, state, hoverHotspot ? hoverHotspot.id : null, t);
  drawDialogue(ctx, dialogue);
  drawInventory(ctx, inventory, selected);
  if (state.done && completeAt > 0) drawComplete(ctx, t);
}

function update(dt) {
  if (player.walking) {
    const speed = 260;
    const dx = player.targetX - player.x;
    const step = Math.sign(dx) * speed * dt;
    if (Math.abs(dx) <= Math.abs(step)) {
      player.x = player.targetX;
      player.walking = false;
      const after = player.pendingHotspot;
      player.pendingHotspot = null;
      if (after) after();
    } else {
      player.x += step;
    }
  }
}

function loop(now) {
  const t = (now - startTime) / 1000;
  const dt = Math.min(0.05, (now - (loop.last || now)) / 1000);
  loop.last = now;
  update(dt);
  render(t);
  requestAnimationFrame(loop);
}

function onClick(px, py) {
  playSound('click');
  if (state.done) {
    // Restart the night from the beginning.
    Object.assign(state, { lampFueled: false, lampLit: false, chestOpen: false, logTaken: false, logGiven: false, lighthouseLit: false, done: false });
    inventory.length = 0;
    inventory.push(ITEM_KEY, ITEM_OIL);
    selected = null;
    completeAt = 0;
    completeSeconds = null;
    startTime = performance.now();
    player.x = PLAYER_START_X;
    player.targetX = PLAYER_START_X;
    say(OPENING_LINE);
    return;
  }
  // Inventory first: pick an item up, or put it back.
  const slot = slotAt(inventory, px, py);
  if (slot) {
    selected = selected === slot ? null : slot;
    playSound('talk');
    return;
  }
  // Dialogue bar: a click there just keeps the line showing.
  if (px >= DIALOGUE.x && px <= DIALOGUE.x + DIALOGUE.width && py >= DIALOGUE.y && py <= DIALOGUE.y + DIALOGUE.height) return;
  const hot = hotspotAt(state, px, py);
  if (!hot) return;
  walkTo(hot.x, () => {
    const result = useHotspot(state, hot.id, selected, inventory);
    selected = null;
    say(result.line);
    playSound(result.sound);
    if (state.done && completeAt === 0) completeAt = performance.now();
  });
}

function onHover(px, py) {
  hoverHotspot = px < 0 ? null : hotspotAt(state, px, py);
  hoverSlot = px < 0 ? null : slotAt(inventory, px, py);
  canvas.style.cursor = cursorFor(hoverHotspot, hoverSlot);
}

bindInput(canvas, {
  onClick,
  onHover,
  onTab() {
    const list = activeHotspots(state);
    if (list.length === 0) return;
    tabIndex = (tabIndex + 1) % list.length;
    const hot = list[tabIndex];
    hoverHotspot = hot;
    canvas.style.cursor = 'pointer';
    say({ speaker: '提示', text: `当前热点：${hot.label}——点一下，走过去使用它。` });
  },
  onEscape() {
    selected = null;
    hoverHotspot = null;
    if (state.done) return;
    say(OPENING_LINE);
  },
  onAdvance() {
    // Enter/Space advances nothing by itself; the game answers clicks.
  },
});

// Screenshot scenes (?shot=cover|light|chest|complete) set the state directly.
const params = new URLSearchParams(location.search);
if (params.has('shot')) {
  stageShot(params.get('shot'), state, inventory, player, say, (at, secs) => { completeAt = at; completeSeconds = secs ?? null; });
}

requestAnimationFrame(loop);
// The screenshot driver waits for this flag before capturing.
window.__shotReady = true;
// A tiny read-only snapshot for the playtest driver.
window.__game = {
  state,
  inventory,
  player,
  clickHotspot(id) {
    const hot = activeHotspots(state).find((h) => h.id === id);
    if (!hot) return false;
    onClick(hot.x, hot.y);
    return true;
  },
};
