// Lightweight Web Audio API 8-bit chiptune sound effects synthesizer
class PixelSoundEngine {
  private ctx: AudioContext | null = null;
  public enabled = true;

  private ensureContext(): AudioContext | null {
    if (!this.enabled || typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private playTone(
    freq: number,
    duration: number,
    type: OscillatorType = 'square',
    volume = 0.06,
    delay = 0
  ) {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(volume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration);
  }

  playStep() {
    this.playTone(220, 0.045, 'triangle', 0.05);
  }

  playTalk() {
    this.playTone(440, 0.06, 'square', 0.04, 0);
    this.playTone(587, 0.08, 'square', 0.04, 0.06);
  }

  playHint() {
    this.playTone(523.25, 0.07, 'triangle', 0.06, 0);
    this.playTone(659.25, 0.07, 'triangle', 0.06, 0.07);
    this.playTone(783.99, 0.11, 'triangle', 0.06, 0.14);
  }

  playCorrect() {
    this.playTone(523.25, 0.08, 'square', 0.05, 0);
    this.playTone(659.25, 0.08, 'square', 0.05, 0.08);
    this.playTone(783.99, 0.08, 'square', 0.05, 0.16);
    this.playTone(1046.5, 0.18, 'square', 0.06, 0.24);
  }

  playWrong() {
    this.playTone(280, 0.11, 'sawtooth', 0.05, 0);
    this.playTone(210, 0.18, 'sawtooth', 0.05, 0.11);
  }

  playVictory() {
    const notes = [523.25, 659.25, 783.99, 659.25, 1046.5];
    const delays = [0, 0.09, 0.18, 0.27, 0.36];
    notes.forEach((n, i) => {
      this.playTone(n, i === notes.length - 1 ? 0.3 : 0.08, 'square', 0.05, delays[i]);
    });
  }
}

export const pixelSound = new PixelSoundEngine();
