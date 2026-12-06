// Dialogue: one line at a time in the bar above the inventory. The keeper
// remembers what you have done, so his lines change as the puzzle chain
// moves forward. Every line is original to this game.
import { DIALOGUE } from './config.js';

// The keeper's memory: what he says depends on how far the night has gone.
export function keeperLine(state) {
  if (state.lighthouseLit) return '灯塔亮了！孩子，今晚的船都看得见回家的路了。';
  if (state.logGiven) return '去吧，拉杆在灯塔脚下——用力拉，灯就会亮起来。';
  if (state.logTaken) return '这日志……是我年轻时写的航线！快，快给我看看。';
  if (state.chestOpen) return '海箱开了？里面那卷日志，是我丢了三十年的东西。';
  if (state.lampLit) return '油灯亮了，门口暖和多了。海箱的锁，就等你的钥匙了。';
  if (state.lampFueled) return '油加满了，点上它。雾一来，门口这点光就是路标。';
  return '今晚雾要来了，灯塔必须亮起来。可我的油灯干了，海箱的钥匙也不知丢哪了……';
}

export function telescopeLine(state) {
  if (state.lighthouseLit) return '从望远镜里看，灯塔的光柱正扫过海面，船影都亮了。';
  return '望远镜里：西边的雾墙正贴着海面压过来，最多一个时辰就到。';
}

export function lampLine(state) {
  if (state.lampLit) return '油灯亮着呢，暖黄的光洒在门口的石板上。';
  if (state.lampFueled) return '油加满了——点上它吧。';
  return '油灯干了，灯芯一点就灭。得先用油壶给它加油。';
}

export function chestLine(state) {
  if (state.logTaken) return '空海箱了，只剩一股咸咸的海水味。';
  if (state.chestOpen) return '箱盖开了！里面躺着一卷发黄的航海日志。';
  return '海箱上了锁，锁孔是黄铜的——得用黄铜钥匙才开得了。';
}

export function leverLine() {
  return '拉杆冰凉沉重，一拉到底，灯塔的灯就该亮了。';
}

export const OPENING_LINE = {
  speaker: '老莫',
  text: '今晚雾要来了，灯塔必须亮起来。可我的油灯干了，海箱的钥匙也不知丢哪了……',
};

/** Draw the dialogue bar: speaker name, the line, and a hint to continue. */
export function drawDialogue(ctx, line) {
  const { x, y, width, height } = DIALOGUE;
  ctx.fillStyle = 'rgba(20,16,12,0.88)';
  ctx.fillRect(x, y, width, height);
  ctx.strokeStyle = '#d9a441';
  ctx.lineWidth = 2;
  ctx.strokeRect(x, y, width, height);
  ctx.fillStyle = '#d9a441';
  ctx.font = 'bold 20px serif';
  ctx.textBaseline = 'middle';
  ctx.fillText(line.speaker, x + 18, y + 24);
  ctx.fillStyle = '#f2e3c2';
  ctx.font = '21px serif';
  wrapText(ctx, line.text, x + 110, y + 24, width - 180, 26);
  ctx.fillStyle = 'rgba(242,227,194,0.6)';
  ctx.font = '15px serif';
  ctx.fillText('点击继续', x + width - 92, y + height - 18);
}

/** Wrap a line of text inside the dialogue bar, one line high at most. */
function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
  const chars = [...text];
  let line = '';
  let cy = y;
  for (const ch of chars) {
    if (ctx.measureText(line + ch).width > maxWidth && line !== '') {
      ctx.fillText(line, x, cy);
      line = ch;
      cy += lineHeight;
    } else {
      line += ch;
    }
  }
  ctx.fillText(line, x, cy);
}
