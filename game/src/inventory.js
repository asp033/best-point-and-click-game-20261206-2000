// The inventory strip at the bottom of the screen. Items are drawn with
// canvas paths (a brass key, an oil can, a rolled log). Click a slot to
// pick an item up for use; click it again to put it back.
import { INVENTORY } from './config.js';

export const ITEM_KEY = 'key';
export const ITEM_OIL = 'oil';
export const ITEM_LOG = 'log';

const ITEM_NAMES = {
  [ITEM_KEY]: '黄铜钥匙',
  [ITEM_OIL]: '油壶',
  [ITEM_LOG]: '航海日志',
};

const SLOT = 46;
const GAP = 14;

/** Draw one item's icon, centred on (cx, cy), about 34 pixels across. */
export function drawItemIcon(ctx, id, cx, cy) {
  ctx.save();
  ctx.translate(cx, cy);
  if (id === ITEM_KEY) {
    ctx.strokeStyle = '#d9a441'; ctx.fillStyle = '#d9a441'; ctx.lineWidth = 4; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(-8, 0, 7, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-1, 0); ctx.lineTo(14, 0); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(9, 0); ctx.lineTo(9, 7); ctx.moveTo(14, 0); ctx.lineTo(14, 7); ctx.stroke();
  } else if (id === ITEM_OIL) {
    ctx.fillStyle = '#8a7a3a';
    ctx.fillRect(-12, -8, 22, 20);
    ctx.beginPath(); ctx.moveTo(10, -4); ctx.lineTo(18, -12); ctx.lineTo(18, -2); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#5a4a2a'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(-12, -8); ctx.lineTo(-6, -14); ctx.lineTo(2, -14); ctx.stroke();
    ctx.fillStyle = '#d9a441';
    ctx.fillRect(-4, -4, 8, 4);
  } else if (id === ITEM_LOG) {
    ctx.fillStyle = '#f2e3c2';
    ctx.fillRect(-14, -8, 28, 16);
    ctx.fillStyle = '#e0cda0';
    ctx.fillRect(-14, -8, 4, 16);
    ctx.fillRect(10, -8, 4, 16);
    ctx.strokeStyle = '#a03a2c'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(-6, -1); ctx.lineTo(6, -1); ctx.moveTo(-6, 5); ctx.lineTo(2, 5); ctx.stroke();
  }
  ctx.restore();
}

/** The slot rectangles for the items the player currently carries. */
export function slotRects(items) {
  return items.map((_, i) => ({
    x: INVENTORY.x + 100 + i * (SLOT + GAP),
    y: INVENTORY.y + 4,
    width: SLOT,
    height: SLOT,
  }));
}

/** Draw the inventory strip: title, slots, names, and the selected item. */
export function drawInventory(ctx, items, selectedId) {
  const { x, y, width, height } = INVENTORY;
  ctx.fillStyle = 'rgba(20,16,12,0.88)';
  ctx.fillRect(x, y, width, height);
  ctx.strokeStyle = '#d9a441';
  ctx.lineWidth = 2;
  ctx.strokeRect(x, y, width, height);
  ctx.fillStyle = '#d9a441';
  ctx.font = 'bold 17px serif';
  ctx.textBaseline = 'middle';
  ctx.fillText('物品栏', x + 16, y + height / 2);
  const rects = slotRects(items);
  items.forEach((id, i) => {
    const r = rects[i];
    const selected = id === selectedId;
    ctx.fillStyle = selected ? 'rgba(217,164,65,0.35)' : 'rgba(242,227,194,0.12)';
    ctx.fillRect(r.x, r.y, r.width, r.height);
    ctx.strokeStyle = selected ? '#ffd98a' : '#8a7a66';
    ctx.lineWidth = selected ? 3 : 1;
    ctx.strokeRect(r.x, r.y, r.width, r.height);
    drawItemIcon(ctx, id, r.x + r.width / 2, r.y + r.height / 2 - 2);
    ctx.fillStyle = '#f2e3c2';
    ctx.font = '13px serif';
    ctx.fillText(ITEM_NAMES[id], r.x + r.width / 2 - ctx.measureText(ITEM_NAMES[id]).width / 2, r.y + r.height + 11);
  });
  // Hint on the right: what to do next, in the keeper's own words.
  ctx.fillStyle = 'rgba(242,227,194,0.65)';
  ctx.font = '15px serif';
  ctx.textAlign = 'right';
  ctx.fillText('点物品选中它，再点场景里的东西来使用 · Tab 切换热点 · Esc 关闭', x + width - 16, y + height / 2);
  ctx.textAlign = 'left';
}

/** Which inventory slot, if any, holds the point (canvas pixels). */
export function slotAt(items, px, py) {
  const rects = slotRects(items);
  for (let i = 0; i < rects.length; i += 1) {
    const r = rects[i];
    if (px >= r.x && px <= r.x + r.width && py >= r.y && py <= r.y + r.height) return items[i];
  }
  return null;
}
