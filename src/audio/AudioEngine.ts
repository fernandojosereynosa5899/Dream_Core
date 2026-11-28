import type { SoundscapeId } from '../state/types';
import { type ActiveSoundscape, buildSoundscape } from './soundscapes';

class AudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private soundscapeBus: GainNode | null = null;
  private sfxBus: GainNode | null = null;
  private tapeLowPass: BiquadFilterNode | null = null;
  private dryGain: GainNode | null = null;
  private wetGain: GainNode | null = null;
  private convolver: ConvolverNode | null = null;

  private activeSoundscape: ActiveSoundscape | null = null;
  private currentId: SoundscapeId = 'pradera1999';
  private slowedReverb = 0.22;
  private muted = false;
  private unlocked = false;

  public unlock(initialSoundscape: SoundscapeId, initialSlowed: number): void {
    this.currentId = initialSoundscape;
    this.slowedReverb = initialSlowed;

    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.muted ? 0 : 0.85;

      const compressor = this.ctx.createDynamicsCompressor();
      compressor.threshold.value = -14;
      compressor.ratio.value = 4;

      this.tapeLowPass = this.ctx.createBiquadFilter();
      this.tapeLowPass.type = 'lowpass';
      this.tapeLowPass.frequency.value = 12000;

      this.dryGain = this.ctx.createGain();
      this.wetGain = this.ctx.createGain();

      this.convolver = this.ctx.createConvolver();
      this.convolver.buffer = this.createImpulseResponse(this.ctx, 3.6, 2.4);

      this.soundscapeBus = this.ctx.createGain();
      this.sfxBus = this.ctx.createGain();
      this.sfxBus.gain.value = 0.85;

      this.soundscapeBus.connect(this.tapeLowPass);
      this.tapeLowPass.connect(this.dryGain);
      this.tapeLowPass.connect(this.convolver);
      this.convolver.connect(this.wetGain);

      this.dryGain.connect(compressor);
      this.wetGain.connect(compressor);
      this.sfxBus.connect(compressor);
      compressor.connect(this.masterGain);
      this.masterGain.connect(this.ctx.destination);
    }

    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }

    this.unlocked = true;
    this.applySlowedReverb(this.slowedReverb);
    this.startSoundscape(this.currentId);
  }

  private createImpulseResponse(ctx: AudioContext, duration: number, decay: number): AudioBuffer {
    const length = Math.floor(ctx.sampleRate * duration);
    const impulse = ctx.createBuffer(2, length, ctx.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const data = impulse.getChannelData(ch);
      for (let i = 0; i < length; i++) {
        const n = length - i;
        data[i] = (Math.random() * 2 - 1) * Math.pow(n / length, decay);
      }
    }
    return impulse;
  }

  private startSoundscape(id: SoundscapeId): void {
    if (!this.ctx || !this.soundscapeBus) return;
    if (this.activeSoundscape) {
      this.activeSoundscape.dispose();
      this.activeSoundscape = null;
    }
    this.activeSoundscape = buildSoundscape(id, this.ctx, this.soundscapeBus);
    this.applySlowedReverb(this.slowedReverb);
  }

  public setSoundscape(id: SoundscapeId): void {
    if (this.currentId === id && this.activeSoundscape) return;
    this.currentId = id;
    if (this.unlocked) {
      this.startSoundscape(id);
    }
  }

  public setSlowedReverb(amount: number): void {
    this.slowedReverb = Math.max(0, Math.min(1, amount));
    this.applySlowedReverb(this.slowedReverb);
  }

  private applySlowedReverb(amount: number): void {
    if (!this.ctx || !this.tapeLowPass || !this.dryGain || !this.wetGain) return;
    const now = this.ctx.currentTime;
    const pitchMult = 1.0 - amount * 0.32; // 1.0 -> 0.68x
    const cutoff = 14000 - amount * 11400; // 14kHz -> 2.6kHz warm tape roll-off

    this.tapeLowPass.frequency.setTargetAtTime(cutoff, now, 0.12);
    this.dryGain.gain.setTargetAtTime(0.88 - amount * 0.45, now, 0.12);
    this.wetGain.gain.setTargetAtTime(0.28 + amount * 0.85, now, 0.12);
    this.activeSoundscape?.setSlowedFactor(pitchMult);
  }

  public setAnomalyFactor(anomaly: number): void {
    this.activeSoundscape?.setAnomaly(anomaly);
  }

  public setMuted(muted: boolean): void {
    this.muted = muted;
    if (this.ctx && this.masterGain) {
      this.masterGain.gain.setTargetAtTime(muted ? 0 : 0.85, this.ctx.currentTime, 0.08);
    }
  }

  public getContext(): AudioContext | null {
    return this.unlocked ? this.ctx : null;
  }

  public getSfxBus(): GainNode | null {
    return this.unlocked ? this.sfxBus : null;
  }
}

export const audioEngine = new AudioEngine();
