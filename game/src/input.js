// Mouse and keyboard input. The canvas is letterboxed to the window, so
// every pointer position is mapped back into 1280x720 canvas pixels.
// Tab cycles the hotspots, Esc closes the dialogue or the ending panel.
import { VIEW } from './config.js';

/** Convert a pointer event's client position into canvas pixels. */
export function toCanvas(canvas, clientX, clientY) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: (clientX - rect.left) * (VIEW.width / rect.width),
    y: (clientY - rect.top) * (VIEW.height / rect.height),
  };
}

/** Wire the canvas and the keyboard to the game's callbacks. */
export function bindInput(canvas, hooks) {
  canvas.addEventListener('mousemove', (ev) => {
    const p = toCanvas(canvas, ev.clientX, ev.clientY);
    hooks.onHover(p.x, p.y);
  });
  canvas.addEventListener('mouseleave', () => hooks.onHover(-1, -1));
  canvas.addEventListener('click', (ev) => {
    const p = toCanvas(canvas, ev.clientX, ev.clientY);
    hooks.onClick(p.x, p.y);
  });
  window.addEventListener('keydown', (ev) => {
    if (ev.key === 'Tab') {
      ev.preventDefault();
      hooks.onTab();
    } else if (ev.key === 'Escape') {
      hooks.onEscape();
    } else if (ev.key === 'Enter' || ev.key === ' ') {
      ev.preventDefault();
      hooks.onAdvance();
    }
  });
}

/** The cursor the canvas shows: a pointer over anything usable, else default. */
export function cursorFor(hoverHotspot, hoverSlot) {
  if (hoverHotspot || hoverSlot) return 'pointer';
  return 'default';
}
