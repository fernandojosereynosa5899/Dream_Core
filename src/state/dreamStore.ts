import { playSecretUnlocked } from '../audio/sfx';
import { SECRET_MAP } from './secrets';
import { applyThemeVarsToRoot } from './themeTokens';
import type {
  AnomalyLogEntry,
  DreamState,
  EntityId,
  ExportAspect,
  LucidSkyTint,
  PersistedMemory,
  SceneId,
  SecretId,
  SoundscapeId,
} from './types';

const STORAGE_KEY = 'lucid_0314_memory';

export const SCENE_NAMES: Record<SceneId, string> = {
  meadow: 'LA PRADERA DE 1999',
  poolrooms: 'NIVEL 37 — POOLROOMS',
  hallway: 'EL PASILLO SIN SALIDA',
  arcade: 'SALÓN ARCADE UV (1998)',
  broken_web: '404 // PÁGINA ROTA (1998)',
  meatcore: 'CÁMARA VISCERAL // MEATCORE',
};

function defaultDiscovered(): Record<EntityId, number> {
  return {
    observer: 0,
    crt_head: 0,
    winged_eyes: 0,
    shadow_smiler: 0,
    seraph: 0,
    hanging_maw: 0,
    corrupt_crawler: 0,
  };
}

function loadMemory(): PersistedMemory {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return {
        visitCount: 1,
        lucidity: 12,
        discoveredEntities: defaultDiscovered(),
        unlockedSecrets: [],
      };
    }
    const parsed = JSON.parse(raw) as Partial<PersistedMemory>;
    return {
      visitCount: typeof parsed.visitCount === 'number' ? parsed.visitCount + 1 : 1,
      lucidity: typeof parsed.lucidity === 'number' ? Math.max(12, parsed.lucidity) : 12,
      discoveredEntities: {
        ...defaultDiscovered(),
        ...(parsed.discoveredEntities ?? {}),
      },
      unlockedSecrets: Array.isArray(parsed.unlockedSecrets) ? parsed.unlockedSecrets : [],
    };
  } catch {
    return {
      visitCount: 1,
      lucidity: 12,
      discoveredEntities: defaultDiscovered(),
      unlockedSecrets: [],
    };
  }
}

