import type { SceneId } from '../state/types';
import { audioEngine } from './AudioEngine';

export function playCassetteClick(): void {
  const ctx = audioEngine.getContext();
  const out = audioEngine.getSfxBus();
  if (!ctx || !out) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.type = 'square';
  osc.frequency.setValueAtTime(160, now);
  osc.frequency.exponentialRampToValueAtTime(55, now + 0.045);

  g.gain.setValueAtTime(0.18, now);
  g.gain.exponentialRampToValueAtTime(0.001, now + 0.05);

  osc.connect(g);
  g.connect(out);
  osc.start(now);
  osc.stop(now + 0.06);
}

export function playPortalTransition(): void {
  const ctx = audioEngine.getContext();
  const out = audioEngine.getSfxBus();
  if (!ctx || !out) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(180, now);
  osc.frequency.exponentialRampToValueAtTime(720, now + 0.35);

  g.gain.setValueAtTime(0.001, now);
  g.gain.linearRampToValueAtTime(0.18, now + 0.06);
  g.gain.exponentialRampToValueAtTime(0.001, now + 0.55);

  osc.connect(g);
  g.connect(out);
  osc.start(now);
  osc.stop(now + 0.58);
}

export function playWingedEyeDissolve(): void {
  const ctx = audioEngine.getContext();
  const out = audioEngine.getSfxBus();
  if (!ctx || !out) return;

  const now = ctx.currentTime;
  const freqs = [880, 1174.66, 1567.98];
  freqs.forEach((f, idx) => {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(f, now + idx * 0.04);
    osc.frequency.exponentialRampToValueAtTime(f * 1.4, now + idx * 0.04 + 0.35);

    g.gain.setValueAtTime(0.001, now + idx * 0.04);
    g.gain.linearRampToValueAtTime(0.11, now + idx * 0.04 + 0.02);
    g.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.04 + 0.45);

    osc.connect(g);
    g.connect(out);
    osc.start(now + idx * 0.04);
    osc.stop(now + idx * 0.04 + 0.48);
  });
}

export function playObserverTension(): void {
  const ctx = audioEngine.getContext();
  const out = audioEngine.getSfxBus();
  if (!ctx || !out) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.type = 'sawtooth';
  osc.frequency.setValueAtTime(72, now);
  osc.frequency.linearRampToValueAtTime(98, now + 0.45);

  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.value = 340;

  g.gain.setValueAtTime(0.001, now);
  g.gain.linearRampToValueAtTime(0.14, now + 0.08);
  g.gain.exponentialRampToValueAtTime(0.001, now + 0.65);

  osc.connect(filter);
  filter.connect(g);
  g.connect(out);
  osc.start(now);
  osc.stop(now + 0.7);
}

export function playSmilerFlee(): void {
  const ctx = audioEngine.getContext();
  const out = audioEngine.getSfxBus();
  if (!ctx || !out) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.type = 'sawtooth';
  osc.frequency.setValueAtTime(620, now);
  osc.frequency.exponentialRampToValueAtTime(65, now + 0.32);

  g.gain.setValueAtTime(0.22, now);
  g.gain.exponentialRampToValueAtTime(0.001, now + 0.36);

  osc.connect(g);
  g.connect(out);
  osc.start(now);
  osc.stop(now + 0.38);
}

export function playCameraShutter(): void {
  const ctx = audioEngine.getContext();
  const out = audioEngine.getSfxBus();
  if (!ctx || !out) return;

  const now = ctx.currentTime;
  const len = Math.floor(ctx.sampleRate * 0.06);
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < len; i++) {
    data[i] = (Math.random() * 2 - 1) * (1 - i / len);
  }
  const src = ctx.createBufferSource();
  src.buffer = buf;

  const filter = ctx.createBiquadFilter();
  filter.type = 'highpass';
  filter.frequency.value = 1400;

  const g = ctx.createGain();
  g.gain.value = 0.28;

  src.connect(filter);
  filter.connect(g);
  g.connect(out);
  src.start(now);
}

