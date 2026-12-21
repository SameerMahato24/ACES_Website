/**
 * Scroll-driven color-changing gradient stops for Dark and Light themes.
 * Interpolates smoothly between curated palettes using RGB channels
 * and writes CSS custom properties directly onto :root (zero React re-renders).
 */

const DARK_STOPS = [
  {
    at: 0.0,
    bg1: [7, 12, 24],
    bg2: [14, 19, 34],
    bg3: [18, 22, 34],
    glowA: [245, 158, 11],
    glowB: [56, 189, 248],
    accent: [56, 189, 248],
    accent2: [251, 191, 36],
  },
  {
    at: 0.28,
    bg1: [4, 13, 28],
    bg2: [8, 24, 48],
    bg3: [6, 18, 36],
    glowA: [34, 211, 238],
    glowB: [99, 102, 241],
    accent: [34, 211, 238],
    accent2: [129, 140, 248],
  },
  {
    at: 0.56,
    bg1: [16, 8, 34],
    bg2: [27, 14, 52],
    bg3: [14, 12, 36],
    glowA: [168, 85, 247],
    glowB: [236, 72, 153],
    accent: [192, 132, 252],
    accent2: [244, 114, 182],
  },
  {
    at: 0.82,
    bg1: [4, 20, 26],
    bg2: [9, 32, 42],
    bg3: [7, 22, 34],
    glowA: [45, 212, 191],
    glowB: [56, 189, 248],
    accent: [45, 212, 191],
    accent2: [56, 189, 248],
  },
  {
    at: 1.0,
    bg1: [18, 10, 24],
    bg2: [28, 12, 30],
    bg3: [10, 12, 28],
    glowA: [244, 63, 94],
    glowB: [249, 115, 22],
    accent: [251, 113, 133],
    accent2: [251, 146, 60],
  },
];

const LIGHT_STOPS = [
  {
    at: 0.0,
    bg1: [250, 247, 242],
    bg2: [245, 237, 224],
    bg3: [238, 244, 250],
    glowA: [245, 158, 11],
    glowB: [56, 189, 248],
    accent: [180, 83, 9],
    accent2: [2, 132, 199],
  },
  {
    at: 0.28,
    bg1: [241, 248, 253],
    bg2: [226, 240, 252],
    bg3: [236, 244, 255],
    glowA: [14, 165, 233],
    glowB: [99, 102, 241],
    accent: [2, 132, 199],
    accent2: [79, 70, 229],
  },
  {
    at: 0.56,
    bg1: [247, 243, 253],
    bg2: [237, 229, 250],
    bg3: [251, 238, 247],
    glowA: [168, 85, 247],
    glowB: [236, 72, 153],
    accent: [124, 58, 237],
    accent2: [190, 24, 93],
  },
  {
    at: 0.82,
    bg1: [239, 250, 248],
    bg2: [223, 244, 240],
    bg3: [234, 245, 250],
    glowA: [20, 184, 166],
    glowB: [14, 165, 233],
    accent: [15, 118, 110],
    accent2: [3, 105, 161],
  },
  {
    at: 1.0,
    bg1: [251, 242, 244],
    bg2: [246, 231, 236],
    bg3: [252, 241, 230],
    glowA: [244, 63, 94],
    glowB: [249, 115, 22],
    accent: [190, 18, 60],
    accent2: [194, 65, 12],
  },
];

function lerp(a, b, t) {
  return Math.round(a + (b - a) * t);
}

function lerpRgb(c1, c2, t) {
  return [lerp(c1[0], c2[0], t), lerp(c1[1], c2[1], t), lerp(c1[2], c2[2], t)];
}

function rgbStr(rgb) {
  return `rgb(${rgb[0]}, ${rgb[1]}, ${rgb[2]})`;
}

function rgbTuple(rgb) {
  return `${rgb[0]}, ${rgb[1]}, ${rgb[2]}`;
}

export function applyScrollThemeProgress(theme, progress) {
  const root = document.documentElement;
  const stops = theme === 'light' ? LIGHT_STOPS : DARK_STOPS;
  const p = Math.min(1, Math.max(0, Number.isFinite(progress) ? progress : 0));

  let from = stops[0];
  let to = stops[stops.length - 1];
  for (let i = 0; i < stops.length - 1; i += 1) {
    if (p >= stops[i].at && p <= stops[i + 1].at) {
      from = stops[i];
      to = stops[i + 1];
      break;
    }
  }

  const span = to.at - from.at || 1;
  const localT = (p - from.at) / span;
  // Smoothstep easing for buttery visual transitions
  const t = localT * localT * (3 - 2 * localT);

  const bg1 = lerpRgb(from.bg1, to.bg1, t);
  const bg2 = lerpRgb(from.bg2, to.bg2, t);
  const bg3 = lerpRgb(from.bg3, to.bg3, t);
  const glowA = lerpRgb(from.glowA, to.glowA, t);
  const glowB = lerpRgb(from.glowB, to.glowB, t);
  const accent = lerpRgb(from.accent, to.accent, t);
  const accent2 = lerpRgb(from.accent2, to.accent2, t);

  root.style.setProperty('--scroll-bg-1', rgbStr(bg1));
  root.style.setProperty('--scroll-bg-2', rgbStr(bg2));
  root.style.setProperty('--scroll-bg-3', rgbStr(bg3));
  root.style.setProperty('--scroll-glow-a', rgbTuple(glowA));
  root.style.setProperty('--scroll-glow-b', rgbTuple(glowB));
  root.style.setProperty('--scroll-accent', rgbStr(accent));
  root.style.setProperty('--scroll-accent-rgb', rgbTuple(accent));
  root.style.setProperty('--scroll-accent-2', rgbStr(accent2));
  root.style.setProperty('--scroll-accent-2-rgb', rgbTuple(accent2));
  root.style.setProperty('--scroll-progress', String(p.toFixed(4)));
}
