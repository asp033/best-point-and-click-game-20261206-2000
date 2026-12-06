// The Lighthouse Keeper's Last Night — shared constants for the whole game.
// One scene, 1280x720, dusk on a cliff above the sea. All positions are in
// canvas pixels; the page letterboxes the canvas to the window.
export const VIEW = { width: 1280, height: 720 };

// Vertical bands of the scene.
export const SKY_TOP = 0;
export const HORIZON_Y = 402;
export const SEA_BOTTOM = 522;
export const GROUND_TOP = 522;

// Where the dialogue bar and the inventory strip sit.
export const DIALOGUE = { x: 28, y: 548, width: 1224, height: 84 };
export const INVENTORY = { x: 28, y: 640, width: 1224, height: 68 };

// The walking line the player figure follows, and where they start.
export const WALK_Y = 505;
export const PLAYER_START_X = 640;

// Hotspot anchor points (the thing you click) and their labels.
export const HOTSPOTS = {
  telescope: { x: 168, y: 452, radius: 46, label: '黄铜望远镜' },
  lamp: { x: 612, y: 398, radius: 34, label: '油灯' },
  chest: { x: 742, y: 512, radius: 48, label: '上了锁的海箱' },
  keeper: { x: 528, y: 452, radius: 52, label: '守夜人老莫' },
  lever: { x: 1092, y: 528, radius: 44, label: '灯塔拉杆' },
};

// Dusk palette, kept in one place so the scene reads as one painting.
export const PALETTE = {
  skyTop: '#232c52',
  skyMid: '#7a4a68',
  skyLow: '#e88a4f',
  sunCore: '#ffd98a',
  sunGlow: '#ff9d5c',
  seaDeep: '#1d2f4d',
  seaShallow: '#3d5a80',
  cliffFar: '#4a5a3a',
  cliffNear: '#2e3a26',
  pathStone: '#8a7a66',
  cottageWall: '#c49a68',
  cottageRoof: '#7a4630',
  cottageDoor: '#5d3a24',
  lighthouseWhite: '#e8ddc8',
  lighthouseRed: '#a03a2c',
  lampGlow: '#ffca6a',
  beam: '#ffe9a8',
  parchment: '#f2e3c2',
  ink: '#2e2118',
  gold: '#d9a441',
};
