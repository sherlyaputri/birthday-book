class SoundEngine {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this.musicPlaying = false;
    this.musicInterval = null;
    this.chordIndex = 0;
    this.masterGain = null;
    this.customAudio = null;
    this.customAudioSrc = '';
  }

  ensureContext() {
    if (this.muted) return null;
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.65;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  setCustomAudioSource(src) {
    const wasPlaying = this.musicPlaying;
    if (this.musicPlaying) {
      this.stopMusic();
    }

    if (!src) {
      if (this.customAudio) {
        this.customAudio.pause();
        this.customAudio.src = '';
        this.customAudio = null;
      }
      this.customAudioSrc = '';
      return;
    }

    if (typeof Audio !== 'undefined') {
      if (!this.customAudio) {
        this.customAudio = new Audio();
        this.customAudio.loop = true;
        this.customAudio.volume = 0.72;
      }
      this.customAudio.src = src;
      this.customAudioSrc = src;
      if (wasPlaying && !this.muted) {
        this.startMusic();
      }
    }
  }

  hasCustomAudio() {
    return Boolean(this.customAudioSrc && this.customAudio);
  }

  setMuted(muted) {
    this.muted = muted;
    if (this.customAudio) {
      this.customAudio.muted = muted;
    }
    if (muted) {
      this.stopMusic();
    }
  }

  playPageFlip() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    const duration = 0.24;
    const bufferSize = Math.floor(ctx.sampleRate * duration);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      const env = Math.sin((i / bufferSize) * Math.PI);
      data[i] = (Math.random() * 2 - 1) * env * 0.45;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(900, now);
    filter.frequency.exponentialRampToValueAtTime(2200, now + 0.14);
    filter.Q.value = 1.4;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.01, now);
    gain.gain.linearRampToValueAtTime(0.22, now + 0.06);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    noise.start(now);
  }

  playSealBreak() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(140, now);
    osc.frequency.exponentialRampToValueAtTime(48, now + 0.18);
    gain.gain.setValueAtTime(0.35, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.22);

    [523.25, 659.25, 783.99].forEach((freq, idx) => {
      const bell = ctx.createOscillator();
      const bGain = ctx.createGain();
      bell.type = 'sine';
      bell.frequency.setValueAtTime(freq, now + 0.05 + idx * 0.045);
      bGain.gain.setValueAtTime(0.001, now + 0.05 + idx * 0.045);
      bGain.gain.linearRampToValueAtTime(0.08, now + 0.08 + idx * 0.045);
      bGain.gain.exponentialRampToValueAtTime(0.001, now + 0.9 + idx * 0.1);
      bell.connect(bGain);
      bGain.connect(this.masterGain);
      bell.start(now + 0.05 + idx * 0.045);
      bell.stop(now + 1.1);
    });
  }

  playStamp() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(190, now);
    osc.frequency.exponentialRampToValueAtTime(55, now + 0.11);
    gain.gain.setValueAtTime(0.4, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.13);
  }

  playWishSpark(step = 0) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const freqs = [587.33, 659.25, 783.99];
    const freq = freqs[step % freqs.length];

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.08, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.95);
    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 1.0);
  }

  playCandleWish() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    const notes = [523.25, 659.25, 783.99, 987.77, 1174.66];
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      const start = now + i * 0.09;
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(0.001, start);
      gain.gain.linearRampToValueAtTime(0.09, start + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0008, start + 1.4);
      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(start);
      osc.stop(start + 1.5);
    });
  }

  playBalladChord(freqs) {
    const ctx = this.ensureContext();
    if (!ctx || !this.musicPlaying) return;
    const now = ctx.currentTime;

    freqs.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      // Gentle acoustic-piano-like arpeggiated voicing
      osc.type = idx === 0 ? 'triangle' : 'sine';
      const onset = now + idx * 0.14;
      osc.frequency.setValueAtTime(freq, onset);

      filter.type = 'lowpass';
      filter.frequency.value = 1150;

      gain.gain.setValueAtTime(0.0001, onset);
      gain.gain.linearRampToValueAtTime(0.04, onset + 0.06);
      gain.gain.exponentialRampToValueAtTime(0.0008, onset + 3.1);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.masterGain);

      osc.start(onset);
      osc.stop(onset + 3.25);
    });
  }

  startSynthBallad() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const chords = [
      [196.0, 293.66, 369.99, 440.0, 493.88], // Gmaj9
      [146.83, 220.0, 293.66, 369.99, 440.0], // Dmaj7
      [164.81, 246.94, 293.66, 392.0, 440.0], // Em9
      [130.81, 196.0, 246.94, 329.63, 392.0], // Cmaj7
    ];

    this.musicPlaying = true;
    this.playBalladChord(chords[this.chordIndex % chords.length]);
    this.chordIndex += 1;

    this.musicInterval = window.setInterval(() => {
      if (!this.musicPlaying) return;
      this.playBalladChord(chords[this.chordIndex % chords.length]);
      this.chordIndex += 1;
    }, 3000);
  }

  startMusic() {
    if (this.muted || this.musicPlaying) return;

    if (this.hasCustomAudio()) {
      this.musicPlaying = true;
      this.customAudio.muted = false;
      this.customAudio.play().catch(() => {
        // Fallback to synth ballad if external audio fails to play
        this.musicPlaying = false;
        this.startSynthBallad();
      });
      return;
    }

    this.startSynthBallad();
  }

  stopMusic() {
    this.musicPlaying = false;
    if (this.customAudio) {
      this.customAudio.pause();
    }
    if (this.musicInterval) {
      window.clearInterval(this.musicInterval);
      this.musicInterval = null;
    }
  }

  toggleMusic() {
    if (this.musicPlaying) {
      this.stopMusic();
      return false;
    }
    if (this.muted) {
      this.muted = false;
    }
    this.startMusic();
    return this.musicPlaying;
  }
}

export const soundEngine = new SoundEngine();
