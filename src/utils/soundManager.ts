type SoundType = 
  | 'correct' 
  | 'incorrect' 
  | 'select' 
  | 'confirm' 
  | 'lifeline' 
  | 'timer' 
  | 'win' 
  | 'lose' 
  | 'start' 
  | 'suspense'
  | 'trumpet'
  | 'fanfare';

class SoundManager {
  private audioContext: AudioContext | null = null;
  private enabled: boolean = true;

  private getContext(): AudioContext {
    if (!this.audioContext) {
      this.audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    return this.audioContext;
  }

  setEnabled(enabled: boolean): void {
    this.enabled = enabled;
  }

  isEnabled(): boolean {
    return this.enabled;
  }

  private playTone(frequency: number, duration: number, type: OscillatorType = 'sine', volume: number = 0.3): void {
    if (!this.enabled) return;

    try {
      const ctx = this.getContext();
      const oscillator = ctx.createOscillator();
      const gainNode = ctx.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(ctx.destination);

      oscillator.type = type;
      oscillator.frequency.setValueAtTime(frequency, ctx.currentTime);

      gainNode.gain.setValueAtTime(volume, ctx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + duration);

      oscillator.start(ctx.currentTime);
      oscillator.stop(ctx.currentTime + duration);
    } catch (e) {
      console.warn('Sound playback failed:', e);
    }
  }

  private playMelody(notes: { freq: number; dur: number; delay: number; type?: OscillatorType }[]): void {
    if (!this.enabled) return;

    notes.forEach(({ freq, dur, delay, type = 'sine' }) => {
      setTimeout(() => this.playTone(freq, dur, type), delay);
    });
  }

  play(soundType: SoundType): void {
    if (!this.enabled) return;

    switch (soundType) {
      case 'correct':
        this.playMelody([
          { freq: 523.25, dur: 0.15, delay: 0 },
          { freq: 659.25, dur: 0.15, delay: 150 },
          { freq: 783.99, dur: 0.3, delay: 300 },
        ]);
        break;

      case 'incorrect':
        this.playMelody([
          { freq: 329.63, dur: 0.2, delay: 0 },
          { freq: 261.63, dur: 0.4, delay: 200 },
        ]);
        break;

      case 'select':
        this.playTone(440, 0.1, 'sine', 0.2);
        break;

      case 'confirm':
        this.playMelody([
          { freq: 440, dur: 0.1, delay: 0 },
          { freq: 554.37, dur: 0.15, delay: 100 },
        ]);
        break;

      case 'lifeline':
        this.playMelody([
          { freq: 392, dur: 0.1, delay: 0 },
          { freq: 523.25, dur: 0.1, delay: 100 },
          { freq: 659.25, dur: 0.2, delay: 200 },
        ]);
        break;

      case 'timer':
        this.playTone(800, 0.05, 'square', 0.1);
        break;

      case 'win':
        this.playMelody([
          { freq: 523.25, dur: 0.15, delay: 0, type: 'square' },
          { freq: 659.25, dur: 0.15, delay: 150, type: 'square' },
          { freq: 783.99, dur: 0.15, delay: 300, type: 'square' },
          { freq: 1046.5, dur: 0.5, delay: 450, type: 'square' },
        ]);
        break;

      case 'lose':
        this.playMelody([
          { freq: 440, dur: 0.2, delay: 0 },
          { freq: 415.3, dur: 0.2, delay: 200 },
          { freq: 392, dur: 0.2, delay: 400 },
          { freq: 349.23, dur: 0.5, delay: 600 },
        ]);
        break;

      case 'start':
        this.playMelody([
          { freq: 392, dur: 0.15, delay: 0 },
          { freq: 440, dur: 0.15, delay: 150 },
          { freq: 523.25, dur: 0.15, delay: 300 },
          { freq: 659.25, dur: 0.3, delay: 450 },
        ]);
        break;

      case 'suspense':
        this.playTone(220, 0.8, 'sine', 0.15);
        break;

      case 'trumpet':
        this.playMelody([
          { freq: 523.25, dur: 0.15, delay: 0, type: 'sawtooth' },
          { freq: 659.25, dur: 0.15, delay: 100, type: 'sawtooth' },
          { freq: 783.99, dur: 0.15, delay: 200, type: 'sawtooth' },
          { freq: 659.25, dur: 0.1, delay: 350, type: 'sawtooth' },
          { freq: 523.25, dur: 0.3, delay: 450, type: 'sawtooth' },
        ]);
        break;

      case 'fanfare':
        this.playMelody([
          { freq: 392, dur: 0.12, delay: 0, type: 'sawtooth' },
          { freq: 523.25, dur: 0.12, delay: 120, type: 'sawtooth' },
          { freq: 659.25, dur: 0.12, delay: 240, type: 'sawtooth' },
          { freq: 783.99, dur: 0.12, delay: 360, type: 'sawtooth' },
          { freq: 659.25, dur: 0.12, delay: 500, type: 'sawtooth' },
          { freq: 523.25, dur: 0.12, delay: 620, type: 'sawtooth' },
          { freq: 392, dur: 0.25, delay: 740, type: 'sawtooth' },
        ]);
        break;
    }
  }

  resume(): void {
    if (this.audioContext?.state === 'suspended') {
      this.audioContext.resume();
    }
  }
}

export const soundManager = new SoundManager();
