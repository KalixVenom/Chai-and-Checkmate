/* ============================================================================
   CHAI & CHECKMATE — Subtle Web Audio Chess Sound Effects
   Zero external MP3 files required — synthesized warm wooden tones.
   ============================================================================ */

(function () {
  let audioCtx = null;
  let muted = localStorage.getItem('cc_sound_muted') === '1';

  function ensureCtx() {
    if (!audioCtx && (window.AudioContext || window.webkitAudioContext)) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function tone(freq, dur, type = 'triangle', gainVal = 0.09, startOffset = 0) {
    if (muted) return;
    const ctx = ensureCtx();
    if (!ctx) return;
    const t0 = ctx.currentTime + startOffset;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(gainVal, t0 + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(t0);
    osc.stop(t0 + dur + 0.02);
  }

  window.CCSounds = {
    isMuted: () => muted,
    toggleMute: () => {
      muted = !muted;
      localStorage.setItem('cc_sound_muted', muted ? '1' : '0');
      return muted;
    },
    move: () => {
      tone(210, 0.07, 'triangle', 0.10, 0);
      tone(140, 0.05, 'sine', 0.05, 0.015);
    },
    capture: () => {
      tone(165, 0.09, 'sawtooth', 0.07, 0);
      tone(290, 0.06, 'triangle', 0.07, 0.02);
    },
    check: () => {
      tone(520, 0.09, 'triangle', 0.08, 0);
      tone(660, 0.12, 'triangle', 0.06, 0.06);
    },
    wrong: () => {
      tone(210, 0.12, 'sawtooth', 0.06, 0);
      tone(165, 0.18, 'sawtooth', 0.06, 0.09);
    },
    solve: () => {
      tone(440, 0.12, 'triangle', 0.08, 0);
      tone(554.37, 0.12, 'triangle', 0.08, 0.09);
      tone(659.25, 0.22, 'triangle', 0.09, 0.18);
    }
  };
})();
