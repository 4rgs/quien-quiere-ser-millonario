class BackgroundMusic {
  private audioContext: AudioContext | null = null;
  private gainNode: GainNode | null = null;
  private isPlaying: boolean = false;
  private intervalId: number | null = null;
  private currentStep: number = 0;
  private enabled: boolean = true;
  private volume: number = 0.08;

  private readonly notes = [
    262, 294, 330, 349, 392, 440, 494, 523,
    494, 440, 392, 349, 330, 294, 262, 294
  ];

  private readonly durations = [
    0.25, 0.25, 0.25, 0.5, 0.25, 0.25, 0.25, 0.5,
    0.25, 0.25, 0.25, 0.5, 0.25, 0.25, 0.25, 0.5
  ];

  private getContext(): AudioContext {
    if (!this.audioContext) {
      this.audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    return this.audioContext;
  }

  private getGainNode(): GainNode {
    if (!this.gainNode) {
      const ctx = this.getContext();
      this.gainNode = ctx.createGain();
      this.gainNode.connect(ctx.destination);
      this.gainNode.gain.setValueAtTime(this.volume, this.getContext().currentTime);
    }
    return this.gainNode;
  }

  setEnabled(enabled: boolean): void {
    this.enabled = enabled;
    if (!enabled) {
      this.stop();
    }
  }

  isEnabled(): boolean {
    return this.enabled;
  }

  setVolume(volume: number): void {
    this.volume = Math.max(0, Math.min(1, volume));
    if (this.gainNode) {
      this.gainNode.gain.setTargetAtTime(this.volume, this.getContext().currentTime, 0.1);
    }
  }

  private playNote(frequency: number, duration: number): void {
    if (!this.enabled) return;

    try {
      const ctx = this.getContext();
      const gain = this.getGainNode();

      const oscillator = ctx.createOscillator();
      const noteGain = ctx.createGain();

      oscillator.connect(noteGain);
      noteGain.connect(gain);

      oscillator.type = 'sine';
      oscillator.frequency.setValueAtTime(frequency, ctx.currentTime);

      noteGain.gain.setValueAtTime(0.3, ctx.currentTime);
      noteGain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + duration);

      oscillator.start(ctx.currentTime);
      oscillator.stop(ctx.currentTime + duration);
    } catch (e) {
      console.warn('Music note failed:', e);
    }
  }

  play(): void {
    if (!this.enabled || this.isPlaying) return;

    try {
      this.getContext();
      if (this.audioContext?.state === 'suspended') {
        this.audioContext.resume();
      }

      this.isPlaying = true;

      const playStep = () => {
        if (!this.isPlaying || !this.enabled) return;

        this.playNote(this.notes[this.currentStep], this.durations[this.currentStep] * 0.8);
        this.currentStep = (this.currentStep + 1) % this.notes.length;
      };

      playStep();

      let timeSinceLastNote = 0;
      const baseInterval = 300;

      this.intervalId = window.setInterval(() => {
        if (!this.isPlaying) return;

        timeSinceLastNote += 16;
        const currentDuration = this.durations[this.currentStep] * baseInterval;

        if (timeSinceLastNote >= currentDuration) {
          playStep();
          timeSinceLastNote = 0;
        }
      }, 16);

    } catch (e) {
      console.warn('Background music failed:', e);
    }
  }

  stop(): void {
    this.isPlaying = false;
    if (this.intervalId !== null) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }

  toggle(): void {
    if (this.isPlaying) {
      this.stop();
    } else {
      this.play();
    }
  }

  fadeOut(duration: number = 1000): void {
    if (!this.gainNode) return;

    this.gainNode.gain.setTargetAtTime(0, this.getContext().currentTime, duration / 3000);

    setTimeout(() => {
      this.stop();
      if (this.gainNode) {
        this.gainNode.gain.setTargetAtTime(this.volume, this.getContext().currentTime, 0.1);
      }
    }, duration);
  }
}

export const backgroundMusic = new BackgroundMusic();
