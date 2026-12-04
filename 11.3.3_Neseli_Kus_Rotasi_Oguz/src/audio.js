// Dosya gerektirmeyen, Web Audio ile üretilen canlı ses efektleri ve neşeli retro-arcade arkaplan müziği.
let ac = null;
let master = null;
let muted = false;
let noiseBuf = null;
let bgmTimer = null;
let bgmStep = 0;

// Neşeli, enerjik 32 adımlı retro-arcade (C majör) döngüsü
const BGM_MELODY = [
  523.25, 0, 659.25, 783.99, 659.25, 0, 523.25, 587.33,
  659.25, 0, 783.99, 880.00, 783.99, 659.25, 587.33, 0,
  523.25, 0, 659.25, 783.99, 1046.5, 0, 880.00, 783.99,
  659.25, 587.33, 523.25, 587.33, 659.25, 0, 523.25, 0
];
const BGM_BASS = [
  130.81, 0, 196.00, 0, 146.83, 0, 196.00, 0,
  164.81, 0, 196.00, 0, 174.61, 0, 196.00, 0,
  130.81, 0, 196.00, 0, 174.61, 0, 220.00, 0,
  146.83, 0, 196.00, 0, 130.81, 0, 130.81, 0
];

function ensureCtx() {
  if (!ac) {
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return null;
      ac = new Ctx();
      const comp = ac.createDynamicsCompressor();
      comp.threshold.value = -14;
      comp.ratio.value = 6;
      master = ac.createGain();
      master.gain.value = muted ? 0 : 0.9;
      master.connect(comp);
      comp.connect(ac.destination);
    } catch (e) { ac = null; master = null; }
  }
  if (ac && ac.state === 'suspended') {
    ac.resume().then(() => { if (!muted) startBgm(); }).catch(() => {});
  }
  return ac;
}

function playBgmNote(freq, dur, type, vol) {
  if (!ac || !master || muted || !freq || ac.state !== 'running') return;
  const t = ac.currentTime;
  const o = ac.createOscillator(), g = ac.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, t);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(vol, t + 0.015);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g); g.connect(master);
  o.start(t); o.stop(t + dur + 0.04);
}

function startBgm() {
  if (bgmTimer || !ac || muted) return;
  const tick = () => {
    if (!ac || muted || document.hidden || ac.state !== 'running') return;
    const i = bgmStep % BGM_MELODY.length;
    playBgmNote(BGM_MELODY[i], 0.19, 'triangle', 0.085);
    playBgmNote(BGM_BASS[i], 0.24, 'sine', 0.075);
    bgmStep++;
  };
  tick();
  bgmTimer = setInterval(tick, 240);
}

function stopBgm() {
  if (bgmTimer) { clearInterval(bgmTimer); bgmTimer = null; }
}

if (typeof document !== 'undefined') {
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stopBgm();
    else if (ac && !muted) startBgm();
  });
  const unlock = () => { initAudio(); };
  window.addEventListener('pointerdown', unlock, { passive: true });
  window.addEventListener('keydown', unlock, { passive: true });
}

export function initAudio() {
  ensureCtx();
  if (ac && !muted) startBgm();
}

export function setMuted(m) {
  muted = m;
  if (master && ac) master.gain.setValueAtTime(muted ? 0 : 0.9, ac.currentTime);
  if (muted) stopBgm();
  else { ensureCtx(); if (ac) startBgm(); }
}
export function isMuted() { return muted; }

function tone(f1, f2, dur, type = 'sine', vol = 0.22, delay = 0) {
  if (muted) return;
  if (!ensureCtx() || !master) return;
  const t = ac.currentTime + delay;
  const o = ac.createOscillator(), g = ac.createGain();
  o.type = type;
  o.frequency.setValueAtTime(f1, t);
  if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + dur);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(vol, t + 0.012);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g); g.connect(master);
  o.start(t); o.stop(t + dur + 0.05);
}

function noise(dur, vol = 0.22, freq = 900, q = 1, delay = 0) {
  if (muted) return;
  if (!ensureCtx() || !master) return;
  if (!noiseBuf) {
    noiseBuf = ac.createBuffer(1, ac.sampleRate * 0.5, ac.sampleRate);
    const d = noiseBuf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  const t = ac.currentTime + delay;
  const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
  s.buffer = noiseBuf; f.type = 'bandpass'; f.frequency.value = freq; f.Q.value = q;
  g.gain.setValueAtTime(vol, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  s.connect(f); f.connect(g); g.connect(master);
  s.start(t); s.stop(t + dur + 0.05);
}

// Gerçekçi ve sevimli kuş cıvıltısı ("cik-cik!") — 2400-4600 Hz hızlı frekans kayması
function birdChirp(delay = 0, double = true, vol = 0.34) {
  if (muted) return;
  if (!ensureCtx() || !master) return;
  const playSyllable = (d, fStart, fPeak, fEnd, dur) => {
    const t = ac.currentTime + d;
    const o = ac.createOscillator(), g = ac.createGain();
    o.type = 'sine';
    o.frequency.setValueAtTime(fStart, t);
    o.frequency.exponentialRampToValueAtTime(fPeak, t + dur * 0.55);
    o.frequency.exponentialRampToValueAtTime(fEnd, t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(master);
    o.start(t); o.stop(t + dur + 0.03);
  };
  playSyllable(delay, 2300, 4100, 3100, 0.085);
  if (double) playSyllable(delay + 0.11, 2700, 4600, 3500, 0.095);
}

export const sfx = {
  click: () => tone(660, 920, 0.09, 'triangle', 0.22),
  chirp: () => birdChirp(0, true, 0.34),
  step: () => { tone(587, 740, 0.055, 'triangle', 0.14); birdChirp(0.02, false, 0.18); },
  stretch: p => tone(200 + p * 280, 0, 0.07, 'triangle', 0.12),
  launch: () => { tone(380, 880, 0.24, 'sine', 0.2); birdChirp(0.05, true, 0.3); noise(0.24, 0.14, 1800, 0.7); },
  wood: () => { noise(0.12, 0.18, 1400, 2); tone(660, 990, 0.12, 'triangle', 0.16); },
  ice: () => { noise(0.12, 0.15, 3600, 2); tone(1400, 2100, 0.14, 'sine', 0.16); },
  stone: () => { noise(0.14, 0.3, 220, 1); tone(110, 60, 0.16, 'square', 0.2); },
  pig: () => {
    // 1) Sevimli baloncuk "bloop-pop"  2) Belirgin "cik-cik!" kuş cıvıltısı
    tone(360, 1020, 0.08, 'sine', 0.28, 0);
    birdChirp(0.07, true, 0.38);
  },
  pop: () => { noise(0.06, 0.18, 2600, 1); tone(420, 1240, 0.085, 'sine', 0.24); },
  exact: () => [1046.5, 1318.5, 1568, 2093].forEach((f, i) => tone(f, 0, 0.18, 'triangle', 0.13, 0.26 + i * 0.055)),
  win: () => { birdChirp(0, true, 0.36); [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) => tone(f, 0, 0.28, 'triangle', 0.22, 0.18 + i * 0.1)); },
  lose: () => [392, 330, 262, 196].forEach((f, i) => tone(f, 0, 0.3, 'triangle', 0.2, i * 0.16)),
  error: () => tone(160, 120, 0.18, 'square', 0.14)
};
