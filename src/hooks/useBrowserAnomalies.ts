import { useEffect } from 'react';
import { playBsodBuzz, playSmilerFlee, playTabReturnGlitch, playWin98Chime } from '../audio/sfx';
import { dreamStore } from '../state/dreamStore';

const DEFAULT_TITLE = 'LUCID_03:14 // ARCHIVO LIMINAL';
const ABANDONED_TITLE = '¿Por qué me dejaste solo?';

export function useBrowserAnomalies(): void {
  useEffect(() => {
    let wasHidden = false;
    let titleTimer: number | undefined;
    let keyBuffer = '';

    const handleVisibility = () => {
      if (document.hidden) {
        wasHidden = true;
      } else if (wasHidden) {
        wasHidden = false;
        document.title = ABANDONED_TITLE;
        playTabReturnGlitch();
        dreamStore.triggerWatchingEyeFlash();

        window.clearTimeout(titleTimer);
        titleTimer = window.setTimeout(() => {
          document.title = DEFAULT_TITLE;
        }, 5000);
      }
    };

    document.addEventListener('visibilitychange', handleVisibility);

    let lastActivity = performance.now();
    let smilerLogged = false;

    const handleActivity = () => {
      const currentSmiler = dreamStore.getState().smilerIntensity;
      if (currentSmiler > 0.08) {
        playSmilerFlee();
        dreamStore.recordEntityEncounter(
          'shadow_smiler',
          'El Smiler de las Sombras huyó bruscamente al detectar movimiento.',
          6
        );
      }
      lastActivity = performance.now();
      smilerLogged = false;
      if (currentSmiler > 0) {
        dreamStore.setSmilerIntensity(0);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      handleActivity();

      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;

      const state = dreamStore.getState();
      if (!state.entered) return;

      // Key H toggles Cinema Mode
      if (e.key === 'h' || e.key === 'H') {
        dreamStore.toggleCinemaMode();
        return;
      }

      if (e.key.length === 1) {
        keyBuffer = (keyBuffer + e.key.toUpperCase()).slice(-16);

        if (keyBuffer.endsWith('0314')) {
          keyBuffer = '';
          playWin98Chime();
          dreamStore.triggerWebcore98(true);
        } else if (keyBuffer.endsWith('DESPIERTA')) {
          keyBuffer = '';
          playBsodBuzz();
          dreamStore.triggerWakeBSOD();
        }
      }
    };

    window.addEventListener('pointermove', handleActivity, { passive: true });
    window.addEventListener('pointerdown', handleActivity, { passive: true });
    window.addEventListener('keydown', handleKeyDown);

    const secondTicker = window.setInterval(() => {
      if (dreamStore.getState().entered) {
        dreamStore.tickSessionSecond();
      }
    }, 1000);

    const smilerTicker = window.setInterval(() => {
      const state = dreamStore.getState();
      if (!state.entered || state.bestiaryOpen) {
        lastActivity = performance.now();
        return;
      }
      const idleSec = (performance.now() - lastActivity) / 1000;
      if (idleSec > 10) {
        const nextIntensity = Math.min(1, (idleSec - 10) / 5.5);
        dreamStore.setSmilerIntensity(nextIntensity);
        if (nextIntensity > 0.45 && !smilerLogged) {
          smilerLogged = true;
          dreamStore.pushLog(
            'Advertencia: presencia fosforescente emergiendo desde los bordes oscuros.',
            'shadow_smiler'
          );
        }
      }
    }, 120);

    return () => {
      document.removeEventListener('visibilitychange', handleVisibility);
      window.removeEventListener('pointermove', handleActivity);
      window.removeEventListener('pointerdown', handleActivity);
      window.removeEventListener('keydown', handleKeyDown);
      window.clearInterval(secondTicker);
      window.clearInterval(smilerTicker);
      window.clearTimeout(titleTimer);
      document.title = DEFAULT_TITLE;
    };
  }, []);
}
