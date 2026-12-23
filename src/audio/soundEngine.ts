import { MusicTrack } from '../types';

// 100% Offline Procedural Web Audio API Music & Tactile Toca Foley Synthesizer
class SoundEngine {
  private ctx: AudioContext | null = null;
  private musicEnabled = true;
  private sfxEnabled = true;
  private currentTrack: MusicTrack | null = null;
  private loopTimer: number | null = null;
  private stepIndex = 0;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public setSettings(music: boolean, sfx: boolean) {
    this.musicEnabled = music;
    this.sfxEnabled = sfx;
    if (!music) {
      this.stopMusic();
    } else if (this.currentTrack && !this.loopTimer) {
      this.playMusic(this.currentTrack);
    }
  }

  public unlockAudio() {
    this.ensureContext();
    if (this.musicEnabled && this.currentTrack && !this.loopTimer) {
      this.playMusic(this.currentTrack);
    }
  }

  private playTone(
    freq: number,
    duration: number,
    type: OscillatorType = 'sine',
    volume = 0.08,
    delay = 0,
    slideTo?: number
  ) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (slideTo) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, slideTo), now + duration);
    }
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  public playMusic(track: MusicTrack) {
    this.currentTrack = track;
    if (!this.musicEnabled) return;
    if (this.loopTimer) {
      window.clearInterval(this.loopTimer);
      this.loopTimer = null;
    }
    this.stepIndex = 0;

    // Cheerful Toca-inspired melodies (frequencies in Hz)
    const tracks: Record<MusicTrack, { tempoMs: number; melody: number[]; bass: number[]; wave: OscillatorType }> = {
      title: {
        tempoMs: 260,
        wave: 'triangle',
        melody: [523.25, 659.25, 783.99, 659.25, 880, 783.99, 659.25, 0, 587.33, 659.25, 783.99, 1046.5, 880, 783.99, 659.25, 523.25],
        bass: [261.63, 0, 196, 0, 220, 0, 196, 0, 174.61, 0, 196, 0, 261.63, 0, 196, 0],
      },
      bop_city: {
        tempoMs: 290,
        wave: 'sine',
        melody: [523.25, 0, 659.25, 783.99, 880, 0, 783.99, 659.25, 587.33, 659.25, 0, 523.25, 659.25, 783.99, 523.25, 0],
        bass: [261.63, 0, 261.63, 0, 220, 0, 220, 0, 174.61, 0, 196, 0, 261.63, 0, 196, 0],
      },
      ok_street: {
        tempoMs: 270,
        wave: 'triangle',
        melody: [587.33, 659.25, 739.99, 880, 739.99, 0, 659.25, 587.33, 493.88, 587.33, 739.99, 659.25, 587.33, 0, 880, 0],
        bass: [293.66, 0, 220, 0, 246.94, 0, 196, 0, 196, 0, 220, 0, 293.66, 0, 220, 0],
      },
      voxella: {
        tempoMs: 210,
        wave: 'square',
        melody: [440, 523.25, 659.25, 0, 783.99, 659.25, 523.25, 659.25, 440, 0, 587.33, 659.25, 880, 783.99, 659.25, 523.25],
        bass: [110, 110, 164.81, 0, 130.81, 130.81, 196, 0, 110, 110, 146.83, 0, 164.81, 196, 220, 0],
      },
      morning_meadows: {
        tempoMs: 340,
        wave: 'sine',
        melody: [392, 493.88, 587.33, 783.99, 659.25, 587.33, 493.88, 0, 440, 523.25, 659.25, 587.33, 493.88, 0, 392, 0],
        bass: [196, 0, 246.94, 0, 261.63, 0, 196, 0, 220, 0, 196, 0, 146.83, 0, 196, 0],
      },
      villa: {
        tempoMs: 360,
        wave: 'sine',
        melody: [523.25, 659.25, 783.99, 987.77, 880, 0, 783.99, 659.25, 698.46, 880, 783.99, 659.25, 587.33, 0, 523.25, 0],
        bass: [174.61, 0, 261.63, 0, 220, 0, 261.63, 0, 174.61, 0, 196, 0, 261.63, 0, 196, 0],
      },
      space: {
        tempoMs: 380,
        wave: 'sine',
        melody: [659.25, 783.99, 1046.5, 987.77, 0, 783.99, 659.25, 587.33, 523.25, 783.99, 1174.66, 1046.5, 0, 880, 783.99, 0],
        bass: [130.81, 0, 196, 0, 164.81, 0, 196, 0, 174.61, 0, 196, 0, 130.81, 0, 196, 0],
      },
    };

    const spec = tracks[track] || tracks.bop_city;
    this.loopTimer = window.setInterval(() => {
      if (!this.musicEnabled) return;
      if (!this.ctx || this.ctx.state !== 'running') return;
      const i = this.stepIndex % spec.melody.length;
      const m = spec.melody[i];
      const b = spec.bass[i];
      const vol = spec.wave === 'square' ? 0.022 : 0.042;
      if (m > 0) this.playTone(m, spec.tempoMs / 1000 * 0.85, spec.wave, vol);
      if (b > 0) this.playTone(b, spec.tempoMs / 1000 * 1.1, 'sine', 0.035);
      this.stepIndex++;
    }, spec.tempoMs);
  }

  public stopMusic() {
    if (this.loopTimer) {
      window.clearInterval(this.loopTimer);
      this.loopTimer = null;
    }
  }

  // Cute Toca Boca-style vocal giggles, reactions & optional user-recorded Rana voice clip!
  private customVoiceUrl: string | null = null;

  public loadCustomVoice() {
    try {
      const saved = localStorage.getItem('toca_boca_rana_custom_voice');
      if (saved) this.customVoiceUrl = saved;
    } catch {
      // ignore
    }
  }

  public setCustomVoice(dataUrl: string | null) {
    this.customVoiceUrl = dataUrl;
    try {
      if (dataUrl) localStorage.setItem('toca_boca_rana_custom_voice', dataUrl);
      else localStorage.removeItem('toca_boca_rana_custom_voice');
    } catch {
      // ignore
    }
  }

  public hasCustomVoice(): boolean {
    return Boolean(this.customVoiceUrl);
  }

  public voice(mood: 'giggle' | 'yay' | 'yummy' | 'hi' | 'sleepy' | 'ooh') {
    if (!this.sfxEnabled) return;
    if (this.customVoiceUrl && (mood === 'hi' || mood === 'giggle' || mood === 'yay')) {
      try {
        const audio = new Audio(this.customVoiceUrl);
        audio.volume = 0.9;
        audio.play().catch(() => {});
        return;
      } catch {
        // fallback to cute synth giggle
      }
    }
    switch (mood) {
      case 'giggle':
        // Playful Toca-style child giggle "he-he-he!"
        this.playTone(620, 0.08, 'sine', 0.14, 0, 860);
        this.playTone(690, 0.08, 'sine', 0.14, 0.09, 940);
        this.playTone(760, 0.11, 'sine', 0.15, 0.18, 1080);
        break;
      case 'yay':
        this.playTone(540, 0.12, 'triangle', 0.14, 0, 880);
        this.playTone(880, 0.22, 'sine', 0.15, 0.1, 1180);
        break;
      case 'yummy':
        this.playTone(460, 0.09, 'sine', 0.13, 0, 620);
        this.playTone(620, 0.16, 'sine', 0.14, 0.1, 790);
        break;
      case 'hi':
        this.playTone(580, 0.11, 'sine', 0.14, 0, 920);
        this.playTone(820, 0.14, 'triangle', 0.12, 0.09, 980);
        break;
      case 'sleepy':
        this.playTone(420, 0.25, 'sine', 0.09, 0, 290);
        break;
      case 'ooh':
        this.playTone(480, 0.16, 'sine', 0.12, 0, 740);
        break;
    }
  }

  public sfx(
    name:
      | 'pop'
      | 'drop'
      | 'eat'
      | 'drink'
      | 'dress'
      | 'switch'
      | 'water'
      | 'magic'
      | 'gift'
      | 'crumpet'
      | 'levelup'
      | 'coin'
      | 'camera'
      | 'door'
      | 'drum'
      | 'guitar'
      | 'synth'
      | 'claw'
      | 'error'
      | 'boop',
    extraPitch?: number
  ) {
    if (!this.sfxEnabled) return;
    switch (name) {
      case 'pop':
        this.playTone(420, 0.08, 'sine', 0.12, 0, 680);
        break;
      case 'drop':
        this.playTone(300, 0.09, 'triangle', 0.11, 0, 160);
        break;
      case 'boop':
        this.playTone(540, 0.07, 'sine', 0.1, 0, 620);
        break;
      case 'eat':
        this.playTone(260, 0.07, 'triangle', 0.12, 0, 180);
        this.playTone(310, 0.07, 'triangle', 0.12, 0.1, 200);
        this.playTone(520, 0.12, 'sine', 0.1, 0.2, 720);
        break;
      case 'drink':
        this.playTone(380, 0.1, 'sine', 0.1, 0, 620);
        this.playTone(480, 0.12, 'sine', 0.1, 0.11, 760);
        break;
      case 'dress':
        this.playTone(523, 0.07, 'triangle', 0.1, 0);
        this.playTone(659, 0.07, 'triangle', 0.1, 0.06);
        this.playTone(784, 0.12, 'triangle', 0.11, 0.12);
        break;
      case 'switch':
        this.playTone(880, 0.04, 'square', 0.06, 0, 620);
        break;
      case 'water':
        this.playTone(600, 0.08, 'sine', 0.09, 0, 950);
        this.playTone(720, 0.08, 'sine', 0.08, 0.08, 1100);
        this.playTone(550, 0.1, 'sine', 0.07, 0.16, 850);
        break;
      case 'magic':
        [523, 659, 784, 1046, 1318].forEach((f, idx) =>
          this.playTone(f, 0.16, 'sine', 0.1, idx * 0.06)
        );
        break;
      case 'gift':
        this.playTone(440, 0.1, 'triangle', 0.12, 0);
        this.playTone(554, 0.1, 'triangle', 0.12, 0.09);
        this.playTone(659, 0.1, 'triangle', 0.12, 0.18);
        this.playTone(880, 0.28, 'sine', 0.14, 0.27);
        break;
      case 'crumpet':
        this.playTone(740, 0.09, 'sine', 0.12, 0, 980);
        this.playTone(980, 0.1, 'sine', 0.12, 0.1, 1280);
        this.playTone(1174, 0.22, 'triangle', 0.13, 0.2);
        break;
      case 'levelup':
        [523, 659, 784, 1046, 784, 1046, 1318].forEach((f, idx) =>
          this.playTone(f, 0.15, 'triangle', 0.13, idx * 0.08)
        );
        break;
      case 'coin':
        this.playTone(987, 0.08, 'sine', 0.11, 0);
        this.playTone(1318, 0.18, 'sine', 0.12, 0.07);
        break;
      case 'camera':
        this.playTone(1200, 0.04, 'square', 0.06, 0, 400);
        this.playTone(620, 0.06, 'sine', 0.08, 0.06, 820);
        break;
      case 'door':
        this.playTone(220, 0.12, 'triangle', 0.1, 0, 340);
        break;
      case 'drum':
        this.playTone(extraPitch || 150, 0.15, 'sine', 0.2, 0, 55);
        break;
      case 'guitar':
        this.playTone(extraPitch || 330, 0.28, 'sawtooth', 0.06, 0);
        this.playTone((extraPitch || 330) * 1.25, 0.26, 'triangle', 0.07, 0.03);
        break;
      case 'synth':
        this.playTone(extraPitch || 523, 0.22, 'triangle', 0.12, 0);
        break;
      case 'claw':
        this.playTone(300, 0.25, 'sawtooth', 0.05, 0, 180);
        break;
      case 'error':
        this.playTone(220, 0.12, 'sawtooth', 0.07, 0, 150);
        this.playTone(165, 0.16, 'sawtooth', 0.07, 0.12, 120);
        break;
    }
  }
}

export const soundEngine = new SoundEngine();
