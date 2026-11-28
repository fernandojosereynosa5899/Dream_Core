import { audioEngine } from '../audio/AudioEngine';
import { playCassetteClick } from '../audio/sfx';
import { useDreamStore } from '../hooks/useDreamStore';
import { dreamStore } from '../state/dreamStore';
import type { SoundscapeId } from '../state/types';

const TRACKS: { id: SoundscapeId; label: string }[] = [
  { id: 'pradera1999', label: 'PRADERA 1999' },
  { id: 'poolrooms', label: 'ECO POOLROOMS' },
  { id: 'estatica314', label: 'ESTÁTICA 3:14' },
  { id: 'arcade1998', label: 'ARCADE UV 1998' },
  { id: 'meatcore', label: 'PULSO VISCERAL' },
];

export function CassettePlayer() {
  const activeTrack = useDreamStore((s) => s.activeSoundscape);
  const slowedReverb = useDreamStore((s) => s.slowedReverb);
  const muted = useDreamStore((s) => s.audioMuted);

  const handleTrack = (id: SoundscapeId) => {
    playCassetteClick();
    dreamStore.setSoundscape(id);
    audioEngine.setSoundscape(id);
  };

  const handleSlowed = (val: number) => {
    dreamStore.setSlowedReverb(val);
    audioEngine.setSlowedReverb(val);
  };

  const handleMute = () => {
    playCassetteClick();
    const nextMuted = !muted;
    dreamStore.toggleMute();
    audioEngine.setMuted(nextMuted);
  };

  const spinDuration = `${(3.2 + slowedReverb * 3.8).toFixed(2)}s`;

  return (
    <div
      className="hud-panel hud-interactive"
      style={{
        padding: '9px 12px',
        display: 'flex',
        flexDirection: 'column',
        gap: 7,
        minWidth: 278,
      }}
    >
      {/* Cassette Header + Animated Reels SVG */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <svg width="42" height="20" viewBox="0 0 42 20" aria-hidden="true">
            <rect
              x="1"
              y="1"
              width="40"
              height="18"
              rx="2"
              fill="rgba(9,6,23,0.85)"
              stroke="var(--dream-border)"
            />
            <g
              className="reel-spin"
              style={{
                animationDuration: spinDuration,
                animationPlayState: muted ? 'paused' : 'running',
                transformOrigin: '12px 10px',
              }}
            >
              <circle cx="12" cy="10" r="5" fill="none" stroke="var(--dream-accent)" strokeWidth="1.4" />
              <line x1="12" y1="5" x2="12" y2="15" stroke="var(--dream-accent)" strokeWidth="1" />
              <line x1="7" y1="10" x2="17" y2="10" stroke="var(--dream-accent)" strokeWidth="1" />
            </g>
            <g
              className="reel-spin"
              style={{
                animationDuration: spinDuration,
                animationPlayState: muted ? 'paused' : 'running',
                transformOrigin: '30px 10px',
              }}
            >
              <circle cx="30" cy="10" r="5" fill="none" stroke="var(--dream-accent)" strokeWidth="1.4" />
              <line x1="30" y1="5" x2="30" y2="15" stroke="var(--dream-accent)" strokeWidth="1" />
              <line x1="25" y1="10" x2="35" y2="10" stroke="var(--dream-accent)" strokeWidth="1" />
            </g>
          </svg>
          <span className="font-vcr" style={{ fontSize: 10, color: 'var(--dream-accent)' }}>
            CASETE_DECK
          </span>
        </div>

        <button
          type="button"
          className={`vcr-btn ${muted ? 'danger' : ''}`}
          style={{ padding: '3px 7px', fontSize: 10 }}
          onClick={handleMute}
          aria-label={muted ? 'Activar audio' : 'Silenciar audio'}
        >
          <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M2 6H5L9 2.5V13.5L5 10H2V6Z" fill="currentColor" />
            {muted ? (
              <path d="M11 5L15 11M15 5L11 11" stroke="currentColor" strokeWidth="1.6" />
            ) : (
              <path
                d="M11.5 4.8C12.8 6 12.8 10 11.5 11.2M13.5 3C15.5 5.2 15.5 10.8 13.5 13"
                stroke="currentColor"
                strokeWidth="1.4"
              />
            )}
          </svg>
          {muted ? 'MUTE' : 'ON'}
        </button>
      </div>

      {/* Track Buttons */}
      <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap' }}>
        {TRACKS.map((track) => (
          <button
            key={track.id}
            type="button"
            className={`vcr-btn ${activeTrack === track.id ? 'active' : ''}`}
            style={{ padding: '4px 7px', fontSize: 9.5 }}
            onClick={() => handleTrack(track.id)}
          >
            {track.label}
          </button>
        ))}
      </div>

      {/* Slowed + Reverb Slider */}
      <label
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 8,
        }}
      >
        <span className="font-vcr" style={{ fontSize: 9.5, opacity: 0.85, whiteSpace: 'nowrap' }}>
          SLOWED + REVERB ({Math.round(slowedReverb * 100)}%)
        </span>
        <input
          type="range"
          min={0}
          max={1}
          step={0.01}
          value={slowedReverb}
          onChange={(e) => handleSlowed(parseFloat(e.target.value))}
          className="vcr-slider"
          style={{ width: 108 }}
        />
      </label>
    </div>
  );
}
