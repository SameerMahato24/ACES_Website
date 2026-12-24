/**
 * Scroll progress helper for the Antra luxury warm-gold editorial theme.
 * Updates --scroll-progress directly on :root (zero React re-renders).
 */

export function applyScrollThemeProgress(progress) {
  const root = document.documentElement;
  const p = Math.min(1, Math.max(0, Number.isFinite(progress) ? progress : 0));
  root.style.setProperty('--scroll-progress', String(p.toFixed(4)));
}
