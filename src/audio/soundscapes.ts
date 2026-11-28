import type { SoundscapeId } from '../state/types';

export interface ActiveSoundscape {
  setSlowedFactor(pitchMult: number): void;
  setAnomaly(anomalyFactor: number): void;
  dispose(): void;
}

const PRADERA_CHORDS = [
  [261.63, 329.63, 392.0, 493.88, 587.33], // Cmaj9
  [174.61, 220.0, 261.63, 329.63, 392.0], // Fmaj9
  [220.0, 261.63, 329.63, 392.0, 493.88], // Am9
  [196.0, 246.94, 293.66, 392.0, 440.0], // G6
];

const MUSIC_BOX_NOTES = [523.25, 659.25, 783.99, 987.77, 880.0, 659.25, 587.33, 493.88];

export function createPradera1999Soundscape(
  ctx: AudioContext,
  output: AudioNode
): ActiveSoundscape {
  const master = ctx.createGain();
  master.gain.value = 0.34;
  master.connect(output);

  let pitchMult = 1.0;
  let anomaly = 0;
  let chordIdx = 0;
  let noteIdx = 0;

  // Tape wow & flutter LFO
  const wowLfo = ctx.createOscillator();
  const wowGain = ctx.createGain();
  wowLfo.type = 'sine';
  wowLfo.frequency.value = 0.65;
  wowGain.gain.value = 8; // cents detune warble
  wowLfo.connect(wowGain);
  wowLfo.start();

  // Warm nostalgic pad oscillators
  const padVoices: { osc: OscillatorNode; baseFreq: number; gain: GainNode }[] = [];
  for (let i = 0; i < 4; i++) {
    const osc = ctx.createOscillator();
    osc.type = i % 2 === 0 ? 'triangle' : 'sine';
    const baseFreq = PRADERA_CHORDS[0][i];
    osc.frequency.value = baseFreq;
    wowGain.connect(osc.detune);

    const g = ctx.createGain();
    g.gain.value = 0.14;
    osc.connect(g);
    g.connect(master);
    osc.start();
    padVoices.push({ osc, baseFreq, gain: g });
  }

  // Chord progression timer
  const chordTimer = window.setInterval(() => {
    chordIdx = (chordIdx + 1) % PRADERA_CHORDS.length;
    const chord = PRADERA_CHORDS[chordIdx];
    const now = ctx.currentTime;
    padVoices.forEach((v, idx) => {
      v.baseFreq = chord[idx];
      const detuneShift = anomaly > 0.45 && idx === 2 ? 0.985 : 1.0;
      v.osc.frequency.setTargetAtTime(v.baseFreq * pitchMult * detuneShift, now, 0.8);
    });
  }, 4800);

  // Generative music-box bell plucks
  const boxTimer = window.setInterval(() => {
    const now = ctx.currentTime;
    const freq = MUSIC_BOX_NOTES[noteIdx % MUSIC_BOX_NOTES.length] * pitchMult;
    noteIdx++;

    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);
    // Slight tape pitch droop
    osc.frequency.exponentialRampToValueAtTime(freq * (1 - 0.008 - anomaly * 0.02), now + 0.7);

    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.11, now + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 1.15);

    osc.connect(g);
    g.connect(master);
    osc.start(now);
    osc.stop(now + 1.2);
  }, 680);

  return {
    setSlowedFactor(mult: number) {
      pitchMult = mult;
      const now = ctx.currentTime;
      padVoices.forEach((v) => {
        v.osc.frequency.setTargetAtTime(v.baseFreq * pitchMult, now, 0.18);
      });
    },
    setAnomaly(a: number) {
      anomaly = a;
      wowGain.gain.setTargetAtTime(8 + a * 26, ctx.currentTime, 0.2);
    },
    dispose() {
      window.clearInterval(chordTimer);
      window.clearInterval(boxTimer);
      wowLfo.stop();
      padVoices.forEach((v) => v.osc.stop());
      master.disconnect();
    },
  };
}

