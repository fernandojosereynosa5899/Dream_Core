import { playCassetteClick, playWin98Chime } from '../audio/sfx';
import type { DreamEngine } from '../engine/DreamEngine';
import { BESTIARY_ENTRIES } from '../entities/bestiaryData';
import { useDreamStore } from '../hooks/useDreamStore';
import { dreamStore } from '../state/dreamStore';
import { SECRET_LIST } from '../state/secrets';
import type { LucidSkyTint } from '../state/types';
import { EntityPreviewCanvas } from './EntityPreviewCanvas';

interface BestiaryDrawerProps {
  engineRef: React.RefObject<DreamEngine | null>;
}

const TINT_ORDER: LucidSkyTint[] = ['default', 'magenta', 'cyan', 'golden'];

export function BestiaryDrawer({ engineRef }: BestiaryDrawerProps) {
  const open = useDreamStore((s) => s.bestiaryOpen);
  const lucidity = useDreamStore((s) => s.lucidity);
  const discovered = useDreamStore((s) => s.discoveredEntities);
  const unlockedSecrets = useDreamStore((s) => s.unlockedSecrets);
  const lucidTint = useDreamStore((s) => s.lucidSkyTint);
  const logs = useDreamStore((s) => s.anomalyLogs);

  if (!open) return null;

  const allSecretsUnlocked = unlockedSecrets.length >= SECRET_LIST.length;

  const cycleTint = () => {
    playCassetteClick();
    const idx = TINT_ORDER.indexOf(lucidTint);
    const next = TINT_ORDER[(idx + 1) % TINT_ORDER.length];
    dreamStore.setLucidSkyTint(next);
  };

  return (
    <aside className="bestiary-drawer hud-panel" aria-label="Bestiario Corrupto">
      <div className="bestiary-header">
        <div>
          <div className="font-vcr" style={{ fontSize: 11, color: 'var(--dream-accent)' }}>
            ARCHIVO_CLASIFICADO // 03:14
          </div>
          <h2 className="font-dream" style={{ fontSize: 24, margin: '2px 0 0 0' }}>
            Bestiario Corrupto
          </h2>
        </div>
        <button
          type="button"
          onClick={() => dreamStore.toggleBestiary(false)}
          className="vcr-btn danger"
        >
          [CERRAR]
        </button>
      </div>

      <div className="bestiary-body liminal-scroll">
        <div
          className="font-vcr"
          style={{
            fontSize: 10.5,
            display: 'flex',
            justifyContent: 'space-between',
            padding: '8px 12px',
            background: 'rgba(0,0,0,0.45)',
            border: '1px solid var(--dream-border)',
            gap: 8,
            flexWrap: 'wrap',
          }}
        >
          <span>LUCIDEZ: {lucidity}%</span>
          <span style={{ color: 'var(--dream-accent)' }}>
            ENTIDADES: {Object.values(discovered).filter((v) => v > 0).length}/7
          </span>
          <span style={{ color: '#F7C6D9' }}>
            SECRETOS: {unlockedSecrets.length}/8
          </span>
        </div>

        {/* Bonus Total Lucid Dream Mode when all 6 secrets are unlocked */}
        {allSecretsUnlocked && (
          <section
            style={{
              padding: 12,
              background: 'linear-gradient(135deg, rgba(255,45,240,0.16), rgba(0,240,255,0.14))',
              border: '1px solid #00F0FF',
              display: 'flex',
              flexDirection: 'column',
              gap: 8,
            }}
          >
            <div className="font-vcr" style={{ fontSize: 11, color: '#00F0FF', fontWeight: 700 }}>
              MODO SUEÑO LÚCIDO TOTAL DESBLOQUEADO
            </div>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              <button
                type="button"
                className="vcr-btn active"
                onClick={() => engineRef.current?.summonSeraphNow()}
              >
                INVOCAR SERAFÍN
              </button>
              <button
                type="button"
                className="vcr-btn"
                onClick={() => {
                  playWin98Chime();
                  dreamStore.triggerWebcore98(true);
                  dreamStore.toggleBestiary(false);
                }}
              >
                CASCADA WIN98
              </button>
              <button type="button" className="vcr-btn" onClick={cycleTint}>
                CLIMA: {lucidTint.toUpperCase()}
              </button>
            </div>
          </section>
        )}

        {/* Secrets ARG Tracker */}
        <section style={{ padding: 10, background: 'rgba(0,0,0,0.45)', border: '1px solid var(--dream-border)' }}>
          <div className="font-vcr" style={{ fontSize: 11, color: '#00F0FF', marginBottom: 8 }}>
            SECRETOS DESCUBIERTOS: {unlockedSecrets.length} / 8
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            {SECRET_LIST.map((sec) => {
              const found = unlockedSecrets.includes(sec.id);
              return (
                <div
                  key={sec.id}
                  style={{
                    padding: '6px 8px',
                    background: 'rgba(9,6,23,0.72)',
                    borderLeft: `2px solid ${found ? '#8EE4AF' : '#FF4D6D'}`,
                    fontSize: 11,
                  }}
                >
                  <div className="font-vcr" style={{ fontSize: 10, color: found ? '#8EE4AF' : '#F7C6D9' }}>
                    {sec.code} // {found ? sec.title : '[BLOQUEADO]'}
                  </div>
                  <div style={{ fontSize: 11, opacity: 0.8, marginTop: 2 }}>
                    {found ? sec.unlockedDesc : `Pista: ${sec.hint}`}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {BESTIARY_ENTRIES.map((entry) => {
          const encounters = discovered[entry.id] ?? 0;
          const isDeclassified = lucidity >= entry.requiredLucidity;

          return (
            <article key={entry.id} className="bestiary-card">
              <div className="bestiary-card-top">
                <EntityPreviewCanvas entityId={entry.id} unlocked={isDeclassified} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div
                    className="font-vcr"
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      fontSize: 10,
                      gap: 6,
                    }}
                  >
                    <span style={{ color: 'var(--dream-accent)' }}>{entry.code}</span>
                    <span style={{ color: 'var(--dream-danger)' }}>
                      AVISTAMIENTOS: {encounters}
                    </span>
                  </div>
                  <h3 className="font-dream" style={{ fontSize: 19, margin: '4px 0 2px 0' }}>
                    {entry.name}
                  </h3>
                  <p className="font-vcr" style={{ fontSize: 10, opacity: 0.72, margin: 0 }}>
                    {entry.classification}
                  </p>
                  <div className="font-vcr" style={{ fontSize: 10, marginTop: 8 }}>
                    {isDeclassified ? (
                      <span style={{ color: '#8EE4AF' }}>EXPEDIENTE DESCLASIFICADO</span>
                    ) : (
                      <span style={{ color: '#F7C6D9' }}>
                        REQUIERE LUCIDEZ {entry.requiredLucidity}%
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <p style={{ fontSize: 12, lineHeight: 1.5, margin: 0, opacity: 0.92 }}>
                {entry.summary}
              </p>
              <p
                style={{
                  fontSize: 11,
                  lineHeight: 1.45,
                  margin: 0,
                  opacity: 0.78,
                  borderLeft: '2px solid var(--dream-accent)',
                  paddingLeft: 10,
                }}
              >
                {entry.behavior}
              </p>

              <div
                className="font-vcr"
                style={{
                  padding: '8px 10px',
                  fontSize: 10.5,
                  lineHeight: 1.45,
                  background: 'rgba(0,0,0,0.62)',
                  border: '1px dashed var(--dream-danger)',
                }}
              >
                {isDeclassified ? (
                  <span>{entry.classifiedNote}</span>
                ) : (
                  <span style={{ color: 'var(--dream-danger)' }}>
                    [DATOS CORRUPTOS // DISUELVE OJOS ALADOS PARA ELEVAR LUCIDEZ A{' '}
                    {entry.requiredLucidity}%]
                  </span>
                )}
              </div>
            </article>
          );
        })}

        <section style={{ paddingTop: 10, borderTop: '1px solid var(--dream-border)' }}>
          <h3 className="font-vcr" style={{ fontSize: 11, color: 'var(--dream-accent)', margin: '0 0 8px 0' }}>
            BITÁCORA DE ANOMALÍAS EN VIVO
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            {logs.map((log) => (
              <div
                key={log.id}
                className="font-vcr"
                style={{
                  fontSize: 10,
                  lineHeight: 1.4,
                  padding: '6px 8px',
                  background: 'rgba(0,0,0,0.55)',
                  borderLeft: '2px solid var(--dream-danger)',
                }}
              >
                <span style={{ color: 'var(--dream-accent)', marginRight: 6 }}>
                  [{log.timestamp}]
                </span>
                <span>{log.message}</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </aside>
  );
}
