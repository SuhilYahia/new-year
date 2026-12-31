import { describe, expect, it } from 'vitest';
import { audioEngine } from '../services/audioEngine';

describe('Audio engine safety guards', () => {
  it('never starts playing before explicit user interaction', () => {
    expect(audioEngine.started).toBe(false);
  });

  it('handles missing Web Audio API gracefully without throwing', () => {
    expect(() => audioEngine.setSceneMood('finale')).not.toThrow();
    expect(() => audioEngine.setSceneMood('personal-letter')).not.toThrow();
    expect(() => audioEngine.playChime(1.0)).not.toThrow();
    expect(() => audioEngine.setMuted(true)).not.toThrow();
    expect(() => audioEngine.setMuted(false)).not.toThrow();
    expect(audioEngine.muted).toBe(false);
    // In jsdom without AudioContext, start returns false safely
    expect(audioEngine.start()).toBe(false);
  });
});
