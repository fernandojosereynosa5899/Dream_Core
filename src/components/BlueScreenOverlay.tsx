import { useDreamStore } from '../hooks/useDreamStore';

export function BlueScreenOverlay() {
  const active = useDreamStore((s) => s.bsodActive);
  if (!active) return null;

  return (
    <div className="bsod-overlay" role="alert">
      <div
        style={{
          background: '#e8f1f2',
          color: '#041484',
          padding: '4px 16px',
          fontWeight: 700,
          fontSize: 14,
          marginBottom: 24,
        }}
      >
        LUCID_OS // EXCEPCIÓN CRÍTICA
      </div>
      <p style={{ maxWidth: 640, fontSize: 18, lineHeight: 1.7, margin: 0 }}>
        ERROR 03:14 — NO SE ENCONTRÓ LA SALIDA. SIGUES AQUÍ.
      </p>
      <p style={{ maxWidth: 640, fontSize: 13, opacity: 0.85, marginTop: 18, lineHeight: 1.6 }}>
        Se intentó abortar el sueño desde memoria volátil. El archivo liminal ha bloqueado el retorno.
        <br />
        Restaurando grabación VHS...
      </p>
    </div>
  );
}
