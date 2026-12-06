// Hotspots: the three usable things in the scene, the keeper, and the
// lighthouse lever that appears at the end. Each hotspot answers at once
// when the player reaches it: a line of dialogue, a sound, and the puzzle
// state moving forward. The chain is story-driven, never combine-everything.
import { HOTSPOTS } from './config.js';
import { ITEM_KEY, ITEM_OIL, ITEM_LOG } from './inventory.js';
import { keeperLine, telescopeLine, lampLine, chestLine, leverLine } from './dialogue.js';

/** The hotspots that exist right now: the lever only after the log is given. */
export function activeHotspots(state) {
  const list = ['telescope', 'lamp', 'chest', 'keeper'];
  if (state.logGiven && !state.lighthouseLit) list.push('lever');
  return list.map((id) => ({ id, ...HOTSPOTS[id] }));
}

/** Which hotspot, if any, the point (canvas pixels) falls inside. */
export function hotspotAt(state, px, py) {
  for (const h of activeHotspots(state)) {
    const dx = px - h.x, dy = py - h.y;
    if (dx * dx + dy * dy <= h.radius * h.radius) return h;
  }
  return null;
}

/** Draw the pulsing glow ring and floating label over every hotspot. */
export function drawHotspots(ctx, state, hoverId, t) {
  for (const h of activeHotspots(state)) {
    const pulse = 0.55 + 0.45 * Math.sin(t * 3 + h.x);
    const isHover = h.id === hoverId;
    ctx.strokeStyle = isHover ? `rgba(255,217,138,${0.9})` : `rgba(255,217,138,${0.35 + pulse * 0.3})`;
    ctx.lineWidth = isHover ? 3 : 2;
    ctx.beginPath();
    ctx.arc(h.x, h.y, h.radius + (isHover ? 4 : pulse * 4), 0, Math.PI * 2);
    ctx.stroke();
    // A small dot at the centre, so the ring reads as a thing to click.
    ctx.fillStyle = `rgba(255,217,138,${0.5 + pulse * 0.4})`;
    ctx.beginPath(); ctx.arc(h.x, h.y, 3, 0, Math.PI * 2); ctx.fill();
    if (isHover) {
      const label = h.label;
      ctx.font = 'bold 17px serif';
      const w = ctx.measureText(label).width + 20;
      ctx.fillStyle = 'rgba(20,16,12,0.9)';
      ctx.fillRect(h.x - w / 2, h.y - h.radius - 34, w, 26);
      ctx.strokeStyle = '#d9a441'; ctx.lineWidth = 1;
      ctx.strokeRect(h.x - w / 2, h.y - h.radius - 34, w, 26);
      ctx.fillStyle = '#ffd98a';
      ctx.fillText(label, h.x - w / 2 + 10, h.y - h.radius - 21);
    }
  }
}

/**
 * What happens when the player reaches a hotspot. Returns the dialogue line
 * to show, and may change the state and the inventory. `selected` is the
 * inventory item currently picked up, or null.
 */
export function useHotspot(state, id, selected, inventory) {
  const say = (speaker, text) => ({ speaker, text });
  if (id === 'telescope') {
    return { line: say('你', telescopeLine(state)), sound: 'look' };
  }
  if (id === 'keeper') {
    if (state.logTaken && !state.logGiven && inventory.includes(ITEM_LOG)) {
      state.logGiven = true;
      const i = inventory.indexOf(ITEM_LOG);
      inventory.splice(i, 1);
      return { line: say('老莫', '这日志……是我年轻时写的航线！三十年了，我以为它沉海底了。孩子，谢谢你——去拉灯塔的拉杆吧，今晚的雾就靠这盏灯了。'), sound: 'good' };
    }
    return { line: say('老莫', keeperLine(state)), sound: 'talk' };
  }
  if (id === 'lamp') {
    if (!state.lampFueled) {
      if (selected === ITEM_OIL) {
        state.lampFueled = true;
        return { line: say('你', '油壶倾斜，灯油咕嘟咕嘟灌进油灯——加满了。'), sound: 'good' };
      }
      return { line: say('你', lampLine(state)), sound: 'bad' };
    }
    if (!state.lampLit) {
      state.lampLit = true;
      return { line: say('你', '火柴一划，油灯亮起来了——暖黄的光洒在门口，雾都退了半步。'), sound: 'good' };
    }
    return { line: say('你', lampLine(state)), sound: 'talk' };
  }
  if (id === 'chest') {
    if (!state.chestOpen) {
      if (selected === ITEM_KEY) {
        state.chestOpen = true;
        return { line: say('你', '黄铜钥匙一转，锁“咔哒”弹开——箱盖里躺着一卷发黄的航海日志！'), sound: 'good' };
      }
      return { line: say('你', chestLine(state)), sound: 'bad' };
    }
    if (!state.logTaken) {
      state.logTaken = true;
      inventory.push(ITEM_LOG);
      return { line: say('你', '你拿起航海日志——纸页发黄，墨迹里画满了老莫年轻时的航线。'), sound: 'good' };
    }
    return { line: say('你', chestLine(state)), sound: 'talk' };
  }
  if (id === 'lever') {
    state.lighthouseLit = true;
    state.done = true;
    return { line: say('你', leverLine()), sound: 'win' };
  }
  return { line: say('你', '……'), sound: 'talk' };
}
