/**
 * Spatial Soundscape Engine for "The Royal Darbar"
 * Warm acoustic Web Audio synthesis routed through a custom stereo palace convolution reverb
 * + gentle low-pass warmth so tones sound organic, soothing, and never harsh/beepy.
 */

class RoyalSoundEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.reverbNode = null;
    this.dryGain = null;
    this.wetGain = null;
    this.bgGain = null;
    this.isMuted = false;
    this.isInitialized = false;
    this.bgPlaying = false;
    this.bgTimer = null;
    this.tanpuraNodes = [];
    this.anthemTimer = null;
    this.anthemGain = null;
  }

  createImpulseResponse(durationSec = 2.2, decay = 2.4) {
    const rate = this.ctx.sampleRate;
    const length = Math.floor(rate * durationSec);
    const impulse = this.ctx.createBuffer(2, length, rate);
    for (let ch = 0; ch < 2; ch++) {
      const data = impulse.getChannelData(ch);
      for (let i = 0; i < length; i++) {
        const env = Math.pow(1 - i / length, decay);
        data[i] = (Math.random() * 2 - 1) * env * 0.5;
      }
    }
    return impulse;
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

    // Warm master lowpass + gentle dynamics limiter
    const warmFilter = this.ctx.createBiquadFilter();
    warmFilter.type = 'lowpass';
    warmFilter.frequency.setValueAtTime(5200, this.ctx.currentTime);

    const compressor = this.ctx.createDynamicsCompressor();
    compressor.threshold.setValueAtTime(-16, this.ctx.currentTime);
    compressor.ratio.setValueAtTime(3.5, this.ctx.currentTime);

    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.setValueAtTime(this.isMuted ? 0 : 0.88, this.ctx.currentTime);

    // Palace Reverb bus
    this.reverbNode = this.ctx.createConvolver();
    this.reverbNode.buffer = this.createImpulseResponse(2.4, 2.5);

    this.dryGain = this.ctx.createGain();
    this.dryGain.gain.setValueAtTime(0.76, this.ctx.currentTime);

    this.wetGain = this.ctx.createGain();
    this.wetGain.gain.setValueAtTime(0.38, this.ctx.currentTime);

    this.bgGain = this.ctx.createGain();
    this.bgGain.gain.setValueAtTime(0.32, this.ctx.currentTime);

    this.bgGain.connect(this.dryGain);
    this.bgGain.connect(this.reverbNode);

    this.reverbNode.connect(this.wetGain);
    this.dryGain.connect(warmFilter);
    this.wetGain.connect(warmFilter);
    warmFilter.connect(this.masterGain);
    this.masterGain.connect(compressor);
    compressor.connect(this.ctx.destination);

    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }

    this.isInitialized = true;
    return true;
  }

  connectBus(node, withReverb = true) {
    node.connect(this.dryGain);
    if (withReverb && this.reverbNode) {
      node.connect(this.reverbNode);
    }
  }

  setMuted(muted) {
    this.isMuted = muted;
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setTargetAtTime(muted ? 0 : 0.88, now, 0.1);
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
   * Act 0 Smooth & Serene Opening:
   * Soft wax seal snap + velvety silk drape sweep + warm temple bell (Ghanti) + peaceful tanpura chord
   */
  playSealBreakAndCurtains() {
    if (!this.init()) return;
    const now = this.ctx.currentTime;

    // 1. Soft tactile seal click (warm woody pop, not sharp static)
    const popOsc = this.ctx.createOscillator();
    popOsc.type = 'sine';
    popOsc.frequency.setValueAtTime(320, now);
    popOsc.frequency.exponentialRampToValueAtTime(95, now + 0.08);
    const popGain = this.ctx.createGain();
    popGain.gain.setValueAtTime(0.28, now);
    popGain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
    popOsc.connect(popGain);
    this.connectBus(popGain, true);
    popOsc.start(now);
    popOsc.stop(now + 0.1);

    // 2. Smooth velvet silk curtain brush
    const whooshNoise = this.ctx.createBufferSource();
    whooshNoise.buffer = this.createNoiseBuffer(1.6);
    const whooshFilter = this.ctx.createBiquadFilter();
    whooshFilter.type = 'lowpass';
    whooshFilter.frequency.setValueAtTime(260, now + 0.08);
    whooshFilter.frequency.exponentialRampToValueAtTime(880, now + 0.6);
    whooshFilter.frequency.exponentialRampToValueAtTime(240, now + 1.55);
    const whooshGain = this.ctx.createGain();
    whooshGain.gain.setValueAtTime(0.001, now + 0.08);
    whooshGain.gain.linearRampToValueAtTime(0.14, now + 0.45);
    whooshGain.gain.exponentialRampToValueAtTime(0.001, now + 1.55);
    whooshNoise.connect(whooshFilter);
    whooshFilter.connect(whooshGain);
    this.connectBus(whooshGain, true);
    whooshNoise.start(now + 0.08);

    // 3. Soft warm bronze temple bell (Ghanti) with gentle decay
    this.triggerTempleBell(now + 0.25, 0.16);
    this.triggerTempleBell(now + 0.9, 0.09);
  }

  triggerTempleBell(startTime, scale = 0.15) {
    // Pure harmonic bell partials (fundamental + warm octave + soft fifth shimmer)
    const partials = [
      { f: 523.25, a: scale, d: 3.4 },
      { f: 1046.5, a: scale * 0.45, d: 2.6 },
      { f: 1567.98, a: scale * 0.2, d: 1.9 },
    ];
    partials.forEach((p) => {
      const osc = this.ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(p.f, startTime);
      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.0001, startTime);
      gain.gain.linearRampToValueAtTime(p.a, startTime + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0005, startTime + p.d);
      osc.connect(gain);
      this.connectBus(gain, true);
      osc.start(startTime);
      osc.stop(startTime + p.d + 0.1);
    });
  }

  /**
   * Soothing Acoustic Background Score:
   * Warm Tanpura sine-harmonic drone + gentle Santoor plucks + soft Bansuri flute in Raga Bhupali
   */
  startBackgroundScore() {
    if (!this.init() || this.bgPlaying) return;
    this.bgPlaying = true;
    const now = this.ctx.currentTime;

    // Warm soft Tanpura pad in C# / D (D3 = 146.83, A3 = 220, D4 = 293.66) using pure sine waves
    const droneFreqs = [
      { f: 146.83, a: 0.09 },
      { f: 220.0, a: 0.055 },
      { f: 293.66, a: 0.045 },
    ];
    droneFreqs.forEach((d) => {
      const osc = this.ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(d.f, now);

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(d.a, now + 2.4);

      osc.connect(gain);
      gain.connect(this.bgGain);
      osc.start(now);
      this.tanpuraNodes.push({ osc, gain });
    });

    // Raga Bhupali soothing pentatonic notes (D4, E4, F#4, A4, B4, D5, E5)
    const raga = [293.66, 329.63, 369.99, 440.0, 493.88, 587.33, 659.25];
    const phraseSteps = [0, 1, 2, 3, 4, 3, 2, 1, 3, 4, 5, 4, 3, 2, 0];
    let step = 0;

    const schedulePhrase = () => {
      if (!this.bgPlaying || !this.ctx) return;
      const t = this.ctx.currentTime;
      const idx = phraseSteps[step % phraseSteps.length];
      const freq = raga[idx];

      // Gentle Santoor pluck
      this.triggerSantoorPluck(freq, t, 0.11);

      // Soft Bansuri flute every 3rd beat with graceful glide
      if (step % 3 === 1) {
        const fluteFreq = raga[(idx + 2) % raga.length];
        const prevFreq = raga[idx];
        this.triggerSoothingBansuri(fluteFreq, prevFreq, t + 0.4, 1.8, 0.075);
      }

      step += 1;
      this.bgTimer = setTimeout(schedulePhrase, 1650);
    };

    this.bgTimer = setTimeout(schedulePhrase, 1100);
  }

  /** Warm hammered Santoor / Harp pluck (pure sine + soft 2nd harmonic, no harsh sawtooth) */
  triggerSantoorPluck(freq, startTime, volume = 0.12, dest = null) {
    if (!this.ctx) return;
    const out = dest || this.bgGain;
    [1, 2].forEach((mult, idx) => {
      const osc = this.ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq * mult, startTime);
      const gain = this.ctx.createGain();
      const amp = idx === 0 ? volume : volume * 0.28;
      gain.gain.setValueAtTime(0.0001, startTime);
      gain.gain.linearRampToValueAtTime(amp, startTime + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0005, startTime + (idx === 0 ? 2.2 : 1.1));
      osc.connect(gain);
      gain.connect(out);
      osc.start(startTime);
      osc.stop(startTime + 2.3);
    });
  }

  /** Warm breathy Bansuri bamboo flute with smooth meend (pitch glide) and subtle vibrato */
  triggerSoothingBansuri(freq, fromFreq, startTime, duration = 1.6, volume = 0.08, dest = null) {
    if (!this.ctx) return;
    const out = dest || this.bgGain;

    const osc = this.ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(fromFreq || freq * 0.96, startTime);
    osc.frequency.exponentialRampToValueAtTime(freq, startTime + 0.16);

    // Subtle 2nd harmonic warmth
    const subOsc = this.ctx.createOscillator();
    subOsc.type = 'sine';
    subOsc.frequency.setValueAtTime((fromFreq || freq * 0.96) * 2, startTime);
    subOsc.frequency.exponentialRampToValueAtTime(freq * 2, startTime + 0.16);
    const subGain = this.ctx.createGain();
    subGain.gain.setValueAtTime(0.14, startTime);
    subOsc.connect(subGain);

    // Gentle vibrato
    const lfo = this.ctx.createOscillator();
    lfo.frequency.setValueAtTime(4.2, startTime);
    const lfoGain = this.ctx.createGain();
    lfoGain.gain.setValueAtTime(2.6, startTime);
    lfo.connect(lfoGain);
    lfoGain.connect(osc.frequency);

    // Soft breath air cushion
    const breath = this.ctx.createBufferSource();
    breath.buffer = this.createNoiseBuffer(duration);
    const bp = this.ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(freq * 1.5, startTime);
    bp.Q.setValueAtTime(2.2, startTime);
    const breathGain = this.ctx.createGain();
    breathGain.gain.setValueAtTime(0.0001, startTime);
    breathGain.gain.linearRampToValueAtTime(volume * 0.18, startTime + 0.25);
    breathGain.gain.exponentialRampToValueAtTime(0.0005, startTime + duration);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(volume, startTime + 0.28);
    gain.gain.setValueAtTime(volume * 0.85, startTime + duration - 0.45);
    gain.gain.exponentialRampToValueAtTime(0.0005, startTime + duration);

    osc.connect(gain);
    subGain.connect(gain);
    breath.connect(bp);
    bp.connect(breathGain);
    breathGain.connect(out);
    gain.connect(out);

    lfo.start(startTime);
    osc.start(startTime);
    subOsc.start(startTime);
    breath.start(startTime);

    lfo.stop(startTime + duration + 0.05);
    osc.stop(startTime + duration + 0.05);
    subOsc.stop(startTime + duration + 0.05);
  }

  /** Real Indian Dhol Bass ("Dagga") + Stick ("Teeli") hit */
  triggerDholHit(time, type = 'bass', amp = 0.5, dest = null) {
    const out = dest || this.dryGain;
    if (type === 'bass') {
      // Deep resonant booming Dhol Dagga
      const body = this.ctx.createOscillator();
      body.type = 'sine';
      body.frequency.setValueAtTime(122, time);
      body.frequency.exponentialRampToValueAtTime(52, time + 0.16);
      body.frequency.exponentialRampToValueAtTime(44, time + 0.34);

      const punch = this.ctx.createOscillator();
      punch.type = 'triangle';
      punch.frequency.setValueAtTime(210, time);
      punch.frequency.exponentialRampToValueAtTime(75, time + 0.055);
      const punchGain = this.ctx.createGain();
      punchGain.gain.setValueAtTime(amp * 0.35, time);
      punchGain.gain.exponentialRampToValueAtTime(0.001, time + 0.06);

      const g = this.ctx.createGain();
      g.gain.setValueAtTime(amp, time);
      g.gain.exponentialRampToValueAtTime(0.001, time + 0.38);

      body.connect(g);
      punch.connect(punchGain);
      punchGain.connect(g);
      g.connect(out);
      if (this.reverbNode && out !== this.reverbNode) g.connect(this.reverbNode);

      body.start(time);
      punch.start(time);
      body.stop(time + 0.4);
      punch.stop(time + 0.07);
    } else {
      // Crisp wooden Dhol Teeli stick slap
      const skin = this.ctx.createOscillator();
      skin.type = 'sine';
      skin.frequency.setValueAtTime(340, time);
      skin.frequency.exponentialRampToValueAtTime(165, time + 0.07);

      const noise = this.ctx.createBufferSource();
      noise.buffer = this.createNoiseBuffer(0.06);
      const bp = this.ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(1900, time);
      bp.Q.setValueAtTime(1.5, time);

      const g = this.ctx.createGain();
      g.gain.setValueAtTime(amp * 0.65, time);
      g.gain.exponentialRampToValueAtTime(0.001, time + 0.09);

      skin.connect(g);
      noise.connect(bp);
      bp.connect(g);
      g.connect(out);

      skin.start(time);
      noise.start(time);
      skin.stop(time + 0.1);
    }
  }

  /** Kettle Nagade roll + Manjira brass jingle */
  triggerNagadeRoll(time, amp = 0.3, dest = null) {
    const out = dest || this.dryGain;
    // Rapid double-stick Nagade kettle bounce
    [0, 0.075, 0.15].forEach((offset, idx) => {
      const t = time + offset;
      const osc = this.ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(295 - idx * 18, t);
      osc.frequency.exponentialRampToValueAtTime(170, t + 0.09);

      const g = this.ctx.createGain();
      g.gain.setValueAtTime(amp * (idx === 1 ? 0.72 : 1), t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.11);

      osc.connect(g);
      g.connect(out);
      if (this.reverbNode) g.connect(this.reverbNode);
      osc.start(t);
      osc.stop(t + 0.12);
    });

    // Subtle brass Manjira shimmer
    const chime = this.ctx.createOscillator();
    chime.type = 'sine';
    chime.frequency.setValueAtTime(3520, time);
    const cg = this.ctx.createGain();
    cg.gain.setValueAtTime(0.035, time);
    cg.gain.exponentialRampToValueAtTime(0.0005, time + 0.25);
    chime.connect(cg);
    cg.connect(out);
    chime.start(time);
    chime.stop(time + 0.26);
  }

  /**
   * Authentic Bhangra / Baraat 8-Beat Dhol & Nagade Groove (~3.6 seconds)
   */
  playDholNagade() {
    if (!this.init()) return;
    const now = this.ctx.currentTime;
    const stepSec = 0.175; // ~171 BPM festive Baraat energy

    // Classic Bhangra/Baraat Chaal pattern (2 bars of 8 steps)
    for (let bar = 0; bar < 2; bar++) {
      const b = now + bar * 8 * stepSec;
      // Dhol Dagga & Teeli swing
      this.triggerDholHit(b, 'bass', 0.56);
      this.triggerDholHit(b + 1.5 * stepSec, 'stick', 0.42);
      this.triggerDholHit(b + 2 * stepSec, 'bass', 0.46);
      this.triggerDholHit(b + 3 * stepSec, 'stick', 0.48);
      this.triggerDholHit(b + 4 * stepSec, 'bass', 0.54);
      this.triggerDholHit(b + 5.5 * stepSec, 'stick', 0.44);
      this.triggerDholHit(b + 6 * stepSec, 'bass', 0.5);
      this.triggerDholHit(b + 7 * stepSec, 'stick', 0.46);

      // Nagade syncopated kettle rolls
      this.triggerNagadeRoll(b + 2.5 * stepSec, 0.24);
      this.triggerNagadeRoll(b + 6.5 * stepSec, 0.28);
    }

    // Warm festive Bansuri/Shehnai celebratory refrain over the Dhol
    const notes = [587.33, 659.25, 739.99, 880.0, 739.99, 659.25, 587.33];
    notes.forEach((f, idx) => {
      const t = now + 0.12 + idx * 0.38;
      this.triggerSoothingBansuri(f, idx === 0 ? f * 0.94 : notes[idx - 1], t, 0.52, 0.095, this.dryGain);
    });
  }

  /** Act II / III: Soft match-strike + gentle temple chime */
  playMatchAndHearth() {
    if (!this.init()) return;
    const now = this.ctx.currentTime;

    const strike = this.ctx.createBufferSource();
    strike.buffer = this.createNoiseBuffer(0.22);
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1600, now);
    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.16, now + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
    strike.connect(filter);
    filter.connect(gain);
    this.connectBus(gain, true);
    strike.start(now);

    this.triggerTempleBell(now + 0.1, 0.11);
  }

  /** Act II: Soft handmade paper rustle */
  playPaperRustle() {
    if (!this.init()) return;
    const now = this.ctx.currentTime;
    const src = this.ctx.createBufferSource();
    src.buffer = this.createNoiseBuffer(0.18);

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1100, now);
    filter.frequency.linearRampToValueAtTime(2100, now + 0.1);
    filter.Q.setValueAtTime(1.2, now);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.12, now + 0.035);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.17);

    src.connect(filter);
    filter.connect(gain);
    this.connectBus(gain, false);
    src.start(now);
  }

  /** Act I: Celebratory Dhol + warm Santoor sparkle cascade */
  playFlowerShower() {
    if (!this.init()) return;
    this.playDholNagade();
    const now = this.ctx.currentTime;
    [587.33, 739.99, 880.0, 1174.66].forEach((freq, idx) => {
      this.triggerSantoorPluck(freq, now + 0.05 + idx * 0.09, 0.12, this.dryGain);
    });
  }

  /**
   * Act II Sangeet Wedding Track:
   * Full 32-second Bollywood/Sangeet instrumental track (warm chord pads, Dholak groove,
   * Ghungroo shimmer, Santoor arpeggios, and expressive Bansuri wedding melody — zero harsh beeps!)
   */
  playSangeetAnthemPreview(onTick, onEnd) {
    if (!this.init()) return;
    this.stopSangeetAnthemPreview();

    if (this.bgGain && this.ctx) {
      this.bgGain.gain.setTargetAtTime(0.04, this.ctx.currentTime, 0.15);
    }

    this.anthemGain = this.ctx.createGain();
    this.anthemGain.gain.setValueAtTime(0.88, this.ctx.currentTime);
    this.connectBus(this.anthemGain, true);

    // 4-bar romantic wedding chord progression (D major -> B minor -> G major -> A major)
    const chords = [
      [146.83, 220.0, 293.66, 369.99], // D
      [123.47, 185.0, 246.94, 293.66], // Bm
      [98.0, 146.83, 196.0, 246.94],   // G
      [110.0, 164.81, 220.0, 277.18],  // A
    ];

    // Lyrical 32-step Indian Sangeet wedding melody (Raga Yaman / Bilawal feel)
    const melody = [
      587.33, 659.25, 739.99, 659.25, 587.33, 554.37, 493.88, 587.33,
      493.88, 587.33, 659.25, 587.33, 493.88, 440.0, 369.99, 440.0,
      392.0, 440.0, 493.88, 587.33, 659.25, 587.33, 493.88, 440.0,
      440.0, 493.88, 554.37, 659.25, 739.99, 880.0, 739.99, 659.25,
    ];

    let step = 0;
    const totalMs = 32000;
    const stepMs = 500; // 120 BPM musical pulse -> 64 beats over 32 seconds
    const startTs = Date.now();

    const triggerPadChord = (notes, t) => {
      notes.forEach((f) => {
        if (!this.ctx || !this.anthemGain) return;
        const osc = this.ctx.createOscillator();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(f, t);
        const g = this.ctx.createGain();
        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(0.045, t + 0.4);
        g.gain.setValueAtTime(0.04, t + 3.2);
        g.gain.exponentialRampToValueAtTime(0.0005, t + 4.0);
        osc.connect(g);
        g.connect(this.anthemGain);
        osc.start(t);
        osc.stop(t + 4.05);
      });
    };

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

      // New warm pad chord every 8 steps (4 seconds)
      if (step % 8 === 0) {
        const chordIdx = Math.floor(step / 8) % chords.length;
        triggerPadChord(chords[chordIdx], t);
      }

      // Smooth Dholak groove (bass on 0, 3, 4; slap on 2, 6)
      const beatInBar = step % 8;
      if (beatInBar === 0 || beatInBar === 3 || beatInBar === 4) {
        this.triggerDholHit(t, 'bass', 0.34, this.anthemGain);
      }
      if (beatInBar === 2 || beatInBar === 6) {
        this.triggerDholHit(t, 'stick', 0.28, this.anthemGain);
      }
      // Ghungroo ankle-bell offbeat shimmer
      if (step % 2 === 1) {
        const ghungroo = this.ctx.createBufferSource();
        ghungroo.buffer = this.createNoiseBuffer(0.05);
        const hp = this.ctx.createBiquadFilter();
        hp.type = 'highpass';
        hp.frequency.setValueAtTime(5500, t);
        const gg = this.ctx.createGain();
        gg.gain.setValueAtTime(0.035, t);
        gg.gain.exponentialRampToValueAtTime(0.0005, t + 0.05);
        ghungroo.connect(hp);
        hp.connect(gg);
        gg.connect(this.anthemGain);
        ghungroo.start(t);
      }

      // Santoor chord arpeggio plucks on every step
      const chordNotes = chords[Math.floor(step / 8) % chords.length];
      const arpFreq = chordNotes[step % chordNotes.length] * 2;
      this.triggerSantoorPluck(arpFreq, t, 0.09, this.anthemGain);

      // Expressive Bansuri wedding melody every 2nd step
      if (step % 2 === 0) {
        const melIdx = Math.floor(step / 2) % melody.length;
        const prevMel = melody[(melIdx - 1 + melody.length) % melody.length];
        this.triggerSoothingBansuri(melody[melIdx], prevMel, t, 0.92, 0.11, this.anthemGain);
      }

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
