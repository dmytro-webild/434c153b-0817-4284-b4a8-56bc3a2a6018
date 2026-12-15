export function createBugattiAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return null;
  return new AudioCtx();
}

export function playEngineAndBass(audioCtx: AudioContext) {
  try {
    if (!audioCtx || audioCtx.state === "closed") return;
    if (audioCtx.state === "suspended") {
      void audioCtx.resume();
    }
    const now = audioCtx.currentTime;

    // 1. Deep Cinematic Sub-Bass Hit
    const subOsc = audioCtx.createOscillator();
    const subGain = audioCtx.createGain();
    subOsc.type = "sine";
    subOsc.frequency.setValueAtTime(140, now);
    subOsc.frequency.exponentialRampToValueAtTime(32, now + 1.2);

    subGain.gain.setValueAtTime(0.75, now);
    subGain.gain.exponentialRampToValueAtTime(0.001, now + 1.35);

    subOsc.connect(subGain);
    subGain.connect(audioCtx.destination);
    subOsc.start(now);
    subOsc.stop(now + 1.35);

    // 2. V16 Bugatti Engine Acceleration Roar
    const engOsc = audioCtx.createOscillator();
    const engGain = audioCtx.createGain();
    const filter = audioCtx.createBiquadFilter();

    engOsc.type = "sawtooth";
    filter.type = "lowpass";

    engOsc.frequency.setValueAtTime(95, now);
    engOsc.frequency.exponentialRampToValueAtTime(420, now + 0.55);
    engOsc.frequency.exponentialRampToValueAtTime(180, now + 1.25);

    filter.frequency.setValueAtTime(320, now);
    filter.frequency.exponentialRampToValueAtTime(2600, now + 0.55);
    filter.frequency.exponentialRampToValueAtTime(350, now + 1.25);

    engGain.gain.setValueAtTime(0.01, now);
    engGain.gain.linearRampToValueAtTime(0.3, now + 0.25);
    engGain.gain.exponentialRampToValueAtTime(0.001, now + 1.25);

    engOsc.connect(filter);
    filter.connect(engGain);
    engGain.connect(audioCtx.destination);

    engOsc.start(now);
    engOsc.stop(now + 1.25);
  } catch {
    // Graceful silent fallback if AudioContext is blocked
  }
}
