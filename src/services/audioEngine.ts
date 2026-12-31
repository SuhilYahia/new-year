import { AUDIO_CONFIG } from '../config/experienceConfig';

/**
 * Original procedural Web Audio API soundtrack:
 * Soft felt-piano notes, warm ambient string pads, subtle convolution reverb,
 * and delicate harp-chime accents for cinematic interactions.
 *
 * Zero external requests, strictly user-gesture-gated, graceful fallback.
 */
class MaternalAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private reverbSend: GainNode | null = null;
  private isMuted = false;
  private isStarted = false;
  private loopTimer: number | null = null;
  private stepIndex = 0;

  // Tender F major / D minor harmonic progression (frequencies in Hz)
  private readonly chords: readonly (readonly number[])[] = [
    [174.61, 220.0, 261.63, 329.63], // Fmaj7
    [146.83, 174.61, 220.0, 261.63], // Dm7
    [233.08, 293.66, 349.23, 440.0], // Bbmaj7
    [130.81, 196.0, 246.94, 329.63], // Cmaj7(add9 feel)
  ];

  // Delicate felt-piano arpeggio melody over the 4-bar phrase
  private readonly melodyPattern: readonly (number | null)[] = [
    523.25, 659.25, null, 587.33,
    440.0, null, 523.25, 659.25,
    587.33, 523.25, null, 440.0,
    392.0, null, 440.0, 523.25,
    698.46, null, 659.25, 587.33,
    523.25, 440.0, null, 587.33,
    523.25, null, 440.0, 392.0,
    349.23, null, null, null,
  ];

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
        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.setValueAtTime(0.0001, this.ctx.currentTime);
        this.masterGain.connect(this.ctx.destination);

        const reverb = this.createSoftReverb(this.ctx, 3.4, 2.2);
        this.reverbSend = this.ctx.createGain();
        this.reverbSend.gain.setValueAtTime(0.42, this.ctx.currentTime);
        this.reverbSend.connect(reverb);
        reverb.connect(this.masterGain);
      } catch {
        this.ctx = null;
        return false;
      }
    }
    return true;
  }

  private createSoftReverb(ctx: AudioContext, duration: number, decay: number): ConvolverNode {
    const sampleRate = ctx.sampleRate;
    const length = Math.floor(sampleRate * duration);
    const impulse = ctx.createBuffer(2, length, sampleRate);

    for (let ch = 0; ch < 2; ch++) {
      const data = impulse.getChannelData(ch);
      for (let i = 0; i < length; i++) {
        const envelope = Math.pow(1 - i / length, decay);
        // Gentle warm low-pass-like random noise decay
        const prev = i > 0 ? (data[i - 1] ?? 0) : 0;
        const white = (Math.random() * 2 - 1) * envelope * 0.25;
        data[i] = prev * 0.55 + white * 0.45;
      }
    }

    const convolver = ctx.createConvolver();
    convolver.buffer = impulse;
    return convolver;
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
      this.stepIndex = 0;
      this.scheduleLoop();
    }

    if (!this.isMuted) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(Math.max(0.0001, this.masterGain.gain.value), now);
      this.masterGain.gain.exponentialRampToValueAtTime(
        AUDIO_CONFIG.masterVolume,
        now + AUDIO_CONFIG.fadeInSeconds,
      );
    }

    return true;
  }

  public setMuted(muted: boolean): void {
    this.isMuted = muted;
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    const current = Math.max(0.0001, this.masterGain.gain.value);
    this.masterGain.gain.setValueAtTime(current, now);
    if (muted) {
      this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + AUDIO_CONFIG.fadeOutSeconds);
    } else {
      if (this.ctx.state === 'suspended') {
        void this.ctx.resume().catch(() => undefined);
      }
      this.masterGain.gain.exponentialRampToValueAtTime(
        AUDIO_CONFIG.masterVolume,
        now + AUDIO_CONFIG.fadeInSeconds * 0.7,
      );
    }
  }

  public pauseForVisibility(hidden: boolean): void {
    if (!this.ctx || !this.masterGain || !this.isStarted || this.isMuted) return;
    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    const target = hidden ? AUDIO_CONFIG.masterVolume * 0.18 : AUDIO_CONFIG.masterVolume;
    this.masterGain.gain.setValueAtTime(Math.max(0.0001, this.masterGain.gain.value), now);
    this.masterGain.gain.exponentialRampToValueAtTime(target, now + 0.8);
  }

  public playChime(pitchFactor = 1): void {
    if (!this.isStarted || this.isMuted || !this.ctx || !this.masterGain || !this.reverbSend) {
      return;
    }
    const now = this.ctx.currentTime;
    const baseFreq = 587.33 * pitchFactor;
    const osc = this.ctx.createOscillator();
    const oscOver = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(baseFreq, now);
    oscOver.type = 'triangle';
    oscOver.frequency.setValueAtTime(baseFreq * 2, now);

    const overGain = this.ctx.createGain();
    overGain.gain.setValueAtTime(0.14, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(AUDIO_CONFIG.chimeVolume, now + 0.035);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.4);

    osc.connect(gain);
    oscOver.connect(overGain);
    overGain.connect(gain);

    gain.connect(this.masterGain);
    gain.connect(this.reverbSend);

    osc.start(now);
    oscOver.start(now);
    osc.stop(now + 2.5);
    oscOver.stop(now + 2.5);
  }

  private playPadChord(frequencies: readonly number[], durationSec: number): void {
    if (!this.ctx || !this.masterGain || !this.reverbSend) return;
    const now = this.ctx.currentTime;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(520, now);
    filter.Q.setValueAtTime(0.7, now);

    const chordGain = this.ctx.createGain();
    chordGain.gain.setValueAtTime(0.0001, now);
    chordGain.gain.linearRampToValueAtTime(0.11, now + 1.6);
    chordGain.gain.linearRampToValueAtTime(0.08, now + durationSec - 1.2);
    chordGain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

    filter.connect(chordGain);
    chordGain.connect(this.masterGain);
    chordGain.connect(this.reverbSend);

    frequencies.forEach((freq, idx) => {
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq * (idx === 0 ? 1 : 1), now);
      osc.detune.setValueAtTime((idx - 1.5) * 4, now);
      osc.connect(filter);
      osc.start(now);
      osc.stop(now + durationSec + 0.15);
    });
  }

  private playFeltPianoNote(freq: number): void {
    if (!this.ctx || !this.masterGain || !this.reverbSend) return;
    const now = this.ctx.currentTime;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(freq * 2.3, now);
    filter.frequency.exponentialRampToValueAtTime(Math.max(400, freq * 1.15), now + 1.6);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.14, now + 0.028);
    gain.gain.exponentialRampToValueAtTime(0.04, now + 0.55);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.8);

    const osc1 = this.ctx.createOscillator();
    osc1.type = 'triangle';
    osc1.frequency.setValueAtTime(freq, now);

    const osc2 = this.ctx.createOscillator();
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(freq * 0.5, now);

    const subGain = this.ctx.createGain();
    subGain.gain.setValueAtTime(0.18, now);

    osc1.connect(filter);
    osc2.connect(subGain);
    subGain.connect(filter);

    filter.connect(gain);
    gain.connect(this.masterGain);
    gain.connect(this.reverbSend);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + 3.0);
    osc2.stop(now + 3.0);
  }

  private scheduleLoop(): void {
    const beatMs = (60 / AUDIO_CONFIG.tempoBpm) * 1000;
    const tick = () => {
      if (!this.isStarted || !this.ctx) return;

      if (!this.isMuted && this.ctx.state === 'running') {
        if (this.stepIndex % 8 === 0) {
          const chordIdx = Math.floor(this.stepIndex / 8) % this.chords.length;
          const chord = this.chords[chordIdx];
          if (chord) {
            this.playPadChord(chord, (beatMs * 8.4) / 1000);
          }
        }

        const melodyFreq = this.melodyPattern[this.stepIndex % this.melodyPattern.length];
        if (melodyFreq) {
          this.playFeltPianoNote(melodyFreq);
        }
      }

      this.stepIndex = (this.stepIndex + 1) % 32;
      this.loopTimer = window.setTimeout(tick, beatMs);
    };

    tick();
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
    this.reverbSend = null;
  }
}

export const audioEngine = new MaternalAudioEngine();
