/**
 * Spatial Soundscape Engine for "The Royal Darbar"
 * Pure Web Audio API synthesis: zero external asset failures,
 * instant mobile unlock on first tap (breaking the wax seal).
 * Includes smooth Shankh + Ghanti + Shehnai opening, Dhol & Nagade rhythms,
 * and toggleable Tanpura + Sitar + Bansuri acoustic background score.
 */

class RoyalSoundEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.bgGain = null;
    this.isMuted = false;
    this.isInitialized = false;
    this.bgPlaying = false;
    this.bgTimer = null;
    this.tanpuraNodes = [];
    this.anthemTimer = null;
    this.anthemGain = null;
  }

  init() {
    if (this.isInitialized && this.ctx) {
      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      return true;
    }

    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return false;

    this.ctx = new AudioCtx();
    const compressor = this.ctx.createDynamicsCompressor();
    compressor.threshold.setValueAtTime(-14, this.ctx.currentTime);
    compressor.ratio.setValueAtTime(4, this.ctx.currentTime);

    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.setValueAtTime(this.isMuted ? 0 : 0.88, this.ctx.currentTime);

    this.bgGain = this.ctx.createGain();
    this.bgGain.gain.setValueAtTime(0.32, this.ctx.currentTime);

    this.bgGain.connect(this.masterGain);
    this.masterGain.connect(compressor);
    compressor.connect(this.ctx.destination);

    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }

    this.isInitialized = true;
    return true;
  }

  setMuted(muted) {
    this.isMuted = muted;
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setTargetAtTime(muted ? 0 : 0.88, now, 0.08);
  }

  toggleMute() {
    this.setMuted(!this.isMuted);
    return this.isMuted;
  }

  createNoiseBuffer(durationSec = 1.5) {
    const sampleRate = this.ctx.sampleRate;
    const length = Math.floor(sampleRate * durationSec);
    const buffer = this.ctx.createBuffer(1, length, sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    return buffer;
  }

  /**
   * Act 0 Smooth Grand Opening:
   * Crisp wax crack + silk curtain sweep + auspicious Shankh (conch) + bronze Ghanti bell + soft Dholak welcome beat
   */
  playSealBreakAndCurtains() {
    if (!this.init()) return;
    const now = this.ctx.currentTime;

    // 1. Crisp wax crack
    const crackNoise = this.ctx.createBufferSource();
    crackNoise.buffer = this.createNoiseBuffer(0.18);
    const crackFilter = this.ctx.createBiquadFilter();
    crackFilter.type = 'bandpass';
    crackFilter.frequency.setValueAtTime(2200, now);
    crackFilter.Q.setValueAtTime(2.2, now);
    const crackGain = this.ctx.createGain();
    crackGain.gain.setValueAtTime(0.55, now);
    crackGain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
    crackNoise.connect(crackFilter);
    crackFilter.connect(crackGain);
    crackGain.connect(this.masterGain);
    crackNoise.start(now);

    // 2. Smooth heavy velvet silk curtain whoosh
    const whooshNoise = this.ctx.createBufferSource();
    whooshNoise.buffer = this.createNoiseBuffer(1.7);
    const whooshFilter = this.ctx.createBiquadFilter();
    whooshFilter.type = 'bandpass';
    whooshFilter.frequency.setValueAtTime(220, now + 0.08);
    whooshFilter.frequency.exponentialRampToValueAtTime(920, now + 0.65);
    whooshFilter.frequency.exponentialRampToValueAtTime(190, now + 1.65);
    whooshFilter.Q.setValueAtTime(0.95, now);
    const whooshGain = this.ctx.createGain();
    whooshGain.gain.setValueAtTime(0.001, now + 0.06);
    whooshGain.gain.linearRampToValueAtTime(0.28, now + 0.5);
    whooshGain.gain.exponentialRampToValueAtTime(0.001, now + 1.65);
    whooshNoise.connect(whooshFilter);
    whooshFilter.connect(whooshGain);
    whooshGain.connect(this.masterGain);
    whooshNoise.start(now + 0.06);

    // 3. Auspicious Shankh (conch) gentle warm swell (smooth opening)
    const shankhOsc = this.ctx.createOscillator();
    shankhOsc.type = 'triangle';
    shankhOsc.frequency.setValueAtTime(277.18, now + 0.22);
    shankhOsc.frequency.linearRampToValueAtTime(293.66, now + 0.7);
    shankhOsc.frequency.setValueAtTime(293.66, now + 1.7);
    const shankhFilter = this.ctx.createBiquadFilter();
    shankhFilter.type = 'lowpass';
    shankhFilter.frequency.setValueAtTime(750, now + 0.22);
    const shankhGain = this.ctx.createGain();
    shankhGain.gain.setValueAtTime(0.001, now + 0.22);
    shankhGain.gain.linearRampToValueAtTime(0.14, now + 0.65);
    shankhGain.gain.exponentialRampToValueAtTime(0.001, now + 2.3);
    shankhOsc.connect(shankhFilter);
    shankhFilter.connect(shankhGain);
    shankhGain.connect(this.masterGain);
    shankhOsc.start(now + 0.22);
    shankhOsc.stop(now + 2.35);

    // 4. Resonant temple bell (Ghanti) for Ganesh / Kalash invocation
    this.triggerTempleBell(now + 0.28, 0.2);
    this.triggerTempleBell(now + 0.95, 0.12);
  }

  triggerTempleBell(startTime, scale = 0.2) {
    const bellFreqs = [587.33, 1174.66, 1760, 2349.32];
    const bellAmps = [scale, scale * 0.55, scale * 0.3, scale * 0.18];
    bellFreqs.forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, startTime);
      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.001, startTime);
      gain.gain.linearRampToValueAtTime(bellAmps[idx], startTime + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0008, startTime + 3.2 - idx * 0.35);
      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(startTime);
      osc.stop(startTime + 3.4);
    });
  }

  /** Grand Dhol & Nagade celebratory cadence (used on Baraat & Flower Shower) */
  playDholNagade() {
    if (!this.init()) return;
    const now = this.ctx.currentTime;

    // Dhol bass hits ("Dha - Dhin - Na - Dha - Dha")
    const dholPattern = [
      { t: 0.0, f1: 128, f2: 50, amp: 0.48 },
      { t: 0.24, f1: 145, f2: 56, amp: 0.42 },
      { t: 0.42, f1: 118, f2: 48, amp: 0.5 },
      { t: 0.72, f1: 138, f2: 54, amp: 0.45 },
      { t: 0.9, f1: 162, f2: 64, amp: 0.38 },
      { t: 1.08, f1: 120, f2: 46, amp: 0.52 },
    ];
    dholPattern.forEach((hit) => {
      const osc = this.ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(hit.f1, now + hit.t);
      osc.frequency.exponentialRampToValueAtTime(hit.f2, now + hit.t + 0.19);
      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(hit.amp, now + hit.t);
      gain.gain.exponentialRampToValueAtTime(0.001, now + hit.t + 0.22);
      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now + hit.t);
      osc.stop(now + hit.t + 0.24);
    });

    // Nagade (kettle drum crisp metallic/skin slap rolls)
    const nagadeTimes = [0.12, 0.32, 0.54, 0.62, 0.82, 0.99, 1.16, 1.24];
    nagadeTimes.forEach((offset, idx) => {
      const osc = this.ctx.createOscillator();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(280 + (idx % 2) * 55, now + offset);
      osc.frequency.exponentialRampToValueAtTime(145, now + offset + 0.09);

      const noise = this.ctx.createBufferSource();
      noise.buffer = this.createNoiseBuffer(0.07);
      const bp = this.ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(1850, now + offset);

      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.24, now + offset);
      g.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.1);

      osc.connect(g);
      noise.connect(bp);
      bp.connect(g);
      g.connect(this.masterGain);
      osc.start(now + offset);
      noise.start(now + offset);
      osc.stop(now + offset + 0.11);
    });

    // Bright Shehnai celebratory phrase
    const shehnaiNotes = [587.33, 659.25, 739.99, 880.0];
    shehnaiNotes.forEach((freq, idx) => {
      const t = now + 0.15 + idx * 0.22;
      const osc = this.ctx.createOscillator();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(freq * 0.98, t);
      osc.frequency.linearRampToValueAtTime(freq, t + 0.05);
      const lp = this.ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(2100, t);
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.001, t);
      g.gain.linearRampToValueAtTime(0.11, t + 0.04);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.34);
      osc.connect(lp);
      lp.connect(g);
      g.connect(this.masterGain);
      osc.start(t);
      osc.stop(t + 0.36);
    });
  }

  /** Toggleable soft acoustic instrumental: Tanpura drone + Sitar plucks + Bansuri flute */
  startBackgroundScore() {
    if (!this.init() || this.bgPlaying) return;
    this.bgPlaying = true;
    const now = this.ctx.currentTime;

    const droneFreqs = [146.83, 220.0, 293.66];
    droneFreqs.forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      osc.type = idx === 0 ? 'sawtooth' : 'triangle';
      osc.frequency.setValueAtTime(freq, now);

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(idx === 0 ? 480 : 620, now);

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(idx === 0 ? 0.09 : 0.055, now + 2.0);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.bgGain);
      osc.start(now);
      this.tanpuraNodes.push({ osc, gain });
    });

    const ragaNotes = [293.66, 329.63, 369.99, 440.0, 493.88, 587.33, 659.25];
    let step = 0;

    const schedulePhrase = () => {
      if (!this.bgPlaying || !this.ctx) return;
      const t = this.ctx.currentTime;

      const sitarFreq = ragaNotes[(step * 2 + (step % 3)) % ragaNotes.length];
      this.triggerSitarNote(sitarFreq, t, 0.14);

      if (step % 2 === 1) {
        const fluteFreq = ragaNotes[(step + 3) % ragaNotes.length];
        this.triggerBansuriNote(fluteFreq, t + 0.45, 1.4, 0.085);
      }

      step += 1;
      this.bgTimer = setTimeout(schedulePhrase, 1850);
    };

    this.bgTimer = setTimeout(schedulePhrase, 1200);
  }

  triggerSitarNote(freq, startTime, volume = 0.15) {
    if (!this.ctx || !this.bgGain) return;
    const osc = this.ctx.createOscillator();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(freq * 0.992, startTime);
    osc.frequency.exponentialRampToValueAtTime(freq, startTime + 0.07);

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(freq * 2.8, startTime);
    filter.frequency.exponentialRampToValueAtTime(freq * 1.1, startTime + 1.4);
    filter.Q.setValueAtTime(2.6, startTime);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.001, startTime);
    gain.gain.linearRampToValueAtTime(volume, startTime + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, startTime + 1.8);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.bgGain);
    osc.start(startTime);
    osc.stop(startTime + 1.9);
  }

  triggerBansuriNote(freq, startTime, duration = 1.3, volume = 0.09) {
    if (!this.ctx || !this.bgGain) return;
    const osc = this.ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq * 0.985, startTime);
    osc.frequency.linearRampToValueAtTime(freq, startTime + 0.18);

    const lfo = this.ctx.createOscillator();
    lfo.frequency.setValueAtTime(4.8, startTime);
    const lfoGain = this.ctx.createGain();
    lfoGain.gain.setValueAtTime(3.2, startTime);
    lfo.connect(lfoGain);
    lfoGain.connect(osc.frequency);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.001, startTime);
    gain.gain.linearRampToValueAtTime(volume, startTime + 0.25);
    gain.gain.setValueAtTime(volume * 0.85, startTime + duration - 0.35);
    gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

    osc.connect(gain);
    gain.connect(this.bgGain);
    lfo.start(startTime);
    osc.start(startTime);
    lfo.stop(startTime + duration + 0.05);
    osc.stop(startTime + duration + 0.05);
  }

  /** Act II / III: Soft match-strike + warm hearth crackle + gentle temple chime */
  playMatchAndHearth() {
    if (!this.init()) return;
    const now = this.ctx.currentTime;

    const strike = this.ctx.createBufferSource();
    strike.buffer = this.createNoiseBuffer(0.25);
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.setValueAtTime(1800, now);
    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.32, now + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
    strike.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    strike.start(now);

    this.triggerTempleBell(now + 0.12, 0.1);
  }

  /** Act II: Textured handmade paper rustle on card flip / swipe */
  playPaperRustle() {
    if (!this.init()) return;
    const now = this.ctx.currentTime;
    const src = this.ctx.createBufferSource();
    src.buffer = this.createNoiseBuffer(0.22);

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1400, now);
    filter.frequency.linearRampToValueAtTime(2900, now + 0.12);
    filter.Q.setValueAtTime(1.4, now);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.22, now + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    src.start(now);
  }

  /** Act I / IV: Celebratory Dhol & Nagade + Shehnai + Chime sparkle */
  playFlowerShower() {
    if (!this.init()) return;
    this.playDholNagade();
    const now = this.ctx.currentTime;

    [783.99, 987.77, 1174.66, 1567.98].forEach((freq, idx) => {
      const t = now + 0.08 + idx * 0.075;
      const osc = this.ctx.createOscillator();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, t);
      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.11, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.65);
      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(t);
      osc.stop(t + 0.7);
    });
  }

  /** Act II Sangeet Vinyl Prop: 10-second wedding anthem preview */
  playSangeetAnthemPreview(onTick, onEnd) {
    if (!this.init()) return;
    this.stopSangeetAnthemPreview();

    if (this.bgGain && this.ctx) {
      this.bgGain.gain.setTargetAtTime(0.06, this.ctx.currentTime, 0.1);
    }

    this.anthemGain = this.ctx.createGain();
    this.anthemGain.gain.setValueAtTime(0.75, this.ctx.currentTime);
    this.anthemGain.connect(this.masterGain);

    const melody = [
      440, 493.88, 587.33, 659.25, 587.33, 493.88, 440, 369.99,
      440, 587.33, 659.25, 739.99, 659.25, 587.33, 493.88, 587.33,
      659.25, 739.99, 880, 739.99, 659.25, 587.33, 493.88, 440,
    ];
    let step = 0;
    const totalMs = 10000;
    const stepMs = 400;
    const startTs = Date.now();

    const playBeat = () => {
      if (!this.ctx || !this.anthemGain) return;
      const elapsed = Date.now() - startTs;
      if (elapsed >= totalMs) {
        this.stopSangeetAnthemPreview();
        if (onEnd) onEnd();
        return;
      }
      if (onTick) onTick(Math.min(1, elapsed / totalMs));

      const t = this.ctx.currentTime;
      const drum = this.ctx.createOscillator();
      drum.type = 'sine';
      drum.frequency.setValueAtTime(step % 2 === 0 ? 135 : 190, t);
      drum.frequency.exponentialRampToValueAtTime(55, t + 0.14);
      const drumGain = this.ctx.createGain();
      drumGain.gain.setValueAtTime(0.26, t);
      drumGain.gain.exponentialRampToValueAtTime(0.001, t + 0.16);
      drum.connect(drumGain);
      drumGain.connect(this.anthemGain);
      drum.start(t);
      drum.stop(t + 0.18);

      const note = melody[step % melody.length];
      const lead = this.ctx.createOscillator();
      lead.type = 'triangle';
      lead.frequency.setValueAtTime(note, t);
      const leadGain = this.ctx.createGain();
      leadGain.gain.setValueAtTime(0.001, t);
      leadGain.gain.linearRampToValueAtTime(0.16, t + 0.03);
      leadGain.gain.exponentialRampToValueAtTime(0.001, t + 0.34);
      lead.connect(leadGain);
      leadGain.connect(this.anthemGain);
      lead.start(t);
      lead.stop(t + 0.36);

      step += 1;
    };

    playBeat();
    this.anthemTimer = setInterval(playBeat, stepMs);
  }

  stopSangeetAnthemPreview() {
    if (this.anthemTimer) {
      clearInterval(this.anthemTimer);
      this.anthemTimer = null;
    }
    if (this.anthemGain) {
      try {
        this.anthemGain.disconnect();
      } catch {
        // ignore
      }
      this.anthemGain = null;
    }
    if (this.bgGain && this.ctx) {
      this.bgGain.gain.setTargetAtTime(0.32, this.ctx.currentTime, 0.25);
    }
  }
}

export const soundEngine = new RoyalSoundEngine();
