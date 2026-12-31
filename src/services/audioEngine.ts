import { AUDIO_CONFIG } from '../config/experienceConfig';
import type { SceneId } from '../types/experience';

/**
 * Cinema-grade procedural neoclassical soundtrack composed exclusively for this gift:
 * "A Thousand Roses for Mom" — Theme in F Major (16-bar evolving A → B → C form).
 *
 * Instrument layers:
 * - Intimate felt grand piano (multi-harmonic voice + subtle felt hammer transient + stereo key pan)
 * - Lush detuned orchestral string ensemble (warm cello bass + breathing velvet upper strings)
 * - Delicate crystalline celesta / harp shimmer
 * - Scene-aware dynamic arrangement (whispered solo piano for letter, soaring bloom for finale)
 *
 * Mastering chain:
 * - Warm wooden recital-hall convolution reverb (4.2s damped stereo tail)
 * - Subtle silky delay send
 * - Gentle glue DynamicsCompressor + warm analog-style low-pass tilt
 *
 * Strictly user-gesture-gated, zero external files, zero licensing issues.
 */

interface PianoNoteEvent {
  /** Semitone offset relative to A4=440Hz, or MIDI note number */
  midi: number;
  /** Beat offset inside the 4-beat bar (0..4) */
  beat: number;
  /** Duration in seconds multiplier relative to beat */
  durationBeats: number;
  /** 0.1..1.0 expressive velocity */
  velocity: number;
}

interface BarScore {
  /** Root bass MIDI note */
  bass: number;
  /** Warm string pad chord (MIDI notes) */
  strings: readonly number[];
  /** Left-hand broken piano arpeggio */
  accompaniment: readonly PianoNoteEvent[];
  /** Right-hand singing melody */
  melody: readonly PianoNoteEvent[];
  /** Optional delicate harp/celesta sparkle note */
  sparkle?: number;
  /** Subtle tempo stretch (rubato) factor > 1 = slower breathing */
  rubato?: number;
  /** Orchestral fullness 0..1 */
  intensity: number;
}

const F_MAJOR_PENTATONIC_HZ = [
  523.25, // C5
  587.33, // D5
  698.46, // F5
  783.99, // G5
  880.0, // A5
  1046.5, // C6
  1174.66, // D6
];

