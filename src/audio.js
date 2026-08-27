function noteFreq(n) {
  return 440 * Math.pow(2, (n - 69) / 12);
}

const MELODY = [
  72, 76, 79, 84, 79, 76, 72, 74, 76, 79, 83, 79, 76, 74, 72, 0,
  67, 71, 74, 79, 74, 71, 67, 69, 71, 74, 76, 74, 71, 69, 67, 0,
];
const BASS = [
  48, 0, 55, 0, 52, 0, 55, 0, 48, 0, 55, 0, 52, 0, 50, 0,
  43, 0, 50, 0, 47, 0, 50, 0, 43, 0, 50, 0, 45, 0, 47, 0,
];

export function createAudio() {
  let ctx = null;
  let master = null;
  let musicGain = null;
  let musicTimer = null;
  let step = 0;
  let musicOn = false;
  let muted = false;

  function ensure() {
    if (!ctx) {
      ctx = new (window.AudioContext || window.webkitAudioContext)();
      master = ctx.createGain();
      master.gain.value = 0.5;
      master.connect(ctx.destination);
      musicGain = ctx.createGain();
      musicGain.gain.value = 0.16;
      musicGain.connect(master);
    }
    if (ctx.state === 'suspended') ctx.resume();
  }

  function tone(freq, start, dur, type, vol, dest) {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    const t0 = ctx.currentTime + start;
    g.gain.setValueAtTime(0, t0);
    g.gain.linearRampToValueAtTime(vol, t0 + 0.01);
    g.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
    osc.connect(g);
    g.connect(dest || master);
    osc.start(t0);
    osc.stop(t0 + dur + 0.05);
  }

  function noise(start, dur, vol) {
    const len = Math.floor(ctx.sampleRate * dur);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
    const src = ctx.createBufferSource();
    src.buffer = buf;
    const g = ctx.createGain();
    g.gain.value = vol;
    src.connect(g);
    g.connect(master);
    src.start(ctx.currentTime + start);
    src.stop(ctx.currentTime + start + dur);
  }

  function playStep() {
    if (!ctx || !musicOn) return;
    const beat = 0.16;
    const melodyNote = MELODY[step % MELODY.length];
    const bassNote = BASS[step % BASS.length];
    if (melodyNote) {
      tone(noteFreq(melodyNote), 0, beat * 0.9, 'square', 0.35, musicGain);
    }
    if (bassNote) {
      tone(noteFreq(bassNote), 0, beat * 1.6, 'triangle', 0.55, musicGain);
    }
    step = (step + 1) % MELODY.length;
  }

  function startMusic() {
    ensure();
    if (musicOn) return;
    musicOn = true;
    step = 0;
    const beat = 0.16;
    musicTimer = setInterval(() => {
      if (ctx.state === 'suspended') return;
      const lookahead = 0.08;
      const next = ctx.currentTime + lookahead;
      const idx = step % MELODY.length;
      const m = MELODY[idx];
      const b = BASS[idx];
      if (m) tone(noteFreq(m), 0, beat * 0.9, 'square', 0.35, musicGain);
      if (b) tone(noteFreq(b), 0, beat * 1.6, 'triangle', 0.55, musicGain);
      step = (step + 1) % MELODY.length;
    }, beat * 1000);
  }

  function sfx(type) {
    ensure();
    if (ctx.state === 'suspended' || muted) return;
    switch (type) {
      case 'coin':
        tone(noteFreq(88), 0, 0.08, 'square', 0.3);
        tone(noteFreq(95), 0.07, 0.14, 'square', 0.3);
        break;
      case 'jump':
        tone(noteFreq(60), 0, 0.12, 'sawtooth', 0.25);
        tone(noteFreq(72), 0.06, 0.1, 'sawtooth', 0.2);
        break;
      case 'stomp':
        tone(noteFreq(50), 0, 0.1, 'square', 0.3);
        tone(noteFreq(40), 0.05, 0.12, 'square', 0.3);
        break;
      case 'damage':
        tone(noteFreq(65), 0, 0.2, 'sawtooth', 0.3);
        tone(noteFreq(55), 0.1, 0.25, 'sawtooth', 0.3);
        break;
      case 'heart':
        tone(noteFreq(76), 0, 0.12, 'triangle', 0.3);
        tone(noteFreq(83), 0.08, 0.18, 'triangle', 0.3);
        break;
      case 'powerup':
        tone(noteFreq(72), 0, 0.08, 'square', 0.3);
        tone(noteFreq(79), 0.06, 0.08, 'square', 0.3);
        tone(noteFreq(84), 0.12, 0.14, 'square', 0.3);
        break;
      case 'win':
        [72, 76, 79, 84, 88].forEach((n, i) => tone(noteFreq(n), i * 0.09, 0.18, 'triangle', 0.3));
        break;
      case 'gameover':
        [72, 69, 65, 60, 55].forEach((n, i) => tone(noteFreq(n), i * 0.12, 0.2, 'triangle', 0.3));
        break;
      case 'brick':
        noise(0, 0.1, 0.3);
        tone(noteFreq(60), 0, 0.08, 'square', 0.25);
        break;
      case 'portal':
        tone(noteFreq(72), 0, 0.1, 'sine', 0.3);
        tone(noteFreq(84), 0.08, 0.16, 'sine', 0.3);
        break;
      case 'headbonk':
        tone(noteFreq(70), 0, 0.06, 'square', 0.28);
        break;
    }
  }

  return {
    ensure,
    startMusic,
    sfx,
    toggleMute() {
      muted = !muted;
      if (ctx && master) {
        master.gain.value = muted ? 0 : 0.5;
      }
      return muted;
    },
  };
}
