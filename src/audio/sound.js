/* =========================================================================
 * Web Audio API 音效合成器 (無須外部音檔，離線／正式網站皆可穩定播放！)
 * - click   : 清脆鈴鐺按鍵聲
 * - correct : 開心上揚的聖誕鈴聲和弦
 * - wrong   : 滑稽搞笑的下滑音 + 彈跳 boing
 * - start   : 開始遊戲輕快小旋律
 * - win     : 完成 30 戶的聖誕慶祝號角！
 * ========================================================================= */

window.SantaGame = window.SantaGame || {};

(function (ns) {
  const STORAGE_KEY = 'santa_delivery_sound_enabled';

  let ctx = null;
  let enabled = true;

  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'false') enabled = false;
  } catch (e) {
    // Ignore storage restriction errors
  }

  function ensureContext() {
    if (!enabled) return null;
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      ctx = new AudioCtx();
    }
    if (ctx.state === 'suspended') {
      ctx.resume().catch(function () {});
    }
    return ctx;
  }

  function playTone(audioCtx, freq, startOffset, duration, type, volume, endFreq) {
    const t = audioCtx.currentTime + startOffset;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(freq, t);
    if (endFreq) {
      osc.frequency.exponentialRampToValueAtTime(endFreq, t + duration);
    }
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.linearRampToValueAtTime(volume || 0.14, t + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + duration);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(t);
    osc.stop(t + duration + 0.02);
  }

  ns.Sound = {
    isEnabled: function () {
      return enabled;
    },

    toggle: function () {
      enabled = !enabled;
      try {
        localStorage.setItem(STORAGE_KEY, String(enabled));
      } catch (e) {
        // Ignore storage restriction errors
      }
      if (enabled) this.playClick();
      return enabled;
    },

    unlock: function () {
      ensureContext();
    },

    playClick: function () {
      const c = ensureContext();
      if (!c) return;
      playTone(c, 880, 0, 0.09, 'triangle', 0.09, 1046);
    },

    playStart: function () {
      const c = ensureContext();
      if (!c) return;
      // Cheerful little Jingle-inspired intro
      const notes = [
        [659.25, 0.00, 0.12],
        [659.25, 0.14, 0.12],
        [659.25, 0.28, 0.24],
        [783.99, 0.48, 0.20],
        [1046.5, 0.68, 0.36]
      ];
      notes.forEach(function (n) {
        playTone(c, n[0], n[1], n[2], 'triangle', 0.12);
      });
    },

    playCorrect: function () {
      const c = ensureContext();
      if (!c) return;
      // Bright sparkling bell arpeggio!
      const notes = [
        [523.25, 0.00, 0.18, 'triangle', 0.14],
        [659.25, 0.09, 0.20, 'triangle', 0.14],
        [783.99, 0.18, 0.22, 'triangle', 0.15],
        [1046.5, 0.28, 0.44, 'sine', 0.18],
        [1318.5, 0.32, 0.40, 'sine', 0.08]
      ];
      notes.forEach(function (n) {
        playTone(c, n[0], n[1], n[2], n[3], n[4]);
      });
    },

    playWrong: function () {
      const c = ensureContext();
      if (!c) return;
      // Funny cartoon slip + boing sound!
      playTone(c, 520, 0.00, 0.22, 'sawtooth', 0.07, 170);
      playTone(c, 220, 0.20, 0.14, 'square', 0.055, 130);
      playTone(c, 165, 0.36, 0.28, 'triangle', 0.12, 230);
    },

    playWin: function () {
      const c = ensureContext();
      if (!c) return;
      // Joyful Christmas completion fanfare
      const melody = [
        [523.25, 0.00, 0.15],
        [659.25, 0.14, 0.15],
        [783.99, 0.28, 0.15],
        [1046.5, 0.42, 0.32],
        [880.00, 0.72, 0.16],
        [1046.5, 0.88, 0.60],
        [1318.5, 0.88, 0.60]
      ];
      melody.forEach(function (n) {
        playTone(c, n[0], n[1], n[2], 'triangle', 0.13);
      });
    },

    speakWord: function (text) {
      if (!enabled || !text) return;
      try {
        if (typeof window.speechSynthesis === 'undefined') return;
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(String(text));
        u.lang = 'en-US';
        u.rate = 0.85;
        u.pitch = 1.05;
        window.speechSynthesis.speak(u);
      } catch (e) {
        // Gracefully ignore speech errors on restricted devices
      }
    }
  };
})(window.SantaGame);
