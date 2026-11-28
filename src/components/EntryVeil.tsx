import { useState } from 'react';
import { audioEngine } from '../audio/AudioEngine';
import { useDreamStore } from '../hooks/useDreamStore';
import { dreamStore } from '../state/dreamStore';

export function EntryVeil() {
  const entered = useDreamStore((s) => s.entered);
  const visitCount = useDreamStore((s) => s.visitCount);
  const [fading, setFading] = useState(false);

  if (entered && !fading) return null;

  const handleEnter = () => {
    const state = dreamStore.getState();
    audioEngine.unlock(state.activeSoundscape, state.slowedReverb);
    setFading(true);
    dreamStore.enterDream();
    window.setTimeout(() => setFading(false), 820);
  };

  return (
    <div
      className="entry-veil"
      style={{
        opacity: fading ? 0 : 1,
        pointerEvents: fading ? 'none' : 'auto',
      }}
    >
      {/* Procedural Dreamcore Eye Emblem SVG */}
      <svg
        width="136"
        height="84"
        viewBox="0 0 136 84"
        style={{ filter: 'drop-shadow(0 0 18px rgba(125, 249, 255, 0.55))' }}
      >
        <path
          d="M8 42 Q68 -10 128 42 Q68 94 8 42 Z"
          fill="rgba(9, 6, 23, 0.85)"
          stroke="#7DF9FF"
          strokeWidth="2.2"
        />
        <circle cx="68" cy="42" r="19" fill="#B8B8FF" stroke="#F7C6D9" strokeWidth="2" />
        <circle cx="68" cy="42" r="8" fill="#090617" />
        <circle cx="63" cy="37" r="3" fill="#FFFCE8" />
      </svg>

      <p className="font-vcr" style={{ fontSize: 11, color: '#7DF9FF', marginTop: 18 }}>
        ARCHIVO_LIMINAL // CINTA 03:14:99
      </p>

      <h1 className="font-dream" style={{ fontSize: 'clamp(28px, 4.5vw, 48px)', margin: '8px 0' }}>
        LUCID_03:14 // ARCHIVO LIMINAL
      </h1>

      <p
        className="font-dream"
        style={{
          maxWidth: 520,
          fontSize: 17,
          lineHeight: 1.55,
          opacity: 0.88,
          margin: '8px 0 0 0',
        }}
      >
        {visitCount >= 2
          ? `Memoria detectada: regresaste por ${visitCount}ª vez. Las habitaciones aún recuerdan tu sombra.`
          : 'Arrastra para mirar alrededor. Atraviesa las puertas flotantes y escucha la cinta magnética de 1999.'}
      </p>

      <button type="button" className="entry-veil-btn" onClick={handleEnter}>
        CERRAR LOS OJOS / ENTRAR
      </button>

      <p className="font-vcr" style={{ fontSize: 10, opacity: 0.55, marginTop: 18 }}>
        AUDIO GENERATIVO WEB AUDIO API // CERO ACTIVOS EXTERNOS
      </p>
    </div>
  );
}
