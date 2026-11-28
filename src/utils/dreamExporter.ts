import { playCameraShutter } from '../audio/sfx';
import type { DreamEngine } from '../engine/DreamEngine';
import { SURREAL_PHRASES } from '../entities/bestiaryData';
import { SCENE_NAMES, dreamStore } from '../state/dreamStore';
import type { ExportAspect } from '../state/types';

function drawExportSmiler(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  intensity: number
): void {
  ctx.save();
  ctx.globalAlpha = Math.min(0.95, intensity);
  const cx = w * 0.84;
  const cy = h * 0.62;
  const scale = Math.min(w, h) * 0.0022;

  ctx.shadowColor = '#00F0FF';
  ctx.shadowBlur = 24;
  ctx.fillStyle = '#E8F1F2';

  for (const offset of [-38, 38]) {
    ctx.beginPath();
    ctx.ellipse(cx + offset * scale, cy - 28 * scale, 12 * scale, 18 * scale, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.strokeStyle = '#E8F1F2';
  ctx.lineWidth = 6 * scale;
  ctx.beginPath();
  ctx.arc(cx, cy + 12 * scale, 56 * scale, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.stroke();
  ctx.restore();
}

export function captureDreamPNG(engine: DreamEngine, aspect: ExportAspect): void {
  const state = dreamStore.getState();
  const sourceCanvas = engine.captureFrame();

  const targetW = aspect === '4:5' ? 1080 : 1920;
  const targetH = aspect === '4:5' ? 1350 : 1080;

  const out = document.createElement('canvas');
  out.width = targetW;
  out.height = targetH;
  const ctx = out.getContext('2d');
  if (!ctx) return;

  // Cover-crop WebGL frame into target aspect ratio
  const srcRatio = sourceCanvas.width / Math.max(1, sourceCanvas.height);
  const dstRatio = targetW / targetH;
  let sx = 0;
  let sy = 0;
  let sw = sourceCanvas.width;
  let sh = sourceCanvas.height;

  if (srcRatio > dstRatio) {
    sw = sourceCanvas.height * dstRatio;
    sx = (sourceCanvas.width - sw) * 0.5;
  } else {
    sh = sourceCanvas.width / dstRatio;
    sy = (sourceCanvas.height - sh) * 0.5;
  }

  ctx.drawImage(sourceCanvas, sx, sy, sw, sh, 0, 0, targetW, targetH);

  // Composite Smiler if active
  if (state.smilerIntensity > 0.1) {
    drawExportSmiler(ctx, targetW, targetH, state.smilerIntensity);
  }

  // Subtle VHS scanline overlay
  ctx.fillStyle = 'rgba(0, 0, 0, 0.14)';
  for (let y = 0; y < targetH; y += 4) {
    ctx.fillRect(0, y, targetW, 1);
  }

  // Soft bottom gradient for readable poetic caption
  const grad = ctx.createLinearGradient(0, targetH * 0.65, 0, targetH);
  grad.addColorStop(0, 'rgba(9, 6, 23, 0)');
  grad.addColorStop(1, 'rgba(9, 6, 23, 0.78)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, targetH * 0.65, targetW, targetH * 0.35);

  // Handycam corner reticles
  const pad = Math.round(targetW * 0.045);
  const arm = Math.round(targetW * 0.035);
  ctx.strokeStyle = 'rgba(232, 241, 242, 0.72)';
  ctx.lineWidth = 3;

  const corners: [number, number, number, number][] = [
    [pad, pad, 1, 1],
    [targetW - pad, pad, -1, 1],
    [pad, targetH - pad, 1, -1],
    [targetW - pad, targetH - pad, -1, -1],
  ];
  for (const [x, y, dx, dy] of corners) {
    ctx.beginPath();
    ctx.moveTo(x + arm * dx, y);
    ctx.lineTo(x, y);
    ctx.lineTo(x, y + arm * dy);
    ctx.stroke();
  }

  // VCR HUD metadata burned into export
  const fontSizeVcr = Math.round(targetW * 0.024);
  ctx.font = `bold ${fontSizeVcr}px "Courier New", monospace`;
  ctx.fillStyle = '#E8F1F2';
  ctx.textAlign = 'left';
  ctx.shadowColor = 'rgba(0, 240, 255, 0.75)';
  ctx.shadowBlur = 8;
  ctx.fillText('PLAY > 03:14:99', pad + 16, pad + fontSizeVcr + 12);

  ctx.font = `${Math.round(fontSizeVcr * 0.78)}px "Courier New", monospace`;
  ctx.fillStyle = '#7DF9FF';
  ctx.fillText(
    `${SCENE_NAMES[state.currentScene]}  //  LUCIDEZ ${state.lucidity}%`,
    pad + 16,
    pad + fontSizeVcr * 2.1 + 12
  );

  ctx.textAlign = 'right';
  ctx.fillStyle = state.anomalyFactor > 0.5 ? '#FF003C' : '#FFFCE8';
  ctx.fillText(
    `REC ●  ANOMALÍA ${Math.round(state.anomalyFactor * 100)}%`,
    targetW - pad - 16,
    pad + fontSizeVcr + 12
  );

  // Burned-in surreal Spanish phrase in glowing italic Times New Roman
  const phrase =
    state.currentSubtitle ||
    SURREAL_PHRASES[Math.floor(Math.random() * SURREAL_PHRASES.length)];

  ctx.textAlign = 'center';
  const dreamSize = Math.round(targetW * 0.036);
  ctx.font = `italic ${dreamSize}px "Times New Roman", Georgia, serif`;
  ctx.shadowColor = state.anomalyFactor > 0.5 ? '#FF003C' : '#F7C6D9';
  ctx.shadowBlur = 22;
  ctx.fillStyle = '#FFFCE8';

  const maxLineWidth = targetW * 0.82;
  const words = phrase.split(' ');
  const lines: string[] = [];
  let current = '';
  for (const word of words) {
    const test = current ? `${current} ${word}` : word;
    if (ctx.measureText(test).width > maxLineWidth) {
      lines.push(current);
      current = word;
    } else {
      current = test;
    }
  }
  if (current) lines.push(current);

  const lineHeight = dreamSize * 1.28;
  const baseY = targetH - pad - 36 - (lines.length - 1) * lineHeight;
  lines.forEach((line, idx) => {
    ctx.fillText(line, targetW / 2, baseY + idx * lineHeight);
  });

  // Trigger download
  playCameraShutter();
  out.toBlob((blob) => {
    if (!blob) return;
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `LUCID_0314_${state.currentScene}_${aspect.replace(':', 'x')}.png`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1500);
    dreamStore.pushLog(`Captura Dreamcore exportada (${aspect}).`);
  }, 'image/png');
}
