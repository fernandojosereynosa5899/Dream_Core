export const DREAM_TOKENS = {
  skyTop: '#F7C6D9',
  skyBottom: '#B8B8FF',
  poolroom: '#7DF9FF',
  grass: '#8EE4AF',
  fluorescent: '#FFFCE8',
  glitch: '#FF4D6D',
  contrast: '#2D1E3E',
} as const;

export const ANOMALY_TOKENS = {
  bgTop: '#090617',
  bgBottom: '#240B36',
  neonCRT: '#00F0FF',
  eyeWhite: '#E8F1F2',
  alertRed: '#FF003C',
  absoluteBlack: '#000000',
} as const;

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  const num = parseInt(clean, 16);
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

function rgbToHex(r: number, g: number, b: number): string {
  const toHex = (v: number) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0');
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

export function lerpHex(hexA: string, hexB: string, t: number): string {
  const clamped = Math.max(0, Math.min(1, t));
  const [r1, g1, b1] = hexToRgb(hexA);
  const [r2, g2, b2] = hexToRgb(hexB);
  return rgbToHex(
    r1 + (r2 - r1) * clamped,
    g1 + (g2 - g1) * clamped,
    b1 + (b2 - b1) * clamped
  );
}

export function lerpRgba(hexA: string, hexB: string, t: number, alpha: number): string {
  const clamped = Math.max(0, Math.min(1, t));
  const [r1, g1, b1] = hexToRgb(hexA);
  const [r2, g2, b2] = hexToRgb(hexB);
  const r = Math.round(r1 + (r2 - r1) * clamped);
  const g = Math.round(g1 + (g2 - g1) * clamped);
  const b = Math.round(b1 + (b2 - b1) * clamped);
  return `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`;
}

export function applyThemeVarsToRoot(anomalyFactor: number): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement.style;
  const t = Math.max(0, Math.min(1, anomalyFactor));

  root.setProperty('--dream-bg-top', lerpHex(DREAM_TOKENS.skyTop, ANOMALY_TOKENS.bgTop, t));
  root.setProperty('--dream-bg-bottom', lerpHex(DREAM_TOKENS.skyBottom, ANOMALY_TOKENS.bgBottom, t));
  root.setProperty('--dream-accent', lerpHex(DREAM_TOKENS.poolroom, ANOMALY_TOKENS.neonCRT, t));
  root.setProperty('--dream-text', lerpHex(DREAM_TOKENS.fluorescent, ANOMALY_TOKENS.eyeWhite, t));
  root.setProperty('--dream-danger', lerpHex(DREAM_TOKENS.glitch, ANOMALY_TOKENS.alertRed, t));
  root.setProperty('--dream-contrast', lerpHex(DREAM_TOKENS.contrast, ANOMALY_TOKENS.absoluteBlack, t));
  root.setProperty(
    '--dream-panel-bg',
    lerpRgba('#2D1E3E', '#090617', t, 0.72 + t * 0.14)
  );
  root.setProperty(
    '--dream-border',
    lerpRgba(DREAM_TOKENS.poolroom, ANOMALY_TOKENS.alertRed, t * 0.55, 0.42 + t * 0.2)
  );
  root.setProperty(
    '--dream-glow',
    lerpRgba(DREAM_TOKENS.skyTop, ANOMALY_TOKENS.neonCRT, t, 0.55)
  );
}
