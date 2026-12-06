// Screenshot scenes behind ?shot=cover|light|chest|complete. Each one sets
// the real game state to a moment a player can actually reach, so the frame
// is what a short game really looks like — no fake pixels, only the state
// the rules produce. The cover shows the whole game at a glance: painted
// scene, keeper, three hotspots, a dialogue line, two items in the strip.
import { ITEM_LOG, ITEM_KEY, ITEM_OIL } from './inventory.js';

/**
 * Set the game to the named scene. `say` shows the scene's dialogue line;
 * `setCompleteAt` stamps the ending panel's clock. Any other name is cover.
 */
export function stageShot(name, state, inventory, player, say, setCompleteAt) {
  if (name === 'light') {
    state.lampFueled = true;
    state.lampLit = true;
    player.x = 640;
    say({ speaker: '你', text: '火柴一划，油灯亮起来了——暖黄的光洒在门口，雾都退了半步。' });
    return;
  }
  if (name === 'chest') {
    state.lampFueled = true;
    state.lampLit = true;
    state.chestOpen = true;
    player.x = 742;
    say({ speaker: '你', text: '黄铜钥匙一转，锁“咔哒”弹开——箱盖里躺着一卷发黄的航海日志！' });
    return;
  }
  if (name === 'complete') {
    state.lampFueled = true;
    state.lampLit = true;
    state.chestOpen = true;
    state.logTaken = true;
    state.logGiven = true;
    state.lighthouseLit = true;
    state.done = true;
    inventory.length = 0;
    inventory.push(ITEM_KEY, ITEM_OIL);
    player.x = 1000;
    say({ speaker: '老莫', text: '灯塔亮了！孩子，今晚的船都看得见回家的路了。' });
    setCompleteAt(performance.now(), 42);
    return;
  }
  // Cover: the night as it opens, keeper mid-sentence, both starting items.
  player.x = 640;
  say({ speaker: '老莫', text: '今晚雾要来了，灯塔必须亮起来。可我的油灯干了，海箱的钥匙也不知丢哪了……' });
}