export function playTabReturnGlitch(): void {
  const ctx = audioEngine.getContext();
  const out = audioEngine.getSfxBus();
  if (!ctx || !out) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.type = 'square';
  osc.frequency.setValueAtTime(110, now);
  osc.frequency.setValueAtTime(390, now + 0.08);
  osc.frequency.setValueAtTime(84, now + 0.16);

  g.gain.setValueAtTime(0.16, now);
  g.gain.exponentialRampToValueAtTime(0.001, now + 0.42);

  osc.connect(g);
  g.connect(out);
  osc.start(now);
  osc.stop(now + 0.45);
}

export function playSecretUnlocked(): void {
  const ctx = audioEngine.getContext();
  const out = audioEngine.getSfxBus();
  if (!ctx || !out) return;

  const now = ctx.currentTime;
  const notes = [523.25, 659.25, 783.99, 987.77, 1174.66];
  notes.forEach((f, idx) => {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(f, now + idx * 0.08);
    g.gain.setValueAtTime(0.001, now + idx * 0.08);
    g.gain.linearRampToValueAtTime(0.11, now + idx * 0.08 + 0.02);
    g.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.08 + 0.75);
    osc.connect(g);
    g.connect(out);
    osc.start(now + idx * 0.08);
    osc.stop(now + idx * 0.08 + 0.8);
  });
}

export function playSeraphChoir(): void {
  const ctx = audioEngine.getContext();
  const out = audioEngine.getSfxBus();
  if (!ctx || !out) return;

  const now = ctx.currentTime;
  const freqs = [220, 277.18, 329.63, 440, 554.37, 659.25];
  freqs.forEach((f, i) => {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = i % 2 === 0 ? 'triangle' : 'sine';
    osc.frequency.setValueAtTime(f, now);
    osc.detune.setValueAtTime((i - 2.5) * 9, now);

    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(0.075, now + 0.85);
    g.gain.exponentialRampToValueAtTime(0.001, now + 3.6);

    osc.connect(g);
    g.connect(out);
    osc.start(now);
    osc.stop(now + 3.7);
  });
}

export function playSmpteTone(): void {
  const ctx = audioEngine.getContext();
  const out = audioEngine.getSfxBus();
  if (!ctx || !out) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(1000, now);
  g.gain.setValueAtTime(0.001, now);
  g.gain.linearRampToValueAtTime(0.09, now + 0.02);
  g.gain.exponentialRampToValueAtTime(0.001, now + 0.48);
  osc.connect(g);
  g.connect(out);
  osc.start(now);
  osc.stop(now + 0.5);
}

export function playPowerCutThud(): void {
  const ctx = audioEngine.getContext();
  const out = audioEngine.getSfxBus();
  if (!ctx || !out) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(135, now);
  osc.frequency.exponentialRampToValueAtTime(34, now + 0.28);
  g.gain.setValueAtTime(0.35, now);
  g.gain.exponentialRampToValueAtTime(0.001, now + 0.42);
  osc.connect(g);
  g.connect(out);
  osc.start(now);
  osc.stop(now + 0.45);
}

export function playSyntheticWhisper(): void {
  const ctx = audioEngine.getContext();
  const out = audioEngine.getSfxBus();
  if (!ctx || !out) return;

  const now = ctx.currentTime;
  const len = Math.floor(ctx.sampleRate * 1.4);
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < len; i++) {
    data[i] = Math.random() * 2 - 1;
  }

  const src = ctx.createBufferSource();
  src.buffer = buf;

  const filter = ctx.createBiquadFilter();
  filter.type = 'bandpass';
  filter.Q.value = 4.2;
  filter.frequency.setValueAtTime(750, now);
  filter.frequency.linearRampToValueAtTime(1650, now + 0.65);
  filter.frequency.linearRampToValueAtTime(520, now + 1.35);

  const g = ctx.createGain();
  g.gain.setValueAtTime(0.001, now);
  g.gain.linearRampToValueAtTime(0.14, now + 0.25);
  g.gain.exponentialRampToValueAtTime(0.001, now + 1.38);

  src.connect(filter);
  filter.connect(g);
  g.connect(out);
  src.start(now);
}