export function createPoolroomsSoundscape(
  ctx: AudioContext,
  output: AudioNode
): ActiveSoundscape {
  const master = ctx.createGain();
  master.gain.value = 0.36;
  master.connect(output);

  let pitchMult = 1.0;

  // Aquatic pad drone
  const padFreqs = [110, 164.81, 220, 293.66];
  const filter = ctx.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.value = 420;
  filter.Q.value = 1.6;
  filter.connect(master);

  const lfo = ctx.createOscillator();
  const lfoGain = ctx.createGain();
  lfo.frequency.value = 0.12;
  lfoGain.gain.value = 190;
  lfo.connect(lfoGain);
  lfoGain.connect(filter.frequency);
  lfo.start();

  const oscs = padFreqs.map((baseFreq, i) => {
    const osc = ctx.createOscillator();
    osc.type = i % 2 === 0 ? 'sine' : 'triangle';
    osc.frequency.value = baseFreq;
    const g = ctx.createGain();
    g.gain.value = 0.16;
    osc.connect(g);
    g.connect(filter);
    osc.start();
    return { osc, baseFreq };
  });

  // Subtle 60Hz fluorescent hum + 120Hz harmonic
  const hum60 = ctx.createOscillator();
  const hum120 = ctx.createOscillator();
  const humGain = ctx.createGain();
  hum60.frequency.value = 60;
  hum120.frequency.value = 120;
  humGain.gain.value = 0.032;
  hum60.connect(humGain);
  hum120.connect(humGain);
  humGain.connect(master);
  hum60.start();
  hum120.start();

  // Random cavernous water droplet pings
  const dropTimer = window.setInterval(() => {
    if (Math.random() < 0.35) return;
    const now = ctx.currentTime;
    const base = (520 + Math.random() * 680) * pitchMult;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(base, now);
    osc.frequency.exponentialRampToValueAtTime(base * 1.45, now + 0.09);

    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.085, now + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.25);

    osc.connect(g);
    g.connect(master);
    osc.start(now);
    osc.stop(now + 0.28);
  }, 1150);

  return {
    setSlowedFactor(mult: number) {
      pitchMult = mult;
      const now = ctx.currentTime;
      oscs.forEach((o) => {
        o.osc.frequency.setTargetAtTime(o.baseFreq * pitchMult, now, 0.2);
      });
    },
    setAnomaly(a: number) {
      humGain.gain.setTargetAtTime(0.032 + a * 0.045, ctx.currentTime, 0.2);
    },
    dispose() {
      window.clearInterval(dropTimer);
      lfo.stop();
      hum60.stop();
      hum120.stop();
      oscs.forEach((o) => o.osc.stop());
      master.disconnect();
    },
  };
}

export function createEstatica314Soundscape(
  ctx: AudioContext,
  output: AudioNode
): ActiveSoundscape {
  const master = ctx.createGain();
  master.gain.value = 0.32;
  master.connect(output);

  let pitchMult = 1.0;

  // Procedural brown/pink noise buffer
  const len = ctx.sampleRate * 3;
  const noiseBuf = ctx.createBuffer(1, len, ctx.sampleRate);
  const data = noiseBuf.getChannelData(0);
  let lastOut = 0;
  for (let i = 0; i < len; i++) {
    const white = Math.random() * 2 - 1;
    lastOut = (lastOut + 0.04 * white) / 1.04;
    data[i] = lastOut * 2.4;
  }

  const noiseSrc = ctx.createBufferSource();
  noiseSrc.buffer = noiseBuf;
  noiseSrc.loop = true;

  const noiseFilter = ctx.createBiquadFilter();
  noiseFilter.type = 'bandpass';
  noiseFilter.frequency.value = 640;
  noiseFilter.Q.value = 0.9;

  const noiseGain = ctx.createGain();
  noiseGain.gain.value = 0.22;

  noiseSrc.connect(noiseFilter);
  noiseFilter.connect(noiseGain);
  noiseGain.connect(master);
  noiseSrc.start();

  // Deep sub-bass 42Hz void drone
  const sub = ctx.createOscillator();
  const subGain = ctx.createGain();
  sub.type = 'sawtooth';
  sub.frequency.value = 42;
  const subFilter = ctx.createBiquadFilter();
  subFilter.type = 'lowpass';
  subFilter.frequency.value = 110;
  subGain.gain.value = 0.19;
  sub.connect(subFilter);
  subFilter.connect(subGain);
  subGain.connect(master);
  sub.start();

  // Subtle CRT flyback whine (~9.8kHz very quiet)
  const crtWhine = ctx.createOscillator();
  const crtGain = ctx.createGain();
  crtWhine.type = 'sine';
  crtWhine.frequency.value = 9800;
  crtGain.gain.value = 0.008;
  crtWhine.connect(crtGain);
  crtGain.connect(master);
  crtWhine.start();

  // Eerie dissonant metallic chimes
  const chimeTimer = window.setInterval(() => {
    if (Math.random() < 0.4) return;
    const now = ctx.currentTime;
    const base = (310 + Math.random() * 280) * pitchMult;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(base, now);
    osc.frequency.linearRampToValueAtTime(base * 0.94, now + 1.6);

    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.075, now + 0.08);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 1.9);

    osc.connect(g);
    g.connect(master);
    osc.start(now);
    osc.stop(now + 2.0);
  }, 1900);

  return {
    setSlowedFactor(mult: number) {
      pitchMult = mult;
      const now = ctx.currentTime;
      noiseSrc.playbackRate.setTargetAtTime(mult, now, 0.2);
      sub.frequency.setTargetAtTime(42 * mult, now, 0.2);
    },
    setAnomaly(a: number) {
      noiseGain.gain.setTargetAtTime(0.18 + a * 0.16, ctx.currentTime, 0.2);
      crtGain.gain.setTargetAtTime(0.006 + a * 0.012, ctx.currentTime, 0.2);
    },
    dispose() {
      window.clearInterval(chimeTimer);
      noiseSrc.stop();
      sub.stop();
      crtWhine.stop();
      master.disconnect();
    },
  };
}

