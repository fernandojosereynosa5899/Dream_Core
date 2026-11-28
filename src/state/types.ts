export type SceneId =
  | 'meadow'
  | 'poolrooms'
  | 'hallway'
  | 'arcade'
  | 'broken_web'
  | 'meatcore';

export type SoundscapeId =
  | 'pradera1999'
  | 'poolrooms'
  | 'estatica314'
  | 'arcade1998'
  | 'meatcore';

export type EntityId =
  | 'observer'
  | 'crt_head'
  | 'winged_eyes'
  | 'shadow_smiler'
  | 'seraph'
  | 'hanging_maw'
  | 'corrupt_crawler';

export type SecretId =
  | 'dream_within_dream'
  | 'be_not_afraid'
  | 'cursed_zapping'
  | 'dont_look_inside'
  | 'webcore_98'
  | 'wake_attempt'
  | 'broken_hyperlink'
  | 'visceral_pulse';

export type ExportAspect = '4:5' | '16:9';

export type LucidSkyTint = 'default' | 'magenta' | 'cyan' | 'golden';

export interface AnomalyLogEntry {
  id: string;
  timestamp: string;
  entityId?: EntityId;
  message: string;
}

export interface SecretToastData {
  id: SecretId;
  title: string;
  count: number;
}

export interface DreamState {
  entered: boolean;
  currentScene: SceneId;
  isAnomalyMode: boolean;
  anomalyFactor: number;
  vhsManualIntensity: number;
  lucidity: number;
  visitCount: number;
  hallwayVisitCount: number;
  sessionSeconds: number;
  discoveredEntities: Record<EntityId, number>;
  anomalyLogs: AnomalyLogEntry[];
  bestiaryOpen: boolean;
  controlsOpen: boolean;
  cinemaMode: boolean;
  activeSoundscape: SoundscapeId;
  audioMuted: boolean;
  slowedReverb: number;
  smilerIntensity: number;
  watchingEyeFlash: boolean;
  exportAspect: ExportAspect;
  currentSubtitle: string;
  portalHint: string | null;
  unlockedSecrets: SecretId[];
  secretToast: SecretToastData | null;
  bedPromptOpen: boolean;
  seraphActive: boolean;
  webcore98Active: boolean;
  bsodActive: boolean;
  lucidSkyTint: LucidSkyTint;
}

export interface PersistedMemory {
  visitCount: number;
  lucidity: number;
  discoveredEntities: Record<EntityId, number>;
  unlockedSecrets: SecretId[];
}
