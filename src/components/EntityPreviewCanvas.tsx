import { useEffect, useRef } from 'react';
import type { EntityId } from '../state/types';

interface EntityPreviewCanvasProps {
  entityId: EntityId;
  unlocked: boolean;
}

export function EntityPreviewCanvas({ entityId, unlocked }: EntityPreviewCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let raf = 0;
    const w = canvas.width;
    const h = canvas.height;

    const draw = (now: number) => {
      raf = requestAnimationFrame(draw);
      const t = now * 0.001;

      ctx.fillStyle = '#090617';
      ctx.fillRect(0, 0, w, h);

      if (entityId === 'observer') {
        const lookX = Math.sin(t * 1.4) * 14;
        const lookY = Math.cos(t * 0.9) * 7;

        ctx.fillStyle = '#1d1230';
        ctx.beginPath();
        ctx.ellipse(w / 2, h + 6, 42, 34, 0, Math.PI, 0);
        ctx.fill();

        ctx.fillStyle = '#E8F1F2';
        ctx.beginPath();
        ctx.arc(w / 2, h * 0.44, 26, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#00F0FF';
        ctx.beginPath();
        ctx.arc(w / 2 + lookX * 0.45, h * 0.44 + lookY * 0.45, 11, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#090617';
        ctx.beginPath();
        ctx.arc(w / 2 + lookX * 0.55, h * 0.44 + lookY * 0.55, 5 + Math.sin(t * 3) * 1.5, 0, Math.PI * 2);
        ctx.fill();
      } else if (entityId === 'crt_head') {
        ctx.fillStyle = '#1b112c';
        ctx.fillRect(w / 2 - 22, h * 0.72, 44, 34);

        ctx.fillStyle = '#2d1e3e';
        ctx.fillRect(w / 2 - 36, 16, 72, 54);

        for (let i = 0; i < 140; i++) {
          const sx = w / 2 - 30 + Math.random() * 60;
          const sy = 22 + Math.random() * 42;
          ctx.fillStyle = Math.random() > 0.5 ? '#00F0FF' : '#E8F1F2';
          ctx.fillRect(sx, sy, 2, 2);
        }
        ctx.fillStyle = '#FF003C';
        ctx.font = 'bold 9px "Courier New", monospace';
        ctx.textAlign = 'center';
        ctx.fillText(Math.sin(t * 2) > 0 ? '03:14' : 'NO MIRES', w / 2, 46);
      } else if (entityId === 'winged_eyes') {
        const cy = h * 0.5 + Math.sin(t * 2.4) * 6;
        const flap = Math.sin(t * 6.5) * 12;

        ctx.strokeStyle = '#FFFCE8';
        ctx.fillStyle = 'rgba(255, 252, 232, 0.85)';
        ctx.lineWidth = 1.4;
        for (const dir of [-1, 1]) {
          ctx.beginPath();
          ctx.moveTo(w / 2 + dir * 12, cy);
          ctx.quadraticCurveTo(w / 2 + dir * 42, cy - 22 + flap, w / 2 + dir * 64, cy - 6 + flap);
          ctx.quadraticCurveTo(w / 2 + dir * 40, cy + 12, w / 2 + dir * 12, cy + 5);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
        }

        ctx.fillStyle = '#E8F1F2';
        ctx.beginPath();
        ctx.arc(w / 2, cy, 13, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#7DF9FF';
        ctx.beginPath();
        ctx.arc(w / 2, cy, 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#090617';
        ctx.beginPath();
        ctx.arc(w / 2, cy, 2.5, 0, Math.PI * 2);
        ctx.fill();
      } else if (entityId === 'seraph') {
        const cx = w / 2;
        const cy = h / 2;
        ctx.save();
        ctx.translate(cx, cy);
        for (let i = 0; i < 6; i++) {
          const a = t * 0.6 + (i / 6) * Math.PI * 2;
          ctx.save();
          ctx.rotate(a);
          ctx.fillStyle = 'rgba(255, 252, 232, 0.8)';
          ctx.strokeStyle = '#ff2df0';
          ctx.lineWidth = 1.1;
          ctx.beginPath();
          ctx.ellipse(28, 0, 18, 6, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.restore();
        }
        ctx.strokeStyle = '#7DF9FF';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(0, 0, 20, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#E8F1F2';
        ctx.beginPath();
        ctx.arc(0, 0, 11, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#ff2df0';
        ctx.beginPath();
        ctx.arc(0, 0, 5.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#090617';
        ctx.beginPath();
        ctx.arc(0, 0, 2.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      } else if (entityId === 'hanging_maw') {
        const cx = w / 2;
        const cy = h / 2;
        const pulse = 1 + Math.sin(t * 3.5) * 0.08;
        ctx.fillStyle = '#240309';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#9e0b22';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(cx, cy, 30 * pulse, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#040002';
        ctx.beginPath();
        ctx.arc(cx, cy, 24 * pulse, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#e8e0d5';
        for (let i = 0; i < 10; i++) {
          const a = (i / 10) * Math.PI * 2;
          ctx.beginPath();
          ctx.arc(cx + Math.cos(a) * 23 * pulse, cy + Math.sin(a) * 23 * pulse, 3, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.fillStyle = '#ff003c';
        ctx.beginPath();
        ctx.arc(cx - 7, cy - 4, 4, 0, Math.PI * 2);
        ctx.arc(cx + 7, cy + 4, 4, 0, Math.PI * 2);
        ctx.fill();
      } else if (entityId === 'corrupt_crawler') {
        const cx = w / 2 + Math.sin(t * 4) * 14;
        const cy = h * 0.56;
        ctx.strokeStyle = '#FF003C';
        ctx.lineWidth = 2;
        for (let i = -1; i <= 1; i++) {
          ctx.beginPath();
          ctx.moveTo(cx, cy + i * 6);
          ctx.lineTo(cx - 26, cy + i * 12 + Math.sin(t * 10 + i) * 6);
          ctx.moveTo(cx, cy + i * 6);
          ctx.lineTo(cx + 26, cy + i * 12 - Math.sin(t * 10 + i) * 6);
          ctx.stroke();
        }
        ctx.strokeRect(cx - 12, cy - 22, 24, 16);
        ctx.fillStyle = '#FF003C';
        ctx.font = 'bold 10px "Courier New", monospace';
        ctx.textAlign = 'center';
        ctx.fillText('404', cx, cy - 11);
      } else {
        const pulse = 0.65 + Math.sin(t * 2.5) * 0.35;
        ctx.save();
        ctx.globalAlpha = pulse;
        ctx.shadowColor = '#00F0FF';
        ctx.shadowBlur = 12;
        ctx.fillStyle = '#E8F1F2';
        ctx.beginPath();
        ctx.ellipse(w / 2 - 18, h * 0.38, 6, 9, 0, 0, Math.PI * 2);
        ctx.ellipse(w / 2 + 18, h * 0.38, 6, 9, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#E8F1F2';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(w / 2, h * 0.52, 26, 0.15 * Math.PI, 0.85 * Math.PI);
        ctx.stroke();
        ctx.restore();
      }

      ctx.fillStyle = 'rgba(0, 0, 0, 0.25)';
      for (let y = 0; y < h; y += 3) {
        ctx.fillRect(0, y, w, 1);
      }

      if (!unlocked) {
        ctx.fillStyle = 'rgba(9, 6, 23, 0.52)';
        ctx.fillRect(0, 0, w, h);
      }
    };

    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [entityId, unlocked]);

  return <canvas ref={canvasRef} width={152} height={104} className="bestiary-preview" />;
}
