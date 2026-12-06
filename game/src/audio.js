// All sound is synthesised with WebAudio: short blips and chimes, no audio
// files. The context is created on the first user gesture, so browsers that
// block autoplay never complain; headless screenshot runs simply hear nothing.
let ctx = null;

function ensure() {
  if (ctx) return ctx;
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  } catch {
    return null;
  }
  return ctx;
}

function tone(freq, dur, type, gain, when = 0) {
  const ac = ensure();
  if (!ac) return;
  try {
    if (ac.state === 'suspended') void ac.resume();
    const osc = ac.createOscillator();
    const g = ac.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    g.gain.setValueAtTime(gain, ac.currentTime + when);
    g.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + when + dur);
    osc.connect(g);
    g.connect(ac.destination);
    osc.start(ac.currentTime + when);
    osc.stop(ac.currentTime + when + dur);
  } catch {
    // Sound is garnish; a failure here must never break the game.
  }
}

/** The named sounds the game plays: click, talk, success, failure, win. */
export function playSound(name) {
  if (name === 'click') tone(660, 0.07, 'sine', 0.12);
  else if (name === 'talk') { tone(440, 0.09, 'triangle', 0.1); tone(554, 0.09, 'triangle', 0.08, 0.09); }
  else if (name === 'look') { tone(523, 0.12, 'sine', 0.1); tone(784, 0.14, 'sine', 0.08, 0.1); }
  else if (name === 'bad') tone(180, 0.16, 'square', 0.06);
  else if (name === 'good') { tone(523, 0.12, 'sine', 0.12); tone(659, 0.12, 'sine', 0.12, 0.1); tone(784, 0.2, 'sine', 0.12, 0.2); }
  else if (name === 'win') { [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.25, 'sine', 0.12, i * 0.13)); }
  else if (name === 'step') tone(220, 0.05, 'triangle', 0.05);
}