export function playWin98Chime(): void {
  const ctx = audioEngine.getContext();
  const out = audioEngine.getSfxBus();
  if (!ctx || !out) return;

  const now = ctx.currentTime;
  const chord = [392.0, 493.88, 587.33, 783.99];
  chord.forEach((f, i) => {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(f, now + i * 0.09);
    g.gain.setValueAtTime(0.001, now + i * 0.09);
    g.gain.linearRampToValueAtTime(0.1, now + i * 0.09 + 0.02);
    g.gain.exponentialRampToValueAtTime(0.001, now + i * 0.09 + 0.65);
    osc.connect(g);
    g.connect(out);
    osc.start(now + i * 0.09);
    osc.stop(now + i * 0.09 + 0.7);
  });
}

export function playBsodBuzz(): void {
  const ctx = audioEngine.getContext();
  const out = audioEngine.getSfxBus();
  if (!ctx || !out) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.type = 'sawtooth';
  osc.frequency.setValueAtTime(118, now);
  osc.frequency.setValueAtTime(59, now + 0.12);
  g.gain.setValueAtTime(0.16, now);
  g.gain.exponentialRampToValueAtTime(0.001, now + 0.45);
  osc.connect(g);
  g.connect(out);
  osc.start(now);
  osc.stop(now + 0.48);
}

export function playHeartbeatThump(): void {
  const ctx = audioEngine.getContext();
  const out = audioEngine.getSfxBus();
  if (!ctx || !out) return;

  const now = ctx.currentTime;
  for (const [offset, amp] of [
    [0, 0.42],
    [0.2, 0.28],
  ] as const) {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(105, now + offset);
    osc.frequency.exponentialRampToValueAtTime(28, now + offset + 0.22);
    g.gain.setValueAtTime(0.001, now + offset);
    g.gain.linearRampToValueAtTime(amp, now + offset + 0.02);
    g.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.28);
    osc.connect(g);
    g.connect(out);
    osc.start(now + offset);
    osc.stop(now + offset + 0.3);
  }
}

export function playGlitchTearSfx(): void {
  const ctx = audioEngine.getContext();
  const out = audioEngine.getSfxBus();
  if (!ctx || !out) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.type = 'sawtooth';
  osc.frequency.setValueAtTime(420, now);
  osc.frequency.setValueAtTime(140, now + 0.06);
  osc.frequency.setValueAtTime(680, now + 0.12);
  g.gain.setValueAtTime(0.16, now);
  g.gain.exponentialRampToValueAtTime(0.001, now + 0.26);
  osc.connect(g);
  g.connect(out);
  osc.start(now);
  osc.stop(now + 0.28);
}

export function playFootstep(sceneId: SceneId): void {
  const ctx = audioEngine.getContext();
  const out = audioEngine.getSfxBus();
  if (!ctx || !out) return;

  const now = ctx.currentTime;
  const isWet = sceneId === 'poolrooms' || sceneId === 'hallway' || sceneId === 'meatcore';
  const osc = ctx.createOscillator();
  const g = ctx.createGain();

  osc.type = isWet ? 'sine' : 'triangle';
  const startFreq =
    sceneId === 'meatcore' ? 95 : sceneId === 'poolrooms' || sceneId === 'hallway' ? 240 : 140;
  const endFreq = sceneId === 'meatcore' ? 42 : 68;

  osc.frequency.setValueAtTime(startFreq + Math.random() * 25, now);
  osc.frequency.exponentialRampToValueAtTime(endFreq, now + 0.08);

  g.gain.setValueAtTime(0.001, now);
  g.gain.linearRampToValueAtTime(isWet ? 0.065 : 0.048, now + 0.01);
  g.gain.exponentialRampToValueAtTime(0.001, now + 0.1);

  osc.connect(g);
  g.connect(out);
  osc.start(now);
  osc.stop(now + 0.12);
}
