// Dosya gerektirmeyen, Web Audio ile üretilen ses efektleri ve hafif retro-arcade arkaplan müziği.
let ac = null;
let muted = false;
let noiseBuf = null;
let bgmTimer = null;
let bgmStep = 0;

// Neşeli, dikkat dağıtmayan 16 adımlı retro-arcade (C majör) döngüsü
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

function playBgmNote(freq, dur, type, vol) {
  if (!ac || muted || !freq) return;
  const t = ac.currentTime;
  const o = ac.createOscillator(), g = ac.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, t);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(vol, t + 0.015);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g); g.connect(ac.destination);
  o.start(t); o.stop(t + dur + 0.04);
}

function startBgm() {
  if (bgmTimer || !ac || muted) return;
  bgmTimer = setInterval(() => {
    if (!ac || muted || document.hidden || ac.state !== 'running') return;
    const i = bgmStep % BGM_MELODY.length;
    playBgmNote(BGM_MELODY[i], 0.19, 'triangle', 0.032);
    playBgmNote(BGM_BASS[i], 0.24, 'sine', 0.028);
    bgmStep++;
  }, 250); // 120 BPM sekizlik tempo
}

function stopBgm() {
  if (bgmTimer) { clearInterval(bgmTimer); bgmTimer = null; }
}

if (typeof document !== 'undefined') {
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stopBgm();
    else if (ac && !muted) startBgm();
  });
}

export function initAudio() {
  if (!ac) {
    try { ac = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { ac = null; }
  }
  if (ac && ac.state === 'suspended') ac.resume();
  if (ac && !muted) startBgm();
}

export function setMuted(m) {
  muted = m;
  if (muted) stopBgm();
  else if (ac) startBgm();
}
export function isMuted() { return muted; }

function tone(f1, f2, dur, type = 'sine', vol = 0.15, delay = 0) {
  if (!ac || muted) return;
  const t = ac.currentTime + delay;
  const o = ac.createOscillator(), g = ac.createGain();
  o.type = type;
  o.frequency.setValueAtTime(f1, t);
  if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + dur);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(vol, t + 0.012);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g); g.connect(ac.destination);
  o.start(t); o.stop(t + dur + 0.05);
}

function noise(dur, vol = 0.2, freq = 900, q = 1, delay = 0) {
  if (!ac || muted) return;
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
  s.connect(f); f.connect(g); g.connect(ac.destination);
  s.start(t); s.stop(t + dur + 0.05);
}

export const sfx = {
  click: () => tone(660, 880, 0.08, 'triangle', 0.1),
  chirp: () => { tone(1047, 1480, 0.08, 'sine', 0.09, 0); tone(1319, 1760, 0.1, 'sine', 0.09, 0.08); },
  step: () => tone(520, 0, 0.04, 'square', 0.04),
  stretch: p => tone(180 + p * 260, 0, 0.06, 'sawtooth', 0.04),
  launch: () => { tone(400, 800, 0.25, 'sine', 0.1); noise(0.3, 0.1, 1800, 0.7); },
  wood: () => { noise(0.12, 0.1, 1400, 2); tone(660, 990, 0.12, 'triangle', 0.07); },
  ice: () => { noise(0.12, 0.08, 3600, 2); tone(1400, 2100, 0.14, 'sine', 0.07); },
  stone: () => { noise(0.14, 0.25, 220, 1); tone(110, 60, 0.15, 'square', 0.1); },
  pig: () => {
    // Sevimli baloncuk "bloop-pop" + neşeli cıvıltı + parıltılı zil arpeji
    tone(360, 960, 0.085, 'sine', 0.16, 0);
    tone(1047, 1568, 0.09, 'triangle', 0.13, 0.06);
    tone(1319, 1976, 0.11, 'sine', 0.13, 0.14);
    [1046.5, 1318.5, 1568, 2093].forEach((f, i) => tone(f, f * 1.02, 0.18, 'sine', 0.085, 0.1 + i * 0.055));
  },
  pop: () => { noise(0.06, 0.14, 2600, 1); tone(420, 1180, 0.08, 'sine', 0.14); },
  exact: () => [1046.5, 1318.5, 1568, 2093].forEach((f, i) => tone(f, 0, 0.2, 'triangle', 0.11, i * 0.06)),
  win: () => [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, 0, 0.28, 'triangle', 0.13, i * 0.12)),
  lose: () => [392, 330, 262, 196].forEach((f, i) => tone(f, 0, 0.3, 'triangle', 0.11, i * 0.16)),
  error: () => tone(160, 120, 0.18, 'square', 0.07)
};
