/** Tiny WebAudio synth — no sound files, nothing fetched. Off by default. */

let ctx: AudioContext | null = null;

function audio() {
  if (!ctx) {
    const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!Ctor) return null;
    ctx = new Ctor();
  }
  if (ctx.state === 'suspended') void ctx.resume();
  return ctx;
}

function tone(freq: number, duration: number, type: OscillatorType, gain: number) {
  const ac = audio();
  if (!ac) return;
  const osc = ac.createOscillator();
  const amp = ac.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  amp.gain.setValueAtTime(0, ac.currentTime);
  amp.gain.linearRampToValueAtTime(gain, ac.currentTime + 0.008);
  amp.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + duration);
  osc.connect(amp).connect(ac.destination);
  osc.start();
  osc.stop(ac.currentTime + duration + 0.02);
}

export const click = () => tone(1240, 0.05, 'triangle', 0.03);
export const openSection = () => {
  tone(520, 0.09, 'sine', 0.035);
  setTimeout(() => tone(780, 0.12, 'sine', 0.03), 55);
};
export const chime = () => {
  tone(659, 0.18, 'sine', 0.04);
  setTimeout(() => tone(988, 0.26, 'sine', 0.035), 90);
};
