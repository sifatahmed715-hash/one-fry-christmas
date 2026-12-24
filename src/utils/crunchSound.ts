export type CrunchResult = 'played' | 'blocked' | 'unsupported';

let sharedAudioCtx: AudioContext | null = null;

function getAudioContextConstructor(): typeof AudioContext | undefined {
  if (typeof window === 'undefined') return undefined;
  return (
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
  );
}

export function isWebAudioAvailable(): boolean {
  return Boolean(getAudioContextConstructor());
}

function getOrCreateAudioContext(): AudioContext | null {
  const Ctor = getAudioContextConstructor();
  if (!Ctor) return null;
  if (!sharedAudioCtx) {
    sharedAudioCtx = new Ctor();
  }
  return sharedAudioCtx;
}

function createNoiseBuffer(ctx: AudioContext, durationSeconds: number): AudioBuffer {
  const sampleCount = Math.floor(ctx.sampleRate * durationSeconds);
  const buffer = ctx.createBuffer(1, sampleCount, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < sampleCount; i += 1) {
    // Slightly shaped white noise for crisp snack-like crackle
    const rand = Math.random() * 2 - 1;
    data[i] = rand * (Math.random() > 0.72 ? 1.0 : 0.45);
  }
  return buffer;
}

/**
 * Synthesizes a brief, crisp fry crunch using only the Web Audio API.
 * Never loads external audio files; gracefully reports blocked or unsupported audio.
 */
export async function playCrunchSound(): Promise<CrunchResult> {
  try {
    const ctx = getOrCreateAudioContext();
    if (!ctx) return 'unsupported';

    if (ctx.state === 'suspended') {
      try {
        await ctx.resume();
      } catch {
        return 'blocked';
      }
    }

    if (ctx.state !== 'running') {
      return 'blocked';
    }

    const now = ctx.currentTime;

    // Layer 1: Primary outer-crust snap
    const snapSource = ctx.createBufferSource();
    snapSource.buffer = createNoiseBuffer(ctx, 0.09);

    const snapFilter = ctx.createBiquadFilter();
    snapFilter.type = 'bandpass';
    snapFilter.frequency.setValueAtTime(1850 + Math.random() * 250, now);
    snapFilter.Q.setValueAtTime(1.3, now);

    const snapGain = ctx.createGain();
    snapGain.gain.setValueAtTime(0.001, now);
    snapGain.gain.linearRampToValueAtTime(0.32, now + 0.006);
    snapGain.gain.exponentialRampToValueAtTime(0.001, now + 0.075);

    snapSource.connect(snapFilter);
    snapFilter.connect(snapGain);
    snapGain.connect(ctx.destination);
    snapSource.start(now);
    snapSource.stop(now + 0.085);

    // Layer 2: Secondary crispy crackle offset slightly
    const crackleStart = now + 0.032;
    const crackleSource = ctx.createBufferSource();
    crackleSource.buffer = createNoiseBuffer(ctx, 0.085);

    const crackleFilter = ctx.createBiquadFilter();
    crackleFilter.type = 'highpass';
    crackleFilter.frequency.setValueAtTime(2200, crackleStart);

    const crackleGain = ctx.createGain();
    crackleGain.gain.setValueAtTime(0.001, crackleStart);
    crackleGain.gain.linearRampToValueAtTime(0.18, crackleStart + 0.005);
    crackleGain.gain.exponentialRampToValueAtTime(0.001, crackleStart + 0.072);

    crackleSource.connect(crackleFilter);
    crackleFilter.connect(crackleGain);
    crackleGain.connect(ctx.destination);
    crackleSource.start(crackleStart);
    crackleSource.stop(crackleStart + 0.082);

    // Layer 3: Subtle warm bite thump
    const thump = ctx.createOscillator();
    thump.type = 'triangle';
    thump.frequency.setValueAtTime(230, now);
    thump.frequency.exponentialRampToValueAtTime(88, now + 0.048);

    const thumpGain = ctx.createGain();
    thumpGain.gain.setValueAtTime(0.001, now);
    thumpGain.gain.linearRampToValueAtTime(0.12, now + 0.005);
    thumpGain.gain.exponentialRampToValueAtTime(0.001, now + 0.052);

    thump.connect(thumpGain);
    thumpGain.connect(ctx.destination);
    thump.start(now);
    thump.stop(now + 0.058);

    return 'played';
  } catch {
    return 'blocked';
  }
}