function saveMemory(state: DreamState): void {
  try {
    const payload: PersistedMemory = {
      visitCount: state.visitCount,
      lucidity: state.lucidity,
      discoveredEntities: state.discoveredEntities,
      unlockedSecrets: state.unlockedSecrets,
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // Ignore storage quota errors in sandboxed contexts
  }
}

function formatLogTime(): string {
  const d = new Date();
  const mm = String(d.getMinutes()).padStart(2, '0');
  const ss = String(d.getSeconds()).padStart(2, '0');
  return `03:${mm}:${ss}`;
}

const initialMemory = loadMemory();

let state: DreamState = {
  entered: false,
  currentScene: 'meadow',
  isAnomalyMode: false,
  anomalyFactor: initialMemory.visitCount >= 2 ? 0.16 : 0.04,
  vhsManualIntensity: 0.34,
  lucidity: initialMemory.lucidity,
  visitCount: initialMemory.visitCount,
  hallwayVisitCount: 0,
  sessionSeconds: 0,
  discoveredEntities: initialMemory.discoveredEntities,
  anomalyLogs: [
    {
      id: 'init-0',
      timestamp: '03:14:00',
      message:
        initialMemory.visitCount >= 2
          ? `Memoria persistente activa: visita #${initialMemory.visitCount} registrada.`
          : 'Cinta iniciada. Señal estable en La Pradera de 1999.',
    },
  ],
  bestiaryOpen: false,
  controlsOpen: false,
  cinemaMode: false,
  activeSoundscape: 'pradera1999',
  audioMuted: false,
  slowedReverb: 0.22,
  smilerIntensity: 0,
  watchingEyeFlash: false,
  exportAspect: '4:5',
  currentSubtitle: 'Ya estuviste aquí en 1999, pero la puerta no tenía sombra.',
  portalHint: null,
  unlockedSecrets: initialMemory.unlockedSecrets,
  secretToast: null,
  bedPromptOpen: false,
  seraphActive: false,
  webcore98Active: false,
  bsodActive: false,
  lucidSkyTint: 'default',
};

// High-frequency mutable refs read by the 60fps Three.js loop without re-rendering React
export const liveRefs = {
  anomalyFactor: state.anomalyFactor,
  vhsManualIntensity: state.vhsManualIntensity,
  entityProximity: 0,
  cameraShake: 0,
  pointerNdcX: 0,
  pointerNdcY: 0,
  isAnomalyMode: state.isAnomalyMode,
  smilerIntensity: 0,
  glitchBurst: 0,
  seraphSky: 0,
  bedTilt: 0,
  hallwayBlackout: 0,
  heartbeatBoost: 0,
  monsterEscalation: 0,
  moveForward: 0,
  moveStrafe: 0,
  lucidSkyTint: state.lucidSkyTint as LucidSkyTint,
};

type Listener = () => void;
const listeners = new Set<Listener>();
let toastTimer: number | undefined;

function emit(): void {
  for (const listener of listeners) {
    listener();
  }
}

export const dreamStore = {
  getState(): DreamState {
    return state;
  },

  subscribe(listener: Listener): () => void {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  },

  setState(partial: Partial<DreamState>): void {
    state = { ...state, ...partial };
    if (partial.isAnomalyMode !== undefined) {
      liveRefs.isAnomalyMode = partial.isAnomalyMode;
    }
    if (partial.vhsManualIntensity !== undefined) {
      liveRefs.vhsManualIntensity = partial.vhsManualIntensity;
    }
    if (partial.anomalyFactor !== undefined) {
      liveRefs.anomalyFactor = partial.anomalyFactor;
      applyThemeVarsToRoot(partial.anomalyFactor);
    }
    if (partial.smilerIntensity !== undefined) {
      liveRefs.smilerIntensity = partial.smilerIntensity;
    }
    if (partial.lucidSkyTint !== undefined) {
      liveRefs.lucidSkyTint = partial.lucidSkyTint;
    }
    emit();
  },

  enterDream(): void {
    if (state.entered) return;
    this.setState({ entered: true });
    this.pushLog('Sujeto ha cerrado los ojos. Grabación Handycam iniciada.');
  },

  switchScene(sceneId: SceneId): void {
    const nextHallwayCount =
      sceneId === 'hallway' ? state.hallwayVisitCount + 1 : state.hallwayVisitCount;
    const suggestedTrack: SoundscapeId =
      sceneId === 'meadow'
        ? 'pradera1999'
        : sceneId === 'poolrooms'
          ? 'poolrooms'
          : sceneId === 'arcade'
            ? 'arcade1998'
            : sceneId === 'meatcore'
              ? 'meatcore'
              : 'estatica314';

    this.setState({
      currentScene: sceneId,
      hallwayVisitCount: nextHallwayCount,
      activeSoundscape: suggestedTrack,
      portalHint: null,
      bedPromptOpen: false,
    });
    liveRefs.glitchBurst = Math.max(liveRefs.glitchBurst, 0.72);
    this.pushLog(`Transición dimensional hacia ${SCENE_NAMES[sceneId]}.`);
  },

  toggleAnomalyMode(): void {
    const next = !state.isAnomalyMode;
    this.setState({ isAnomalyMode: next });
    liveRefs.glitchBurst = Math.max(liveRefs.glitchBurst, 0.58);
    this.pushLog(
      next
        ? 'Fase Anomalía 3:14 AM activada manualmente.'
        : 'Fase Sueño (Día Pastel) restaurada.'
    );
  },

  setVhsManualIntensity(val: number): void {
    const clamped = Math.max(0, Math.min(1, val));
    this.setState({ vhsManualIntensity: clamped });
  },

  toggleControls(force?: boolean): void {
    this.setState({ controlsOpen: force ?? !state.controlsOpen });
  },

  toggleCinemaMode(force?: boolean): void {
    const next = force ?? !state.cinemaMode;
    this.setState({
      cinemaMode: next,
      controlsOpen: next ? false : state.controlsOpen,
    });
  },

  pushLog(message: string, entityId?: EntityId): void {
    const entry: AnomalyLogEntry = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      timestamp: formatLogTime(),
      entityId,
      message,
    };
    const nextLogs = [entry, ...state.anomalyLogs].slice(0, 36);
    this.setState({ anomalyLogs: nextLogs });
  },

  recordEntityEncounter(entityId: EntityId, message: string, lucidityDelta = 3): void {
    const prevCount = state.discoveredEntities[entityId] ?? 0;
    const nextDiscovered = {
      ...state.discoveredEntities,
      [entityId]: prevCount + 1,
    };
    const nextLucidity = Math.min(100, state.lucidity + lucidityDelta);
    this.setState({
      discoveredEntities: nextDiscovered,
      lucidity: nextLucidity,
    });
    saveMemory(state);
    this.pushLog(message, entityId);
  },

  unlockSecret(secretId: SecretId): void {
    const meta = SECRET_MAP[secretId];
    const already = state.unlockedSecrets.includes(secretId);
    const nextSecrets = already ? state.unlockedSecrets : [...state.unlockedSecrets, secretId];

    if (!already) {
      playSecretUnlocked();
      const nextLucidity = Math.min(100, state.lucidity + 10);
      this.setState({
        unlockedSecrets: nextSecrets,
        lucidity: nextLucidity,
        secretToast: {
          id: secretId,
          title: meta.title,
          count: nextSecrets.length,
        },
      });
      saveMemory(state);
      this.pushLog(`[SECRETO ${nextSecrets.length}/6] ${meta.title}: ${meta.unlockedDesc}`);

      window.clearTimeout(toastTimer);
      toastTimer = window.setTimeout(() => {
        this.setState({ secretToast: null });
      }, 4500);
    }
  },

  setBedPromptOpen(open: boolean): void {
    this.setState({ bedPromptOpen: open });
  },

  summonSeraph(): void {
    this.setState({ seraphActive: true });
    liveRefs.seraphSky = 1;
    this.recordEntityEncounter(
      'seraph',
      'El Serafín del Obelisco descendió: "Be not afraid / No tengas miedo".',
      8
    );
    this.unlockSecret('be_not_afraid');
  },

  triggerWebcore98(active: boolean): void {
    this.setState({ webcore98Active: active });
    if (active) {
      liveRefs.glitchBurst = 0.95;
      this.pushLog('Evento Webcore 98 iniciado: colapso de ventanas en memoria.');
    }
  },

  triggerWakeBSOD(): void {
    if (state.bsodActive) return;
    this.setState({ bsodActive: true });
    liveRefs.glitchBurst = 1.0;
    this.unlockSecret('wake_attempt');
    window.setTimeout(() => {
      this.setState({ bsodActive: false, isAnomalyMode: true });
    }, 3200);
  },

  setLucidSkyTint(tint: LucidSkyTint): void {
    this.setState({ lucidSkyTint: tint });
    this.pushLog(`Clima lúcido ajustado a espectro: ${tint.toUpperCase()}.`);
  },

  setSoundscape(id: SoundscapeId): void {
    this.setState({ activeSoundscape: id });
  },

  setSlowedReverb(val: number): void {
    this.setState({ slowedReverb: Math.max(0, Math.min(1, val)) });
  },

  toggleMute(): void {
    this.setState({ audioMuted: !state.audioMuted });
  },

  toggleBestiary(force?: boolean): void {
    this.setState({ bestiaryOpen: force ?? !state.bestiaryOpen });
  },

  setSmilerIntensity(val: number): void {
    const clamped = Math.max(0, Math.min(1, val));
    if (Math.abs(clamped - state.smilerIntensity) > 0.015 || clamped === 0) {
      this.setState({ smilerIntensity: clamped });
    } else {
      liveRefs.smilerIntensity = clamped;
    }
  },

  triggerWatchingEyeFlash(): void {
    this.setState({ watchingEyeFlash: true });
    liveRefs.glitchBurst = 1.0;
    this.pushLog('Anomalía de pestaña detectada: ojo observador en retorno.');
    window.setTimeout(() => {
      this.setState({ watchingEyeFlash: false });
    }, 1150);
  },

  setExportAspect(aspect: ExportAspect): void {
    this.setState({ exportAspect: aspect });
  },

  setCurrentSubtitle(text: string): void {
    this.setState({ currentSubtitle: text });
  },

  setPortalHint(hint: string | null): void {
    if (state.portalHint !== hint) {
      this.setState({ portalHint: hint });
    }
  },

  tickSessionSecond(): void {
    const next = state.sessionSeconds + 1;
    state = { ...state, sessionSeconds: next };
    if (next === 90) {
      this.pushLog('Umbral temporal de 90s superado. Corrupción ambiental en aumento.');
    }
    emit();
  },

  syncAnomalyFactorFromLoop(value: number): void {
    const clamped = Math.max(0, Math.min(1, value));
    liveRefs.anomalyFactor = clamped;
    applyThemeVarsToRoot(clamped);
    if (Math.abs(clamped - state.anomalyFactor) > 0.025) {
      state = { ...state, anomalyFactor: clamped };
      emit();
    }
  },
};

saveMemory(state);
applyThemeVarsToRoot(state.anomalyFactor);