export function createArcadeUV1998Soundscape(
  ctx: AudioContext,
  output: AudioNode
): ActiveSoundscape {
  const master = ctx.createGain();
  master.gain.value = 0.34;
  master.connect(output);

  let pitchMult = 1.0;
  let step = 0;

  // Nostalgic detuned synthwave bassline
  const bassNotes = [110, 110, 146.83, 130.81, 98, 98, 130.81, 123.47];
  const arpNotes = [440, 523.25, 659.25, 783.99, 659.25, 523.25, 587.33, 493.88];

  const padFilter = ctx.createBiquadFilter();
  padFilter.type = 'lowpass';
  padFilter.frequency.value = 1800;
  padFilter.connect(master);

  // Warm chorus pad
  const padOsc1 = ctx.createOscillator();
  const padOsc2 = ctx.createOscillator();
  const padGain = ctx.createGain();
  padOsc1.type = 'sawtooth';
  padOsc2.type = 'triangle';
  padOsc1.frequency.value = 220;
  padOsc2.frequency.value = 220 * 1.008;
  padGain.gain.value = 0.11;
  padOsc1.connect(padGain);
  padOsc2.connect(padGain);
  padGain.connect(padFilter);
  padOsc1.start();
  padOsc2.start();

  const arpTimer = window.setInterval(() => {
    const now = ctx.currentTime;
    const idx = step % bassNotes.length;
    step++;

    // Bass pulse
    const bOsc = ctx.createOscillator();
    const bGain = ctx.createGain();
    bOsc.type = 'sawtooth';
    bOsc.frequency.setValueAtTime(bassNotes[idx] * pitchMult, now);

    const bFilter = ctx.createBiquadFilter();
    bFilter.type = 'lowpass';
    bFilter.frequency.setValueAtTime(900, now);
    bFilter.frequency.exponentialRampToValueAtTime(220, now + 0.32);

    bGain.gain.setValueAtTime(0.001, now);
    bGain.gain.linearRampToValueAtTime(0.14, now + 0.02);
    bGain.gain.exponentialRampToValueAtTime(0.001, now + 0.36);

    bOsc.connect(bFilter);
    bFilter.connect(bGain);
    bGain.connect(master);
    bOsc.start(now);
    bOsc.stop(now + 0.38);

    // Distant Kidcore arcade square bleep
    const aOsc = ctx.createOscillator();
    const aGain = ctx.createGain();
    aOsc.type = 'square';
    const aFreq = arpNotes[(step + 2) % arpNotes.length] * pitchMult;
    aOsc.frequency.setValueAtTime(aFreq, now);
    if (step % 5 === 0) {
      aOsc.frequency.setValueAtTime(aFreq * 1.25, now + 0.08);
    }

    aGain.gain.setValueAtTime(0.001, now);
    aGain.gain.linearRampToValueAtTime(0.055, now + 0.015);
    aGain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);

    aOsc.connect(aGain);
    aGain.connect(padFilter);
    aOsc.start(now);
    aOsc.stop(now + 0.26);
  }, 340);

  return {
    setSlowedFactor(mult: number) {
      pitchMult = mult;
      const now = ctx.currentTime;
      padOsc1.frequency.setTargetAtTime(220 * mult, now, 0.16);
      padOsc2.frequency.setTargetAtTime(220 * 1.008 * mult, now, 0.16);
    },
    setAnomaly(a: number) {
      padFilter.frequency.setTargetAtTime(1900 - a * 950, ctx.currentTime, 0.2);
    },
    dispose() {
      window.clearInterval(arpTimer);
      padOsc1.stop();
      padOsc2.stop();
      master.disconnect();
    },
  };
}