function midiToHz(midi: number): number {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

/**
 * Hand-composed 16-bar tender cinematic piece in F Major / D Minor.
 * Built for emotional warmth, nostalgia, gratitude, and quiet joy.
 */
const COMPOSITION: readonly BarScore[] = [
  // === Movement A: Tender Awakening (Bars 1–4) ===
  {
    // Fmaj9
    bass: 41,
    strings: [53, 60, 64, 67],
    intensity: 0.42,
    accompaniment: [
      { midi: 53, beat: 0.0, durationBeats: 3.6, velocity: 0.34 },
      { midi: 60, beat: 0.5, durationBeats: 3.0, velocity: 0.28 },
      { midi: 64, beat: 1.0, durationBeats: 2.5, velocity: 0.3 },
      { midi: 67, beat: 1.5, durationBeats: 2.2, velocity: 0.26 },
      { midi: 64, beat: 2.5, durationBeats: 1.6, velocity: 0.22 },
    ],
    melody: [
      { midi: 72, beat: 0.0, durationBeats: 2.2, velocity: 0.56 },
      { midi: 74, beat: 2.0, durationBeats: 1.0, velocity: 0.5 },
      { midi: 76, beat: 3.0, durationBeats: 1.3, velocity: 0.54 },
    ],
  },
  {
    // C/E (warm passing inversion)
    bass: 40,
    strings: [52, 60, 64, 67],
    intensity: 0.48,
    accompaniment: [
      { midi: 52, beat: 0.0, durationBeats: 3.6, velocity: 0.32 },
      { midi: 59, beat: 0.5, durationBeats: 3.0, velocity: 0.26 },
      { midi: 64, beat: 1.0, durationBeats: 2.6, velocity: 0.3 },
      { midi: 67, beat: 2.0, durationBeats: 2.0, velocity: 0.26 },
    ],
    melody: [
      { midi: 79, beat: 0.0, durationBeats: 2.5, velocity: 0.58 },
      { midi: 76, beat: 2.5, durationBeats: 1.6, velocity: 0.46 },
    ],
    sparkle: 88,
  },
  {
    // Dm9 (deep maternal tenderness)
    bass: 38,
    strings: [50, 57, 60, 64],
    intensity: 0.56,
    accompaniment: [
      { midi: 50, beat: 0.0, durationBeats: 3.8, velocity: 0.34 },
      { midi: 57, beat: 0.5, durationBeats: 3.0, velocity: 0.3 },
      { midi: 60, beat: 1.0, durationBeats: 2.6, velocity: 0.28 },
      { midi: 64, beat: 1.5, durationBeats: 2.4, velocity: 0.26 },
      { midi: 62, beat: 2.8, durationBeats: 1.4, velocity: 0.24 },
    ],
    melody: [
      { midi: 74, beat: 0.0, durationBeats: 1.8, velocity: 0.56 },
      { midi: 72, beat: 1.75, durationBeats: 1.1, velocity: 0.48 },
      { midi: 69, beat: 2.75, durationBeats: 1.5, velocity: 0.5 },
    ],
  },
  {
    // Bbmaj9 (warm sighing breath)
    bass: 46,
    strings: [58, 62, 65, 69],
    intensity: 0.52,
    rubato: 1.08,
    accompaniment: [
      { midi: 46, beat: 0.0, durationBeats: 3.8, velocity: 0.34 },
      { midi: 53, beat: 0.5, durationBeats: 3.2, velocity: 0.28 },
      { midi: 62, beat: 1.0, durationBeats: 2.8, velocity: 0.28 },
      { midi: 65, beat: 2.0, durationBeats: 2.0, velocity: 0.26 },
    ],
    melody: [
      { midi: 72, beat: 0.0, durationBeats: 3.0, velocity: 0.54 },
      { midi: 70, beat: 3.0, durationBeats: 1.2, velocity: 0.42 },
    ],
    sparkle: 84,
  },

  // === Movement B: Gratitude & Warmth (Bars 5–8) ===
  {
    // Gm9
    bass: 43,
    strings: [55, 58, 62, 65],
    intensity: 0.62,
    accompaniment: [
      { midi: 43, beat: 0.0, durationBeats: 3.6, velocity: 0.36 },
      { midi: 55, beat: 0.5, durationBeats: 3.0, velocity: 0.28 },
      { midi: 58, beat: 1.0, durationBeats: 2.6, velocity: 0.3 },
      { midi: 62, beat: 1.5, durationBeats: 2.2, velocity: 0.28 },
      { midi: 65, beat: 2.5, durationBeats: 1.6, velocity: 0.25 },
    ],
    melody: [
      { midi: 69, beat: 0.0, durationBeats: 1.6, velocity: 0.56 },
      { midi: 70, beat: 1.5, durationBeats: 1.2, velocity: 0.58 },
      { midi: 74, beat: 2.5, durationBeats: 1.7, velocity: 0.64 },
    ],
  },
  {
    // C9sus4 -> C9 glow
    bass: 48,
    strings: [55, 58, 62, 65],
    intensity: 0.68,
    accompaniment: [
      { midi: 48, beat: 0.0, durationBeats: 3.6, velocity: 0.36 },
      { midi: 55, beat: 0.5, durationBeats: 2.8, velocity: 0.3 },
      { midi: 58, beat: 1.0, durationBeats: 2.4, velocity: 0.28 },
      { midi: 62, beat: 1.5, durationBeats: 2.0, velocity: 0.28 },
      { midi: 64, beat: 2.5, durationBeats: 1.8, velocity: 0.3 },
    ],
    melody: [
      { midi: 77, beat: 0.0, durationBeats: 2.2, velocity: 0.64 },
      { midi: 76, beat: 2.0, durationBeats: 1.1, velocity: 0.58 },
      { midi: 72, beat: 3.0, durationBeats: 1.3, velocity: 0.52 },
    ],
    sparkle: 88,
  },
  {
    // Fmaj7/A (radiant embrace)
    bass: 45,
    strings: [53, 57, 60, 64],
    intensity: 0.72,
    accompaniment: [
      { midi: 45, beat: 0.0, durationBeats: 3.8, velocity: 0.36 },
      { midi: 53, beat: 0.5, durationBeats: 3.2, velocity: 0.3 },
      { midi: 60, beat: 1.0, durationBeats: 2.6, velocity: 0.32 },
      { midi: 64, beat: 1.5, durationBeats: 2.2, velocity: 0.28 },
    ],
    melody: [
      { midi: 76, beat: 0.0, durationBeats: 1.5, velocity: 0.64 },
      { midi: 79, beat: 1.5, durationBeats: 1.5, velocity: 0.68 },
      { midi: 81, beat: 3.0, durationBeats: 1.4, velocity: 0.7 },
    ],
  },
  {
    // Dm11 (quiet reflective pause)
    bass: 38,
    strings: [50, 57, 60, 67],
    intensity: 0.64,
    rubato: 1.09,
    accompaniment: [
      { midi: 38, beat: 0.0, durationBeats: 3.8, velocity: 0.36 },
      { midi: 50, beat: 0.5, durationBeats: 3.0, velocity: 0.28 },
      { midi: 57, beat: 1.0, durationBeats: 2.6, velocity: 0.28 },
      { midi: 60, beat: 2.0, durationBeats: 2.2, velocity: 0.26 },
    ],
    melody: [
      { midi: 79, beat: 0.0, durationBeats: 2.0, velocity: 0.6 },
      { midi: 77, beat: 2.0, durationBeats: 1.2, velocity: 0.52 },
      { midi: 74, beat: 3.0, durationBeats: 1.4, velocity: 0.48 },
    ],
    sparkle: 91,
  },

  // === Movement C: Eternal Love & Bloom (Bars 9–12) ===
  {
    // Bbmaj9 (octave singing crest)
    bass: 46,
    strings: [58, 62, 65, 69],
    intensity: 0.85,
    accompaniment: [
      { midi: 46, beat: 0.0, durationBeats: 3.8, velocity: 0.38 },
      { midi: 53, beat: 0.5, durationBeats: 3.2, velocity: 0.32 },
      { midi: 58, beat: 1.0, durationBeats: 2.8, velocity: 0.32 },
      { midi: 62, beat: 1.5, durationBeats: 2.4, velocity: 0.3 },
      { midi: 69, beat: 2.5, durationBeats: 1.6, velocity: 0.28 },
    ],
    melody: [
      { midi: 74, beat: 0.0, durationBeats: 2.0, velocity: 0.66 },
      { midi: 86, beat: 0.04, durationBeats: 2.0, velocity: 0.44 },
      { midi: 81, beat: 2.0, durationBeats: 1.2, velocity: 0.62 },
      { midi: 79, beat: 3.0, durationBeats: 1.2, velocity: 0.58 },
    ],
    sparkle: 93,
  },
  {
    // Am7 -> Dm9 warmth
    bass: 45,
    strings: [52, 57, 60, 67],
    intensity: 0.88,
    accompaniment: [
      { midi: 45, beat: 0.0, durationBeats: 3.8, velocity: 0.36 },
      { midi: 52, beat: 0.5, durationBeats: 3.0, velocity: 0.3 },
      { midi: 57, beat: 1.0, durationBeats: 2.6, velocity: 0.3 },
      { midi: 60, beat: 1.5, durationBeats: 2.2, velocity: 0.28 },
    ],
    melody: [
      { midi: 76, beat: 0.0, durationBeats: 1.6, velocity: 0.66 },
      { midi: 79, beat: 1.5, durationBeats: 1.5, velocity: 0.64 },
      { midi: 77, beat: 3.0, durationBeats: 1.4, velocity: 0.6 },
    ],
  },
  {
    // Gm7 (swelling tender vow)
    bass: 43,
    strings: [55, 58, 62, 65],
    intensity: 0.82,
    accompaniment: [
      { midi: 43, beat: 0.0, durationBeats: 3.8, velocity: 0.36 },
      { midi: 50, beat: 0.5, durationBeats: 3.0, velocity: 0.3 },
      { midi: 58, beat: 1.0, durationBeats: 2.6, velocity: 0.32 },
      { midi: 62, beat: 1.5, durationBeats: 2.2, velocity: 0.3 },
    ],
    melody: [
      { midi: 74, beat: 0.0, durationBeats: 1.8, velocity: 0.66 },
      { midi: 72, beat: 1.75, durationBeats: 1.1, velocity: 0.58 },
      { midi: 70, beat: 2.75, durationBeats: 1.5, velocity: 0.56 },
    ],
    sparkle: 86,
  },
  {
    // C13sus4 (gentle hopeful suspension)
    bass: 48,
    strings: [55, 58, 62, 65],
    intensity: 0.78,
    rubato: 1.14,
    accompaniment: [
      { midi: 48, beat: 0.0, durationBeats: 3.8, velocity: 0.36 },
      { midi: 55, beat: 0.5, durationBeats: 3.2, velocity: 0.3 },
      { midi: 60, beat: 1.0, durationBeats: 2.8, velocity: 0.3 },
      { midi: 62, beat: 2.0, durationBeats: 2.2, velocity: 0.28 },
    ],
    melody: [
      { midi: 72, beat: 0.0, durationBeats: 2.4, velocity: 0.62 },
      { midi: 74, beat: 2.4, durationBeats: 1.6, velocity: 0.54 },
    ],
    sparkle: 89,
  },

  // === Movement D: Homeward Embrace / Resolution (Bars 13–16) ===
  {
    // Dm9
    bass: 38,
    strings: [50, 57, 60, 64],
    intensity: 0.66,
    accompaniment: [
      { midi: 38, beat: 0.0, durationBeats: 3.8, velocity: 0.32 },
      { midi: 50, beat: 0.6, durationBeats: 3.0, velocity: 0.26 },
      { midi: 57, beat: 1.2, durationBeats: 2.6, velocity: 0.28 },
      { midi: 64, beat: 2.0, durationBeats: 2.0, velocity: 0.24 },
    ],
    melody: [
      { midi: 76, beat: 0.0, durationBeats: 2.0, velocity: 0.56 },
      { midi: 74, beat: 2.0, durationBeats: 2.0, velocity: 0.5 },
    ],
  },
  {
    // Bbmaj7 (soft glow)
    bass: 46,
    strings: [58, 62, 65, 69],
    intensity: 0.58,
    accompaniment: [
      { midi: 46, beat: 0.0, durationBeats: 3.8, velocity: 0.32 },
      { midi: 53, beat: 0.5, durationBeats: 3.0, velocity: 0.26 },
      { midi: 62, beat: 1.2, durationBeats: 2.6, velocity: 0.26 },
      { midi: 65, beat: 2.2, durationBeats: 2.0, velocity: 0.24 },
    ],
    melody: [
      { midi: 72, beat: 0.0, durationBeats: 2.2, velocity: 0.54 },
      { midi: 69, beat: 2.2, durationBeats: 1.8, velocity: 0.46 },
    ],
  },
  {
    // C6/G (soft luminous settle)
    bass: 43,
    strings: [52, 57, 60, 64],
    intensity: 0.52,
    rubato: 1.12,
    accompaniment: [
      { midi: 43, beat: 0.0, durationBeats: 3.8, velocity: 0.3 },
      { midi: 52, beat: 0.6, durationBeats: 3.0, velocity: 0.24 },
      { midi: 60, beat: 1.4, durationBeats: 2.4, velocity: 0.24 },
    ],
    melody: [
      { midi: 67, beat: 0.0, durationBeats: 2.0, velocity: 0.48 },
      { midi: 72, beat: 2.0, durationBeats: 2.2, velocity: 0.52 },
    ],
  },
  {
    // Fadd9 (peaceful home cadence)
    bass: 41,
    strings: [53, 57, 60, 67],
    intensity: 0.46,
    rubato: 1.24,
    accompaniment: [
      { midi: 41, beat: 0.0, durationBeats: 4.5, velocity: 0.32 },
      { midi: 53, beat: 0.5, durationBeats: 4.0, velocity: 0.24 },
      { midi: 60, beat: 1.0, durationBeats: 3.6, velocity: 0.24 },
      { midi: 64, beat: 1.5, durationBeats: 3.2, velocity: 0.22 },
      { midi: 67, beat: 2.0, durationBeats: 2.8, velocity: 0.2 },
    ],
    melody: [
      { midi: 69, beat: 0.0, durationBeats: 3.8, velocity: 0.52 },
    ],
    sparkle: 84,
  },
];

interface SceneMoodProfile {
  /** Multiplier for orchestral strings warmth */
  stringsLevel: number;
  /** Multiplier for felt-piano volume */
  pianoLevel: number;
  /** Multiplier for sparkle/harp chimes */
  sparkleLevel: number;
  /** Base tempo BPM */
  tempoBpm: number;
}

const SCENE_MOODS: Record<SceneId, SceneMoodProfile> = {
  awakening: { stringsLevel: 0.55, pianoLevel: 0.92, sparkleLevel: 0.45, tempoBpm: 56 },
  'name-reveal': { stringsLevel: 0.78, pianoLevel: 0.96, sparkleLevel: 0.75, tempoBpm: 56 },
  'rose-garden': { stringsLevel: 0.86, pianoLevel: 0.96, sparkleLevel: 1.0, tempoBpm: 58 },
  bouquet: { stringsLevel: 1.0, pianoLevel: 1.0, sparkleLevel: 0.95, tempoBpm: 59 },
  envelope: { stringsLevel: 0.62, pianoLevel: 0.88, sparkleLevel: 0.5, tempoBpm: 54 },
  'personal-letter': { stringsLevel: 0.48, pianoLevel: 0.82, sparkleLevel: 0.3, tempoBpm: 52 },
  finale: { stringsLevel: 1.12, pianoLevel: 1.05, sparkleLevel: 1.1, tempoBpm: 58 },
};

class MaternalAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private musicBus: GainNode | null = null;
  private reverbSend: GainNode | null = null;
  private delaySend: GainNode | null = null;
  private noiseBuffer: AudioBuffer | null = null;

  private isMuted = false;
  private isStarted = false;
  private barIndex = 0;
  private loopTimer: number | null = null;
  private currentMood: SceneMoodProfile = SCENE_MOODS.awakening;
  private currentSceneId: SceneId = 'awakening';

  public get started(): boolean {
    return this.isStarted;
  }

  public get muted(): boolean {
    return this.isMuted;
  }

  private ensureContext(): boolean {
    if (typeof window === 'undefined') return false;
    const AudioCtx =
      window.AudioContext ||
      (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return false;

    if (!this.ctx) {
      try {
        this.ctx = new AudioCtx();

        // Master mastering chain: warm tilt -> gentle glue compressor -> master gain
        const tilt = this.ctx.createBiquadFilter();
        tilt.type = 'lowpass';
        tilt.frequency.setValueAtTime(6800, this.ctx.currentTime);
        tilt.Q.setValueAtTime(0.45, this.ctx.currentTime);

        const compressor = this.ctx.createDynamicsCompressor();
        compressor.threshold.setValueAtTime(-16, this.ctx.currentTime);
        compressor.knee.setValueAtTime(24, this.ctx.currentTime);
        compressor.ratio.setValueAtTime(2.6, this.ctx.currentTime);
        compressor.attack.setValueAtTime(0.035, this.ctx.currentTime);
        compressor.release.setValueAtTime(0.35, this.ctx.currentTime);

        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.setValueAtTime(0.0001, this.ctx.currentTime);

        this.musicBus = this.ctx.createGain();
        this.musicBus.gain.setValueAtTime(1.0, this.ctx.currentTime);

        // Dry path
        this.musicBus.connect(tilt);

        // Lush wooden concert-hall reverb (4.2s smooth damped stereo tail)
        const reverb = this.createConcertHallReverb(this.ctx, 4.2, 2.5);
        this.reverbSend = this.ctx.createGain();
        this.reverbSend.gain.setValueAtTime(0.56, this.ctx.currentTime);
        this.reverbSend.connect(reverb);
        reverb.connect(tilt);

        // Delicate soft stereo echo for singing high piano notes
        const delay = this.ctx.createDelay(1.2);
        delay.delayTime.setValueAtTime(0.48, this.ctx.currentTime);
        const delayFilter = this.ctx.createBiquadFilter();
        delayFilter.type = 'lowpass';
        delayFilter.frequency.setValueAtTime(2200, this.ctx.currentTime);
        const delayFeedback = this.ctx.createGain();
        delayFeedback.gain.setValueAtTime(0.24, this.ctx.currentTime);

        this.delaySend = this.ctx.createGain();
        this.delaySend.gain.setValueAtTime(0.14, this.ctx.currentTime);
        this.delaySend.connect(delay);
        delay.connect(delayFilter);
        delayFilter.connect(delayFeedback);
        delayFeedback.connect(delay);
        delayFilter.connect(this.reverbSend);
        delayFilter.connect(tilt);

        tilt.connect(compressor);
        compressor.connect(this.masterGain);
        this.masterGain.connect(this.ctx.destination);

        // Pre-bake tiny soft noise buffer for realistic felt-piano hammer attack
        this.noiseBuffer = this.createFeltNoiseBuffer(this.ctx);
      } catch {
        this.ctx = null;
        return false;
      }
    }
    return true;
  }

  private createConcertHallReverb(ctx: AudioContext, duration: number, decay: number): ConvolverNode {
    const sampleRate = ctx.sampleRate;
    const length = Math.floor(sampleRate * duration);
    const impulse = ctx.createBuffer(2, length, sampleRate);

    for (let ch = 0; ch < 2; ch++) {
      const data = impulse.getChannelData(ch);
      let lp = 0;
      for (let i = 0; i < length; i++) {
        const progress = i / length;
        // Soft room pre-delay bloom for natural wooden hall warmth
        const onset = Math.min(1, i / (sampleRate * 0.032));
        const envelope = Math.pow(1 - progress, decay) * onset;
        const white = (Math.random() * 2 - 1) * envelope * 0.28;
        // Progressive high-frequency air damping across the tail
        const coeff = 0.22 + progress * 0.56;
        lp = lp * coeff + white * (1 - coeff);
        data[i] = lp;
      }
    }

    const convolver = ctx.createConvolver();
    convolver.buffer = impulse;
    return convolver;
  }

  private createFeltNoiseBuffer(ctx: AudioContext): AudioBuffer {
    const length = Math.floor(ctx.sampleRate * 0.06);
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
      const env = Math.pow(1 - i / length, 2.2);
      data[i] = (Math.random() * 2 - 1) * env;
    }
    return buffer;
  }

  public setSceneMood(sceneId: SceneId): void {
    this.currentSceneId = sceneId;
    this.currentMood = SCENE_MOODS[sceneId];
    // Gently jump closer to the soaring Movement C when reaching finale if already playing
    if (sceneId === 'finale' && this.isStarted) {
      this.barIndex = 8;
    } else if (sceneId === 'personal-letter' && this.isStarted && this.barIndex >= 8 && this.barIndex < 12) {
      this.barIndex = 12;
    }
  }

  public start(): boolean {
    if (!this.ensureContext() || !this.ctx || !this.masterGain) {
      return false;
    }

    if (this.ctx.state === 'suspended') {
      void this.ctx.resume().catch(() => undefined);
    }

    if (!this.isStarted) {
      this.isStarted = true;
      this.barIndex = 0;
      this.scheduleNextBar();
    }

    if (!this.isMuted) {
      const now = this.ctx.currentTime;
      const targetVol = Math.min(0.46, AUDIO_CONFIG.masterVolume * 1.45);
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(Math.max(0.0001, this.masterGain.gain.value), now);
      this.masterGain.gain.exponentialRampToValueAtTime(targetVol, now + AUDIO_CONFIG.fadeInSeconds);
    }

    return true;
  }

  public setMuted(muted: boolean): void {
    this.isMuted = muted;
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const targetVol = Math.min(0.46, AUDIO_CONFIG.masterVolume * 1.45);
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(Math.max(0.0001, this.masterGain.gain.value), now);
    if (muted) {
      this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + AUDIO_CONFIG.fadeOutSeconds);
    } else {
      if (this.ctx.state === 'suspended') {
        void this.ctx.resume().catch(() => undefined);
      }
      this.masterGain.gain.exponentialRampToValueAtTime(
        targetVol,
        now + AUDIO_CONFIG.fadeInSeconds * 0.65,
      );
    }
  }

  public pauseForVisibility(hidden: boolean): void {
    if (!this.ctx || !this.masterGain || !this.isStarted || this.isMuted) return;
    const now = this.ctx.currentTime;
    const targetVol = Math.min(0.46, AUDIO_CONFIG.masterVolume * 1.45);
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(Math.max(0.0001, this.masterGain.gain.value), now);
    this.masterGain.gain.exponentialRampToValueAtTime(
      hidden ? targetVol * 0.16 : targetVol,
      now + 0.9,
    );
  }

  /**
   * Harmonious F-major pentatonic harp pluck for touching roses & transitioning scenes.
   */
  public playChime(pitchFactor = 1): void {
    if (!this.isStarted || this.isMuted || !this.ctx || !this.musicBus || !this.reverbSend) {
      return;
    }
    const now = this.ctx.currentTime;
    const idx = Math.abs(Math.round(pitchFactor * 10)) % F_MAJOR_PENTATONIC_HZ.length;
    const baseFreq = F_MAJOR_PENTATONIC_HZ[idx] ?? 698.46;

    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();
    const pan = this.createOptionalPanner(this.ctx, ((idx - 3) / 4) * 0.4);

    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(baseFreq, now);
    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(baseFreq * 2.002, now);

    const overGain = this.ctx.createGain();
    overGain.gain.setValueAtTime(0.14, now);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(baseFreq * 3.4, now);
    filter.frequency.exponentialRampToValueAtTime(baseFreq * 1.2, now + 2.4);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.16 * this.currentMood.sparkleLevel, now + 0.018);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 3.1);

    osc1.connect(filter);
    osc2.connect(overGain);
    overGain.connect(filter);
    filter.connect(gain);

    if (pan) {
      gain.connect(pan);
      pan.connect(this.musicBus);
      pan.connect(this.reverbSend);
    } else {
      gain.connect(this.musicBus);
      gain.connect(this.reverbSend);
    }

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + 3.2);
    osc2.stop(now + 3.2);
  }

  private createOptionalPanner(ctx: AudioContext, value: number): StereoPannerNode | null {
    if (typeof ctx.createStereoPanner !== 'function') return null;
    const p = ctx.createStereoPanner();
    p.pan.setValueAtTime(Math.max(-0.85, Math.min(0.85, value)), ctx.currentTime);
    return p;
  }

  /**
   * Intimate Felt Grand Piano voice:
   * Stretched multi-partials + tiny felt hammer thump + natural velocity filter envelope + stereo spread.
   */
  private playFeltPianoNote(
    midi: number,
    startTime: number,
    durationSec: number,
    velocity: number,
    isMelody: boolean,
  ): void {
    if (!this.ctx || !this.musicBus || !this.reverbSend) return;
    const freq = midiToHz(midi);
    const v = Math.max(0.08, Math.min(1, velocity)) * this.currentMood.pianoLevel;

    // Gentle stereo keyboard image (low notes left, high singing notes slightly right)
    const panVal = Math.max(-0.52, Math.min(0.52, (midi - 62) / 36));
    const panner = this.createOptionalPanner(this.ctx, panVal);

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    const peakCutoff = Math.min(3400, freq * (2.1 + v * 2.2));
    filter.frequency.setValueAtTime(peakCutoff, startTime);
    filter.frequency.exponentialRampToValueAtTime(
      Math.max(280, freq * 1.12),
      startTime + Math.min(durationSec * 0.85, 2.8),
    );

    const env = this.ctx.createGain();
    const peakGain = (isMelody ? 0.21 : 0.13) * v;
    env.gain.setValueAtTime(0.0001, startTime);
    env.gain.linearRampToValueAtTime(peakGain, startTime + 0.016);
    env.gain.exponentialRampToValueAtTime(peakGain * 0.42, startTime + 0.34);
    env.gain.exponentialRampToValueAtTime(0.0001, startTime + durationSec);

    // Fundamental warm string + stretched 2nd/3rd harmonics
    const osc1 = this.ctx.createOscillator();
    osc1.type = 'triangle';
    osc1.frequency.setValueAtTime(freq, startTime);

    const osc2 = this.ctx.createOscillator();
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(freq * 2.0014, startTime);
    const gain2 = this.ctx.createGain();
    gain2.gain.setValueAtTime(0.24 * v, startTime);

    const osc3 = this.ctx.createOscillator();
    osc3.type = 'sine';
    osc3.frequency.setValueAtTime(freq * 3.004, startTime);
    const gain3 = this.ctx.createGain();
    gain3.gain.setValueAtTime(isMelody ? 0.075 * v : 0.04 * v, startTime);

    // Sub-warmth fundamental sine body
    const oscBody = this.ctx.createOscillator();
    oscBody.type = 'sine';
    oscBody.frequency.setValueAtTime(freq * 0.9994, startTime);
    const bodyGain = this.ctx.createGain();
    bodyGain.gain.setValueAtTime(0.32, startTime);

    osc1.connect(filter);
    oscBody.connect(bodyGain);
    bodyGain.connect(filter);
    osc2.connect(gain2);
    gain2.connect(filter);
    osc3.connect(gain3);
    gain3.connect(filter);

    // Delicate felt-hammer physical transient
    if (this.noiseBuffer) {
      const hammer = this.ctx.createBufferSource();
      hammer.buffer = this.noiseBuffer;
      const hammerFilter = this.ctx.createBiquadFilter();
      hammerFilter.type = 'bandpass';
      hammerFilter.frequency.setValueAtTime(Math.min(1800, freq * 1.9), startTime);
      hammerFilter.Q.setValueAtTime(1.1, startTime);
      const hammerGain = this.ctx.createGain();
      hammerGain.gain.setValueAtTime(0.055 * v, startTime);
      hammer.connect(hammerFilter);
      hammerFilter.connect(hammerGain);
      hammerGain.connect(env);
      hammer.start(startTime);
    }

    filter.connect(env);

    const dest = panner ?? env;
    if (panner) {
      env.connect(panner);
    }
    dest.connect(this.musicBus);
    dest.connect(this.reverbSend);
    if (isMelody && this.delaySend) {
      dest.connect(this.delaySend);
    }

    const stopAt = startTime + durationSec + 0.12;
    osc1.start(startTime);
    oscBody.start(startTime);
    osc2.start(startTime);
    osc3.start(startTime);
    osc1.stop(stopAt);
    oscBody.stop(stopAt);
    osc2.stop(stopAt);
    osc3.stop(stopAt);
  }

  /**
   * Lush detuned orchestral string ensemble + deep cello root warmth.
   */
  private playStringChord(
    bassMidi: number,
    chordMidis: readonly number[],
    startTime: number,
    durationSec: number,
    intensity: number,
  ): void {
    if (!this.ctx || !this.musicBus || !this.reverbSend) return;
    const level = this.currentMood.stringsLevel * intensity;
    if (level < 0.04) return;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.Q.setValueAtTime(0.65, startTime);
    // Breathing cinematic filter swell
    filter.frequency.setValueAtTime(340, startTime);
    filter.frequency.exponentialRampToValueAtTime(580 + level * 290, startTime + durationSec * 0.44);
    filter.frequency.exponentialRampToValueAtTime(360, startTime + durationSec);

    const env = this.ctx.createGain();
    env.gain.setValueAtTime(0.0001, startTime);
    env.gain.linearRampToValueAtTime(0.115 * level, startTime + durationSec * 0.34);
    env.gain.linearRampToValueAtTime(0.095 * level, startTime + durationSec * 0.72);
    env.gain.exponentialRampToValueAtTime(0.0001, startTime + durationSec + 0.65);

    filter.connect(env);
    env.connect(this.musicBus);
    env.connect(this.reverbSend);

    // Warm grounded cello bass note (slightly rich sawtooth damped smoothly)
    const bassFreq = midiToHz(bassMidi);
    const cello = this.ctx.createOscillator();
    cello.type = 'sawtooth';
    cello.frequency.setValueAtTime(bassFreq, startTime);
    const celloGain = this.ctx.createGain();
    celloGain.gain.setValueAtTime(0.28, startTime);
    cello.connect(celloGain);
    celloGain.connect(filter);
    cello.start(startTime);
    cello.stop(startTime + durationSec + 0.8);

    // Lush ensemble chorus upper strings (paired detuned oscillators spread in stereo)
    const detunes = [-7.5, 6.5];
    chordMidis.forEach((midi, idx) => {
      if (!this.ctx) return;
      const baseHz = midiToHz(midi);
      const voicePan = this.createOptionalPanner(this.ctx, ((idx - 1.5) / 2.2) * 0.65);
      const voiceBus = this.ctx.createGain();
      voiceBus.gain.setValueAtTime(0.2, startTime);

      detunes.forEach((det) => {
        if (!this.ctx) return;
        const osc = this.ctx.createOscillator();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(baseHz, startTime);
        osc.detune.setValueAtTime(det, startTime);
        osc.connect(voiceBus);
        osc.start(startTime);
        osc.stop(startTime + durationSec + 0.8);
      });

      if (voicePan) {
        voiceBus.connect(voicePan);
        voicePan.connect(filter);
      } else {
        voiceBus.connect(filter);
      }
    });
  }

  private playCelestaSparkle(midi: number, startTime: number): void {
    if (!this.ctx || !this.musicBus || !this.reverbSend) return;
    const s = this.currentMood.sparkleLevel;
    if (s < 0.08) return;

    const freq = midiToHz(midi);
    const osc = this.ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, startTime);

    const pan = this.createOptionalPanner(this.ctx, (Math.random() - 0.5) * 0.7);
    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(0.065 * s, startTime + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + 2.8);

    osc.connect(gain);
    if (pan) {
      gain.connect(pan);
      pan.connect(this.reverbSend);
      pan.connect(this.musicBus);
    } else {
      gain.connect(this.reverbSend);
      gain.connect(this.musicBus);
    }

    osc.start(startTime);
    osc.stop(startTime + 2.9);
  }

  private scheduleNextBar(): void {
    if (!this.isStarted || !this.ctx) return;
    const bar = COMPOSITION[this.barIndex % COMPOSITION.length] ?? COMPOSITION[0]!;
    const rubato = bar.rubato ?? 1.0;
    const beatSec = (60 / this.currentMood.tempoBpm) * rubato;
    const barSec = beatSec * 4;

    if (!this.isMuted && this.ctx.state === 'running') {
      const now = this.ctx.currentTime + 0.06;

      // Orchestral strings & cello swell smoothly across the full bar
      this.playStringChord(bar.bass, bar.strings, now, barSec * 1.08, bar.intensity);

      // Gentle humanized left-hand felt-piano accompaniment
      for (const note of bar.accompaniment) {
        const humanize = (Math.random() - 0.5) * 0.028;
        this.playFeltPianoNote(
          note.midi,
          now + note.beat * beatSec + humanize,
          note.durationBeats * beatSec * 1.25,
          note.velocity * (0.92 + Math.random() * 0.14),
          false,
        );
      }

      // Expressive singing right-hand melody
      for (const note of bar.melody) {
        const humanize = (Math.random() - 0.5) * 0.022;
        this.playFeltPianoNote(
          note.midi,
          now + note.beat * beatSec + humanize,
          note.durationBeats * beatSec * 1.38,
          note.velocity * (0.95 + Math.random() * 0.1),
          true,
        );
      }

      // Rare magical harp/celesta sparkle on peak bars
      if (bar.sparkle && this.currentSceneId !== 'personal-letter') {
        this.playCelestaSparkle(bar.sparkle, now + beatSec * 1.75);
      }
    }

    this.barIndex = (this.barIndex + 1) % COMPOSITION.length;
    this.loopTimer = window.setTimeout(() => this.scheduleNextBar(), barSec * 1000);
  }

  public dispose(): void {
    if (this.loopTimer !== null) {
      window.clearTimeout(this.loopTimer);
      this.loopTimer = null;
    }
    this.isStarted = false;
    if (this.ctx) {
      void this.ctx.close().catch(() => undefined);
      this.ctx = null;
    }
    this.masterGain = null;
    this.musicBus = null;
    this.reverbSend = null;
    this.delaySend = null;
    this.noiseBuffer = null;
  }
}

export const audioEngine = new MaternalAudioEngine();
