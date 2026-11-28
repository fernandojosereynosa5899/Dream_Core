import { useEffect, useRef, useState } from 'react';
import { playCassetteClick } from '../audio/sfx';
import { useDreamStore } from '../hooks/useDreamStore';
import { dreamStore } from '../state/dreamStore';

interface Win98Item {
  id: string;
  title: string;
  message: string;
  x: number;
  y: number;
  kind: 'alert' | 'start' | 'error';
}

const INITIAL_WINDOWS: Win98Item[] = [
  {
    id: 'w1',
    title: 'LUCID_98 // Sistema',
    message: 'Attention: ¿Realmente estás despierto?',
    x: 90,
    y: 95,
    kind: 'alert',
  },
  {
    id: 'w2',
    title: 'memoria_volatil.dll',
    message: 'I feel sick. La habitación de 1999 no tiene puerta trasera.',
    x: 210,
    y: 165,
    kind: 'error',
  },
  {
    id: 'w3',
    title: 'Archivo_0314.exe',
    message: 'El ojo en el pasillo recuerda el color de tu habitación.',
    x: 340,
    y: 115,
    kind: 'alert',
  },
  {
    id: 'w4',
    title: 'Inicio — Windows 98',
    message: 'Programas > Sueños > No_Mires_Atrás.lnk',
    x: 140,
    y: 265,
    kind: 'start',
  },
  {
    id: 'w5',
    title: 'Advertencia CRT',
    message: 'Cierra todas las ventanas para estabilizar la realidad.',
    x: 420,
    y: 225,
    kind: 'error',
  },
];

function NeonSmileySVG({ color }: { color: string }) {
  return (
    <svg width="26" height="26" viewBox="0 0 28 28" aria-hidden="true">
      <circle cx="14" cy="14" r="12" fill="none" stroke={color} strokeWidth="2.2" />
      <circle cx="9.5" cy="10.5" r="1.8" fill={color} />
      <circle cx="18.5" cy="10.5" r="1.8" fill={color} />
      <path d="M8.5 16.5 Q14 21.5 19.5 16.5" fill="none" stroke={color} strokeWidth="2" />
    </svg>
  );
}

export function Webcore98Cascade() {
  const active = useDreamStore((s) => s.webcore98Active);
  const [windows, setWindows] = useState<Win98Item[]>(INITIAL_WINDOWS);
  const dragRef = useRef<{ id: string; offsetX: number; offsetY: number } | null>(null);

  useEffect(() => {
    if (active) {
      const vw = Math.max(640, window.innerWidth);
      const vh = Math.max(480, window.innerHeight);
      setWindows(
        INITIAL_WINDOWS.map((w, idx) => ({
          ...w,
          x: Math.min(vw - 320, 60 + idx * 72),
          y: Math.min(vh - 180, 75 + (idx % 3) * 68),
        }))
      );
    }
  }, [active]);

  useEffect(() => {
    if (!active) return;

    const onMove = (e: PointerEvent) => {
      if (!dragRef.current) return;
      const { id, offsetX, offsetY } = dragRef.current;
      setWindows((prev) =>
        prev.map((w) =>
          w.id === id
            ? {
                ...w,
                x: Math.max(8, Math.min(window.innerWidth - 260, e.clientX - offsetX)),
                y: Math.max(8, Math.min(window.innerHeight - 120, e.clientY - offsetY)),
              }
            : w
        )
      );
    };

    const onUp = () => {
      dragRef.current = null;
    };

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };
  }, [active]);

  if (!active) return null;

  const closeWindow = (id: string) => {
    playCassetteClick();
    const next = windows.filter((w) => w.id !== id);
    setWindows(next);
    if (next.length === 0) {
      dreamStore.triggerWebcore98(false);
      dreamStore.unlockSecret('webcore_98');
    }
  };

  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 52, pointerEvents: 'none' }}>
      {windows.map((win, idx) => (
        <div
          key={win.id}
          className="win98-window"
          style={{
            left: win.x,
            top: win.y,
            zIndex: 52 + idx,
            pointerEvents: 'auto',
          }}
        >
          <div
            className="win98-titlebar"
            onPointerDown={(e) => {
              dragRef.current = {
                id: win.id,
                offsetX: e.clientX - win.x,
                offsetY: e.clientY - win.y,
              };
            }}
          >
            <span>{win.title}</span>
            <button
              type="button"
              className="win98-close-btn"
              onClick={() => closeWindow(win.id)}
              aria-label="Cerrar ventana"
            >
              X
            </button>
          </div>

          <div className="win98-body">
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              {win.kind === 'start' ? (
                <svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true">
                  <rect x="2" y="2" width="9" height="9" fill="#ff003c" />
                  <rect x="13" y="2" width="9" height="9" fill="#39ff14" />
                  <rect x="2" y="13" width="9" height="9" fill="#00d4ff" />
                  <rect x="13" y="13" width="9" height="9" fill="#ffe600" />
                </svg>
              ) : (
                <NeonSmileySVG color={win.kind === 'error' ? '#ff003c' : '#000080'} />
              )}
              <span>{win.message}</span>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 10 }}>
              <button
                type="button"
                className="win98-btn"
                onClick={() => closeWindow(win.id)}
              >
                ACEPTAR
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
