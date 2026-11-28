import { useEffect, useState } from 'react';
import { playBsodBuzz, playCassetteClick, playPortalTransition, playWin98Chime } from '../audio/sfx';
import type { DreamEngine } from '../engine/DreamEngine';
import { useDreamStore } from '../hooks/useDreamStore';
import { SCENE_NAMES, dreamStore } from '../state/dreamStore';
import type { SceneId } from '../state/types';
import { captureDreamPNG } from '../utils/dreamExporter';
import { CassettePlayer } from './CassettePlayer';
import { TouchMovePad } from './TouchMovePad';

interface HandycamHUDProps {
  engineRef: React.RefObject<DreamEngine | null>;
}

const SCENE_TABS: { id: SceneId; short: string }[] = [
  { id: 'meadow', short: 'PRADERA' },
  { id: 'poolrooms', short: 'NIVEL 37' },
  { id: 'hallway', short: 'PASILLO' },
  { id: 'arcade', short: 'ARCADE UV' },
  { id: 'broken_web', short: '404 ROTA' },
  { id: 'meatcore', short: 'MEATCORE' },
];

export function HandycamHUD({ engineRef }: HandycamHUDProps) {
  const entered = useDreamStore((s) => s.entered);
  const currentScene = useDreamStore((s) => s.currentScene);
  const isAnomalyMode = useDreamStore((s) => s.isAnomalyMode);
  const anomalyFactor = useDreamStore((s) => s.anomalyFactor);
  const vhsManual = useDreamStore((s) => s.vhsManualIntensity);
  const lucidity = useDreamStore((s) => s.lucidity);
  const visitCount = useDreamStore((s) => s.visitCount);
  const hallwayVisitCount = useDreamStore((s) => s.hallwayVisitCount);
  const discovered = useDreamStore((s) => s.discoveredEntities);
  const unlockedSecrets = useDreamStore((s) => s.unlockedSecrets);
  const controlsOpen = useDreamStore((s) => s.controlsOpen);
  const cinemaMode = useDreamStore((s) => s.cinemaMode);
  const bedPromptOpen = useDreamStore((s) => s.bedPromptOpen);
  const exportAspect = useDreamStore((s) => s.exportAspect);
  const portalHint = useDreamStore((s) => s.portalHint);

  const [frameCount, setFrameCount] = useState(99);
  const [argCode, setArgCode] = useState('');

  useEffect(() => {
    const id = window.setInterval(() => {
      setFrameCount((prev) => (prev + 1) % 100);
    }, 180);
    return () => window.clearInterval(id);
  }, []);

  if (!entered) return null;

  const submitArgCode = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = argCode.trim().toUpperCase();
    setArgCode('');
    if (cleaned === '0314') {
      playWin98Chime();
      dreamStore.triggerWebcore98(true);
      dreamStore.toggleControls(false);
    } else if (cleaned === 'DESPIERTA') {
      playBsodBuzz();
      dreamStore.triggerWakeBSOD();
      dreamStore.toggleControls(false);
    } else if (cleaned) {
      playCassetteClick();
      dreamStore.pushLog(`Código ARG "${cleaned}" rechazado por la cinta.`);
    }
  };

  const batteryLevel = Math.max(12, Math.round(92 - anomalyFactor * 64));
  const discoveredCount = Object.values(discovered).filter((v) => v > 0).length;
  const formattedFrames =
    anomalyFactor > 0.72 && frameCount % 7 === 0
      ? '??'
      : String(frameCount).padStart(2, '0');

  const handleSceneSelect = (id: SceneId) => {
    if (id === currentScene) return;
    playPortalTransition();
    dreamStore.switchScene(id);
    engineRef.current?.syncScene(id);
  };

  const handleExport = () => {
    if (!engineRef.current) return;
    captureDreamPNG(engineRef.current, exportAspect);
  };

  return (
    <>
      {/* Handycam Reticle Corners */}
      <div className="hud-corner-bracket hud-corner-tl" />
      <div className="hud-corner-bracket hud-corner-tr" />
      <div className="hud-corner-bracket hud-corner-bl" />
      <div className="hud-corner-bracket hud-corner-br" />

      {/* Center Raycast Hover Hint */}
      {!cinemaMode && portalHint && <div className="portal-hint">{portalHint}</div>}

      {/* Secret 1: Solitary Bed Confirmation Prompt */}
      {bedPromptOpen && (
        <div className="hud-panel hud-interactive bed-prompt">
          <p className="font-dream" style={{ fontSize: 22, margin: '0 0 14px 0' }}>
            ¿Acostarse un momento?
          </p>
          <div style={{ display: 'flex', gap: 10, justifyContent: 'center' }}>
            <button
              type="button"
              className="vcr-btn active"
              onClick={() => engineRef.current?.triggerBedSleepSequence()}
            >
              SÍ, CERRAR LOS OJOS
            </button>
            <button
              type="button"
              className="vcr-btn"
              onClick={() => dreamStore.setBedPromptOpen(false)}
            >
              AÚN NO
            </button>
          </div>
        </div>
      )}

      <div className="hud-overlay">
        {/* TOP BAR — Clean floating VCR text directly over canvas (no opaque boxes) */}
        <div className="hud-top-row">
          {/* Top-Left: Floating Timecode + Level */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <span className="vcr-floating-text" style={{ fontSize: 16, fontWeight: 700, color: '#FFFCE8' }}>
                PLAY ► 03:14:{formattedFrames}
              </span>
              <span
                className="vcr-floating-text vcr-blink"
                style={{
                  fontSize: 11.5,
                  color: '#ff4d6d',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 5,
                }}
              >
                <svg width="8" height="8" viewBox="0 0 8 8" aria-hidden="true">
                  <circle cx="4" cy="4" r="4" fill="currentColor" />
                </svg>
                REC
              </span>
            </div>
            {!cinemaMode && (
              <div
                className="vcr-floating-text"
                style={{ fontSize: 11, color: '#7DF9FF', marginTop: 3 }}
              >
                {SCENE_NAMES[currentScene]} // VISITA #{visitCount}
                {currentScene === 'hallway' ? ` (CICLO ${hallwayVisitCount})` : ''}
              </div>
            )}
          </div>

          {/* Top-Right: Floating Lucidity, Battery SVG & Cinema Mode Icon */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            {!cinemaMode && (
              <>
                <span className="vcr-floating-text" style={{ fontSize: 11.5, color: '#FFFCE8' }}>
                  LUCIDEZ {lucidity}%
                </span>
                <span
                  className="vcr-floating-text"
                  style={{
                    fontSize: 11.5,
                    color: anomalyFactor > 0.5 ? '#ff6b8b' : '#FFFCE8',
                  }}
                >
                  ANOMALÍA {Math.round(anomalyFactor * 100)}%
                </span>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                  <svg width="26" height="13" viewBox="0 0 28 14" aria-label={`Batería ${batteryLevel}%`}>
                    <rect
                      x="1"
                      y="1"
                      width="23"
                      height="12"
                      rx="1.5"
                      fill="none"
                      stroke="#FFFCE8"
                      strokeWidth="1.4"
                    />
                    <rect x="24" y="4" width="3" height="6" fill="#FFFCE8" />
                    <rect
                      x="3"
                      y="3"
                      width={Math.max(2, (19 * batteryLevel) / 100)}
                      height="8"
                      fill={batteryLevel < 35 ? '#FF003C' : '#7DF9FF'}
                    />
                  </svg>
                  <span className="vcr-floating-text" style={{ fontSize: 10.5 }}>
                    {batteryLevel}%
                  </span>
                </div>
              </>
            )}

            {/* Minimal SVG Cinema Mode Toggle (also hotkey H) */}
            <button
              type="button"
              className="vcr-btn hud-interactive"
              style={{
                padding: '4px 7px',
                background: 'rgba(9, 6, 23, 0.42)',
                borderColor: cinemaMode ? '#00F0FF' : 'rgba(255, 252, 232, 0.35)',
              }}
              onClick={() => dreamStore.toggleCinemaMode()}
              title="Modo Cine (Tecla H)"
              aria-label="Alternar Modo Cine"
            >
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path
                  d="M1 8C3 4.5 5.5 3 8 3C10.5 3 13 4.5 15 8C13 11.5 10.5 13 8 13C5.5 13 3 11.5 1 8Z"
                  stroke="currentColor"
                  strokeWidth="1.3"
                />
                <circle cx="8" cy="8" r="2.2" fill="currentColor" />
              </svg>
            </button>
          </div>
        </div>

        {/* BOTTOM BAR — Hidden completely in Cinema Mode */}
        {!cinemaMode && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <TouchMovePad />
            {/* Expandable [ CONTROLES ] drawer (collapsed by default) */}
            {controlsOpen && (
              <div className="hud-panel hud-interactive controls-popover liminal-scroll">
                <CassettePlayer />

                <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap' }}>
                  {SCENE_TABS.map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      className={`vcr-btn ${currentScene === tab.id ? 'active' : ''}`}
                      style={{ padding: '5px 8px', fontSize: 10 }}
                      onClick={() => handleSceneSelect(tab.id)}
                    >
                      {tab.short}
                    </button>
                  ))}
                </div>

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, flexWrap: 'wrap' }}>
                  <button
                    type="button"
                    className={`vcr-btn ${isAnomalyMode ? 'danger' : 'active'}`}
                    style={{ padding: '5px 8px', fontSize: 10 }}
                    onClick={() => {
                      playCassetteClick();
                      dreamStore.toggleAnomalyMode();
                    }}
                  >
                    {isAnomalyMode ? 'MODO: 3:14 AM' : 'MODO: DÍA PASTEL'}
                  </button>

                  <label style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <span className="font-vcr" style={{ fontSize: 9.5, opacity: 0.85 }}>
                      VHS {Math.round(vhsManual * 100)}%
                    </span>
                    <input
                      type="range"
                      min={0}
                      max={1}
                      step={0.01}
                      value={vhsManual}
                      onChange={(e) => dreamStore.setVhsManualIntensity(parseFloat(e.target.value))}
                      className="vcr-slider"
                      style={{ width: 84 }}
                    />
                  </label>
                </div>

                {/* Mobile-friendly ARG Code input */}
                <form
                  onSubmit={submitArgCode}
                  style={{ display: 'flex', gap: 6, alignItems: 'center', borderTop: '1px solid var(--dream-border)', paddingTop: 8 }}
                >
                  <input
                    type="text"
                    value={argCode}
                    onChange={(e) => setArgCode(e.target.value)}
                    placeholder="CÓDIGO ARG..."
                    aria-label="Código ARG"
                    style={{
                      flex: 1,
                      minWidth: 0,
                      background: 'rgba(0,0,0,0.65)',
                      color: '#FFFCE8',
                      border: '1px solid var(--dream-border)',
                      padding: '6px 8px',
                      fontFamily: '"Courier New", monospace',
                      fontSize: 11,
                    }}
                  />
                  <button type="submit" className="vcr-btn active" style={{ padding: '6px 9px', fontSize: 10 }}>
                    ENVIAR
                  </button>
                </form>
              </div>
            )}

            {/* Minimalist 3-Button Bottom Row */}
            <div className="hud-bottom-row">
              <div className="hud-interactive" style={{ display: 'flex', gap: 8 }}>
                <button
                  type="button"
                  className={`vcr-btn ${controlsOpen ? 'active' : ''}`}
                  onClick={() => {
                    playCassetteClick();
                    dreamStore.toggleControls();
                  }}
                >
                  [ CONTROLES ]
                </button>
              </div>

              <div className="hud-interactive" style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                <button
                  type="button"
                  className="vcr-btn"
                  onClick={() => {
                    playCassetteClick();
                    dreamStore.toggleBestiary(true);
                  }}
                >
                  [ BESTIARIO {discoveredCount}/7 · {unlockedSecrets.length}/8 ]
                </button>

                <button
                  type="button"
                  className="vcr-btn"
                  style={{ padding: '6px 8px', fontSize: 10 }}
                  onClick={() => {
                    playCassetteClick();
                    dreamStore.setExportAspect(exportAspect === '4:5' ? '16:9' : '4:5');
                  }}
                  title="Cambiar relación de aspecto"
                >
                  {exportAspect}
                </button>

                <button type="button" className="vcr-btn active" onClick={handleExport}>
                  <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <rect x="1.5" y="3.5" width="13" height="10" stroke="currentColor" strokeWidth="1.4" />
                    <circle cx="8" cy="8.5" r="2.6" stroke="currentColor" strokeWidth="1.4" />
                    <rect x="5" y="1.5" width="6" height="2" fill="currentColor" />
                  </svg>
                  [ CAPTURAR PNG ]
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
