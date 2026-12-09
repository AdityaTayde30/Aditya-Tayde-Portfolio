// Procedural Web Audio API soundscape for Aditya Tayde – The Maratha Kingdom
// Synthesizes a subtle tanpura-like ambient drone + gentle pentatonic notes without external assets.

class KingdomAudio {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private isPlaying = false;
  private isMuted = true;
  private noteTimer: number | null = null;
  private oscs: OscillatorNode[] = [];

  private ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return false;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return true;
  }

  public start() {
    if (this.isPlaying) return;
    if (!this.ensureContext() || !this.ctx || !this.masterGain) return;

    this.isPlaying = true;
    // Warm D-based historical drone (D2, A2, D3)
    const freqs = [73.42, 110.0, 146.83];
    const gains = [0.055, 0.035, 0.025];

    freqs.forEach((f, idx) => {
      if (!this.ctx || !this.masterGain) return;
      const osc = this.ctx.createOscillator();
      const filter = this.ctx.createBiquadFilter();
      const g = this.ctx.createGain();

      osc.type = idx === 0 ? 'triangle' : 'sine';
      osc.frequency.value = f;
      filter.type = 'lowpass';
      filter.frequency.value = 380;
      g.gain.value = gains[idx];

      osc.connect(filter);
      filter.connect(g);
      g.connect(this.masterGain);
      osc.start();
      this.oscs.push(osc);
    });

    // Pentatonic gentle chime notes (D4, E4, F#4, A4, B4, D5)
    const scale = [293.66, 329.63, 369.99, 440.0, 493.88, 587.33];
    this.noteTimer = window.setInterval(() => {
      if (!this.ctx || !this.masterGain || this.isMuted) return;
      const now = this.ctx.currentTime;
      const note = scale[Math.floor(Math.random() * scale.length)];
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(note, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.035, now + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.4);

      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 2.5);
    }, 2800);

    if (!this.isMuted) {
      this.masterGain.gain.setTargetAtTime(0.65, this.ctx.currentTime, 0.4);
    }
  }

  public setMuted(muted: boolean) {
    this.isMuted = muted;
    if (!muted && !this.isPlaying) {
      this.start();
    }
    if (this.ctx && this.masterGain) {
      this.masterGain.gain.setTargetAtTime(muted ? 0 : 0.65, this.ctx.currentTime, 0.25);
    }
  }

  public getMuted() {
    return this.isMuted;
  }

  public playInteractChime() {
    if (this.isMuted) return;
    if (!this.ensureContext() || !this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    [440, 587.33].forEach((freq, i) => {
      if (!this.ctx || !this.masterGain) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now + i * 0.07);
      gain.gain.setValueAtTime(0.0001, now + i * 0.07);
      gain.gain.exponentialRampToValueAtTime(0.06, now + i * 0.07 + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.07 + 0.45);
      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now + i * 0.07);
      osc.stop(now + i * 0.07 + 0.5);
    });
  }

  public dispose() {
    if (this.noteTimer !== null) {
      clearInterval(this.noteTimer);
      this.noteTimer = null;
    }
    this.oscs.forEach((o) => {
      try {
        o.stop();
      } catch {
        // ignore
      }
    });
    this.oscs = [];
    if (this.ctx) {
      this.ctx.close().catch(() => {});
      this.ctx = null;
    }
    this.isPlaying = false;
  }
}

export const kingdomAudio = new KingdomAudio();
