// Gentle retro romantic Web Audio music loop + soft click chime
// Falls back cleanly without any external audio files required

class SoundEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.isPlaying = false;
    this.loopTimer = null;
    this.stepIndex = 0;
  }

  ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.24;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  playTone(freq, duration, startTime, type = 'sine', volume = 0.16) {
    if (!this.ctx || !this.masterGain) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, startTime);

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.exponentialRampToValueAtTime(volume, startTime + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(gain);
    gain.connect(this.masterGain);

    osc.start(startTime);
    osc.stop(startTime + duration + 0.03);
  }

  playSoftClick() {
    try {
      this.ensureContext();
      const now = this.ctx.currentTime;
      this.playTone(659.25, 0.12, now, 'sine', 0.08);
      this.playTone(880.0, 0.14, now + 0.04, 'triangle', 0.06);
    } catch {
      // Ignore if audio context blocked before user gesture
    }
  }

  startBGM() {
    if (this.isPlaying) return;
    try {
      this.ensureContext();
      this.isPlaying = true;
      this.stepIndex = 0;

      // Sweet 6/8 doo-wop inspired romantic chord & melody loop (F - Dm - Bb - C)
      const bars = [
        { bass: 174.61, chord: [349.23, 440.0, 523.25], melody: [523.25, 587.33, 659.25, 698.46, 659.25, 587.33] },
        { bass: 146.83, chord: [293.66, 349.23, 440.0], melody: [587.33, 523.25, 440.0, 523.25, 587.33, 523.25] },
        { bass: 116.54, chord: [233.08, 293.66, 349.23], melody: [466.16, 523.25, 587.33, 698.46, 587.33, 523.25] },
        { bass: 130.81, chord: [261.63, 329.63, 392.0], melody: [523.25, 587.33, 659.25, 587.33, 523.25, 392.0] },
      ];

      const stepMs = 340;

      const scheduleStep = () => {
        if (!this.isPlaying) return;
        const barIdx = Math.floor(this.stepIndex / 6) % bars.length;
        const beatIdx = this.stepIndex % 6;
        const bar = bars[barIdx];
        const now = this.ctx.currentTime + 0.02;

        // Warm bass on beat 0 & 3
        if (beatIdx === 0 || beatIdx === 3) {
          this.playTone(bar.bass, 0.55, now, 'triangle', 0.14);
        }

        // Gentle arpeggiated chord chime
        const chordNote = bar.chord[beatIdx % bar.chord.length];
        this.playTone(chordNote, 0.42, now, 'sine', 0.07);

        // Sweet music-box melody note
        const melNote = bar.melody[beatIdx];
        this.playTone(melNote, 0.48, now, 'sine', 0.11);

        this.stepIndex += 1;
        this.loopTimer = window.setTimeout(scheduleStep, stepMs);
      };

      scheduleStep();
    } catch {
      this.isPlaying = false;
    }
  }

  stopBGM() {
    this.isPlaying = false;
    if (this.loopTimer) {
      clearTimeout(this.loopTimer);
      this.loopTimer = null;
    }
  }

  toggleBGM() {
    if (this.isPlaying) {
      this.stopBGM();
      return false;
    }
    this.startBGM();
    return true;
  }
}

export const soundEngine = new SoundEngine();
