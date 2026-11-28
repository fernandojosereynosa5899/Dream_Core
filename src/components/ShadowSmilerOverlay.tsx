import { useEffect, useRef } from 'react';
import { useDreamStore } from '../hooks/useDreamStore';

type CornerSide = 'mid-left' | 'mid-right' | 'top-left' | 'top-right';

export function ShadowSmilerOverlay() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const intensity = useDreamStore((s) => s.smilerIntensity);
  const intensityRef = useRef(intensity);
  const fleeFlashRef = useRef(0);
  const prevIntensityRef = useRef(0);
  const edgeSideRef = useRef<CornerSide>('mid-right');

  useEffect(() => {
    if (prevIntensityRef.current > 0.08 && intensity === 0) {
      fleeFlashRef.current = 1.0;
    }
    if (prevIntensityRef.current === 0 && intensity > 0) {
      // Strictly peek from dark lateral edges or upper corners (never bottom-center!)
      const sides: CornerSide[] = ['mid-left', 'mid-right', 'top-left', 'top-right'];
      edgeSideRef.current = sides[Math.floor(Math.random() * sides.length)];
    }
    prevIntensityRef.current = intensity;
    intensityRef.current = intensity;
  }, [intensity]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let raf = 0;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const render = (time: number) => {
      raf = requestAnimationFrame(render);
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      const val = intensityRef.current;
      if (fleeFlashRef.current > 0.01) {
        fleeFlashRef.current *= 0.84;
      } else {
        fleeFlashRef.current = 0;
      }

      if (val <= 0.01 && fleeFlashRef.current <= 0.01) return;

      const t = time * 0.001;
      const effective = Math.max(val, fleeFlashRef.current);
      const side = edgeSideRef.current;

      let anchorX = w * 0.92;
      let anchorY = h * 0.48;
      if (side === 'mid-left') {
        anchorX = w * (-0.02 + val * 0.10);
        anchorY = h * 0.48;
      } else if (side === 'mid-right') {
        anchorX = w * (1.02 - val * 0.10);
        anchorY = h * 0.48;
      } else if (side === 'top-left') {
        anchorX = w * (0.04 + val * 0.08);
        anchorY = h * 0.24;
      } else {
        anchorX = w * (0.96 - val * 0.08);
        anchorY = h * 0.24;
      }

      if (fleeFlashRef.current > 0.05) {
        anchorX += (Math.random() - 0.5) * 90 * fleeFlashRef.current;
        anchorY += (Math.random() - 0.5) * 60 * fleeFlashRef.current;
      }

      const shadowGrad = ctx.createRadialGradient(anchorX, anchorY, 15, anchorX, anchorY, 220);
      shadowGrad.addColorStop(0, `rgba(0, 0, 0, ${0.92 * effective})`);
      shadowGrad.addColorStop(0.55, `rgba(9, 6, 23, ${0.58 * effective})`);
      shadowGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = shadowGrad;
      ctx.fillRect(0, 0, w, h);

      ctx.save();
      ctx.translate(anchorX, anchorY);
      ctx.scale(0.86, 0.86);
      ctx.globalAlpha = Math.min(1, effective * 1.15);
      ctx.shadowColor = fleeFlashRef.current > 0.1 ? '#FF003C' : '#00F0FF';
      ctx.shadowBlur = 22;

      const jitterX = Math.sin(t * 24) * 1.6;
      const jitterY = Math.cos(t * 19) * 1.2;

      for (const eyeOffset of [-40, 40]) {
        ctx.fillStyle = '#E8F1F2';
        ctx.beginPath();
        ctx.ellipse(eyeOffset + jitterX, -30 + jitterY, 13, 19, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#090617';
        ctx.beginPath();
        ctx.arc(eyeOffset + jitterX * 1.5, -30 + jitterY * 1.5, 3, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.strokeStyle = '#E8F1F2';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.arc(0, 8, 60, 0.12 * Math.PI, 0.88 * Math.PI);
      ctx.stroke();

      ctx.fillStyle = '#E8F1F2';
      for (let i = -4; i <= 4; i++) {
        const angle = Math.PI * 0.5 + i * 0.18;
        const tx = Math.cos(angle) * 60;
        const ty = 8 + Math.sin(angle) * 60;
        ctx.fillRect(tx - 2.5, ty - 6, 5, 12);
      }

      ctx.restore();
    };

    raf = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="smiler-canvas" aria-hidden="true" />;
}
