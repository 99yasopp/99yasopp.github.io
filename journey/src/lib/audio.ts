import type { Theme } from '../store';

/**
 * Ambience synthesized in the browser: wind + water for the terrain,
 * rain + city hum for the city. No audio files, off until asked for.
 */
let ctx: AudioContext | null = null;
let terrainGain: GainNode | null = null;
let cityGain: GainNode | null = null;
let started = false;

function noiseBuffer(context: AudioContext) {
  const buffer = context.createBuffer(1, context.sampleRate * 2, context.sampleRate);
  const data = buffer.getChannelData(0);
  let last = 0;
  for (let i = 0; i < data.length; i++) {
    // Brown-ish noise: less harsh than pure white.
    last = (last + Math.random() * 2 - 1) * 0.5;
    data[i] = last;
  }
  return buffer;
}

function source(context: AudioContext, buffer: AudioBuffer, filter: BiquadFilterType, freq: number) {
  const src = context.createBufferSource();
  src.buffer = buffer;
  src.loop = true;
  const biquad = context.createBiquadFilter();
  biquad.type = filter;
  biquad.frequency.value = freq;
  const gain = context.createGain();
  gain.gain.value = 1;
  src.connect(biquad).connect(gain);
  src.start();
  return gain;
}

export function setSound(on: boolean, theme: Theme) {
  if (!on) {
    if (ctx) void ctx.suspend();
    return;
  }
  if (!ctx) {
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AC) return;
    ctx = new AC();
    const master = ctx.createGain();
    master.gain.value = 0.55;
    master.connect(ctx.destination);

    terrainGain = ctx.createGain();
    terrainGain.gain.value = 0;
    terrainGain.connect(master);
    const buffer = noiseBuffer(ctx);
    source(ctx, buffer, 'lowpass', 420).connect(terrainGain); // wind
    const water = source(ctx, buffer, 'bandpass', 1400);
    water.gain.value = 0.35;
    water.connect(terrainGain);

    cityGain = ctx.createGain();
    cityGain.gain.value = 0;
    cityGain.connect(master);
    source(ctx, buffer, 'highpass', 2400).connect(cityGain); // rain
    const hum = ctx.createOscillator();
    hum.type = 'sine';
    hum.frequency.value = 55;
    const humGain = ctx.createGain();
    humGain.gain.value = 0.16;
    hum.connect(humGain).connect(cityGain);
    hum.start();
    started = true;
  }
  void ctx.resume();
  crossfade(theme);
}

function crossfade(theme: Theme) {
  if (!ctx || !terrainGain || !cityGain) return;
  const now = ctx.currentTime;
  const target = theme === 'terrain' ? 1 : 0;
  terrainGain.gain.cancelScheduledValues(now);
  cityGain.gain.cancelScheduledValues(now);
  terrainGain.gain.setTargetAtTime(0.16 * target, now, 0.5);
  cityGain.gain.setTargetAtTime(0.16 * (1 - target), now, 0.5);
}

export function setAmbience(theme: Theme) {
  if (started) crossfade(theme);
}

export function isStarted() {
  return started;
}
