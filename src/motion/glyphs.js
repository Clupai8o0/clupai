// The logotype's real Inter Tight 600 outlines. Data only, so the server can draw it too.
// Units: the x-height is 100, y runs down from the top of the x-height, the baseline is y = 100.
// The i is the stem alone: the star (DOT, below) is the dot on it.
export const GLYPHS = {
  c: { w: 90.7, top: -1.25, bottom: 102.0, d: "M47.84 102Q32.95 102 22.23 95.41Q11.5 88.82 5.75 77.21Q0 65.6 0 50.48Q0 35.15 5.83 23.52Q11.66 11.88 22.39 5.31Q33.11 -1.25 47.73 -1.25Q59.96 -1.25 69.33 3.21Q78.69 7.67 84.3 15.76Q89.91 23.85 90.7 34.71H68.16Q67.28 29.86 64.7 26.01Q62.13 22.16 57.93 19.96Q53.74 17.75 48.05 17.75Q40.79 17.75 35.37 21.61Q29.95 25.47 26.92 32.73Q23.9 39.98 23.9 50.09Q23.9 60.27 26.87 67.67Q29.84 75.06 35.29 79.03Q40.73 83.01 48.05 83.01Q55.83 83.01 61.25 78.43Q66.67 73.86 68.16 65.83H90.7Q89.88 76.44 84.45 84.6Q79.02 92.75 69.72 97.38Q60.43 102 47.84 102Z" },
  l: { w: 23.51, top: -33.27, bottom: 100.0, d: "M23.51 -33.27V100H0V-33.27Z" },
  u: { w: 87.19, top: 0.0, bottom: 101.25, d: "M63.69 58.07V0H87.19V100H64.4V82.22H63.33Q59.89 90.57 52.23 95.96Q44.56 101.34 33.27 101.25Q23.45 101.25 15.96 96.9Q8.46 92.54 4.23 84.11Q0 75.69 0 63.65V0H23.51V60.11Q23.51 69.53 28.74 75.15Q33.97 80.77 42.43 80.68Q47.66 80.68 52.51 78.18Q57.37 75.69 60.53 70.65Q63.69 65.62 63.69 58.07Z" },
  p: { w: 94.24, top: -1.25, bottom: 137.39, d: "M0 137.39V0H23.04V16.57H24.47Q26.28 12.97 29.61 8.81Q32.93 4.65 38.61 1.7Q44.28 -1.25 53.1 -1.25Q64.63 -1.25 73.94 4.64Q83.24 10.54 88.74 22.01Q94.24 33.49 94.24 50.2Q94.24 66.6 88.87 78.15Q83.51 89.7 74.19 95.74Q64.87 101.79 53.06 101.79Q44.53 101.79 38.84 98.9Q33.15 96.01 29.73 91.92Q26.32 87.84 24.47 84.19H23.51V137.39ZM46.58 82.5Q54.33 82.5 59.57 78.29Q64.81 74.08 67.5 66.74Q70.2 59.41 70.2 50.09Q70.2 40.79 67.53 33.56Q64.87 26.33 59.65 22.18Q54.44 18.03 46.58 18.03Q38.98 18.03 33.74 21.99Q28.5 25.96 25.77 33.16Q23.04 40.36 23.04 50.09Q23.04 59.75 25.8 67.04Q28.55 74.33 33.82 78.42Q39.09 82.5 46.58 82.5Z" },
  a: { w: 86.26, top: -1.25, bottom: 102.04, d: "M33.52 102.04Q24.01 102.04 16.39 98.6Q8.77 95.15 4.38 88.44Q0 81.74 0 71.91Q0 63.47 3.15 57.95Q6.3 52.43 11.71 49.1Q17.12 45.76 23.89 44.04Q30.66 42.33 37.96 41.57Q46.8 40.63 52.23 39.89Q57.66 39.16 60.15 37.55Q62.65 35.94 62.65 32.59V32.13Q62.65 24.85 58.33 20.81Q54.01 16.78 45.76 16.78Q37.14 16.78 32.09 20.55Q27.05 24.31 25.26 29.45L3.29 26.33Q5.9 17.21 11.91 11.07Q17.91 4.94 26.54 1.84Q35.17 -1.25 45.65 -1.25Q52.81 -1.25 59.96 0.42Q67.12 2.09 73.09 6Q79.05 9.91 82.66 16.56Q86.26 23.2 86.26 33.09V100H63.58V86.19H62.86Q60.73 90.38 56.83 93.98Q52.93 97.59 47.16 99.81Q41.4 102.04 33.52 102.04ZM39.57 84.69Q46.69 84.69 51.9 81.86Q57.1 79.03 59.95 74.36Q62.79 69.68 62.79 64.15V52.38Q61.63 53.29 59.02 54.07Q56.42 54.85 53.14 55.46Q49.86 56.06 46.67 56.5Q43.49 56.94 41.18 57.25Q35.9 57.98 31.74 59.62Q27.57 61.25 25.16 64.13Q22.76 67.01 22.76 71.59Q22.76 78.05 27.49 81.37Q32.22 84.69 39.57 84.69Z" },
  i: { w: 23.51, top: 0.0, bottom: 100.0, d: "M0 100V0H23.51V100Z" },
};

// Inter Tight's own gaps, tightened like the old wordmark.
export const SPACE = 6;

// The real dot on Inter Tight's i: 27.26 wide, its centre 26.87 above the x-height.
export const TITTLE = { size: 27.26, y: -26.87 };

// Shifter, the mascot that stands on the i. Off for now: the i gets the c* mark's star instead.
export const SHIFTER = false;

// The star of the c* mark (components/logo.tsx), in that mark's own units: absolute M, V, H, L and Z only.
export const STAR = "M74.49 39.47V32.91H70.29V39.47L64.36 37.16L62.94 41.21L69.03 43.25L65.15 48.4L68.66 50.97L72.34 45.56L76.22 50.97L79.69 48.4L75.8 43.25L82 41.21L80.58 37.16Z";

// The star as the dot of the i, in the i's own units. Its top arm stands over the middle of the stem.
// over is how far its right tip reaches past the i, so a word can leave room for it.
const BOX = { left: 62.94, right: 82, top: 32.91, bottom: 50.97, hub: 72.39 };
const K = 50 / (BOX.right - BOX.left);
const GAP = 9;
const sx = (x) => +(GLYPHS.i.w / 2 + (x - BOX.hub) * K).toFixed(2);
const sy = (y) => +((y - BOX.bottom) * K - GAP).toFixed(2);
export const DOT = {
  left: sx(BOX.left),
  right: sx(BOX.right),
  top: sy(BOX.top),
  bottom: sy(BOX.bottom),
  over: sx(BOX.right) - GLYPHS.i.w,
  d: STAR.replace(/([MLHV])([\d.]+)(?: ([\d.]+))?/g, (_, c, a, b) => (
    c === "V" ? `V${sy(+a)}` : c === "H" ? `H${sx(+a)}` : `${c}${sx(+a)} ${sy(+b)}`
  )),
};