export function createMeatcoreSoundscape(
  ctx: AudioContext,
  output: AudioNode
): ActiveSoundscape {
  const master = ctx.createGain();
  master.gain.value = 0.38;
  master.connect(output);

  let pitchMult = 1.0;
  let anomaly = 0;

  // Low organic visceral drone
  const droneOsc = ctx.createOscillator();
  const droneOsc2 = ctx.createOscillator();
  const droneFilter = ctx.createBiquadFilter();
  const droneGain = ctx.createGain();
  droneOsc.type = 'sawtooth';
  droneOsc2.type = 'triangle';
  droneOsc.frequency.value = 46;
  droneOsc2.frequency.value = 69;
  droneFilter.type = 'lowpass';
  droneFilter.frequency.value = 175;
  droneFilter.Q.value = 4.5;
  droneGain.gain.value = 0.24;

  droneOsc.connect(droneFilter);
  droneOsc2.connect(droneFilter);
  droneFilter.connect(droneGain);
  droneGain.connect(master);
  droneOsc.start();
  droneOsc2.start();

  // Rhythmic lub-dub sub-bass heartbeat
  const beatTimer = window.setInterval(() => {
    const now = ctx.currentTime;
    const triggerBeat = (offset: number, amp: number) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(92 * pitchMult, now + offset);
      osc.frequency.exponentialRampToValueAtTime(32 * pitchMult, now + offset + 0.18);
      g.gain.setValueAtTime(0.001, now + offset);
      g.gain.linearRampToValueAtTime(amp, now + offset + 0.02);
      g.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.26);
      osc.connect(g);
      g.connect(master);
      osc.start(now + offset);
      osc.stop(now + offset + 0.28);
    };
    triggerBeat(0, 0.34);
    triggerBeat(0.24, 0.22);
  }, 1150);

  return {
    setSlowedFactor(mult: number) {
      pitchMult = mult;
      const now = ctx.currentTime;
      droneOsc.frequency.setTargetAtTime(46 * mult, now, 0.2);
      droneOsc2.frequency.setTargetAtTime(69 * mult, now, 0.2);
    },
    setAnomaly(a: number) {
      anomaly = a;
      droneFilter.frequency.setTargetAtTime(160 + anomaly * 260, ctx.currentTime, 0.2);
    },
    dispose() {
      window.clearInterval(beatTimer);
      droneOsc.stop();
      droneOsc2.stop();
      master.disconnect();
    },
  };
}

export function buildSoundscape(
  id: SoundscapeId,
  ctx: AudioContext,
  output: AudioNode
): ActiveSoundscape {
  switch (id) {
    case 'pradera1999':
      return createPradera1999Soundscape(ctx, output);
    case 'poolrooms':
      return createPoolroomsSoundscape(ctx, output);
    case 'estatica314':
      return createEstatica314Soundscape(ctx, output);
    case 'arcade1998':
      return createArcadeUV1998Soundscape(ctx, output);
    case 'meatcore':
      return createMeatcoreSoundscape(ctx, output);
  }
}
