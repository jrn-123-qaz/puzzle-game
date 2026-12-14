/* ===== 春城往事 · 音效系统（Web Audio API 合成） ===== */
const AudioFX = {
  ctx: null,
  initialized: false,
  
  init() {
    if (this.initialized) return;
    try {
      this.ctx = new (window.AudioContext || window.webkitAudioContext)();
      this.initialized = true;
    } catch(e) {
      console.warn('AudioContext not available');
    }
  },
  
  // 确保初始化
  ensure() {
    if (!this.initialized) this.init();
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  },
  
  // 键盘敲击音
  keyPress() {
    this.ensure();
    if (!this.ctx) return;
    const o = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    o.connect(g); g.connect(this.ctx.destination);
    o.type = 'sine';
    o.frequency.setValueAtTime(800, this.ctx.currentTime);
    o.frequency.exponentialRampToValueAtTime(400, this.ctx.currentTime + 0.05);
    g.gain.setValueAtTime(0.08, this.ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.05);
    o.start(); o.stop(this.ctx.currentTime + 0.05);
  },
  
  // 点击音
  click() {
    this.ensure();
    if (!this.ctx) return;
    const o = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    o.connect(g); g.connect(this.ctx.destination);
    o.type = 'sine';
    o.frequency.setValueAtTime(600, this.ctx.currentTime);
    g.gain.setValueAtTime(0.06, this.ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.03);
    o.start(); o.stop(this.ctx.currentTime + 0.03);
  },
  
  // 错误音
  error() {
    this.ensure();
    if (!this.ctx) return;
    const o = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    o.connect(g); g.connect(this.ctx.destination);
    o.type = 'square';
    o.frequency.setValueAtTime(200, this.ctx.currentTime);
    o.frequency.setValueAtTime(150, this.ctx.currentTime + 0.1);
    g.gain.setValueAtTime(0.1, this.ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.3);
    o.start(); o.stop(this.ctx.currentTime + 0.3);
  },
  
  // 解锁音（成功）
  unlock() {
    this.ensure();
    if (!this.ctx) return;
    const notes = [523, 659, 784, 1047];
    notes.forEach((freq, i) => {
      const o = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      o.connect(g); g.connect(this.ctx.destination);
      o.type = 'sine';
      o.frequency.setValueAtTime(freq, this.ctx.currentTime + i * 0.1);
      g.gain.setValueAtTime(0, this.ctx.currentTime + i * 0.1);
      g.gain.linearRampToValueAtTime(0.1, this.ctx.currentTime + i * 0.1 + 0.02);
      g.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + i * 0.1 + 0.2);
      o.start(this.ctx.currentTime + i * 0.1);
      o.stop(this.ctx.currentTime + i * 0.1 + 0.2);
    });
  },
  
  // 低沉的嗡声（恐怖氛围）
  ambientDrone(duration = 2) {
    this.ensure();
    if (!this.ctx) return;
    const o = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    o.connect(g); g.connect(this.ctx.destination);
    o.type = 'sawtooth';
    o.frequency.setValueAtTime(55, this.ctx.currentTime);
    o.frequency.linearRampToValueAtTime(60, this.ctx.currentTime + duration);
    g.gain.setValueAtTime(0.04, this.ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + duration);
    o.start(); o.stop(this.ctx.currentTime + duration);
  },
  
  // 心跳声
  heartbeat(count = 3) {
    this.ensure();
    if (!this.ctx) return;
    for (let i = 0; i < count; i++) {
      const t = this.ctx.currentTime + i * 0.6;
      const o = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      o.connect(g); g.connect(this.ctx.destination);
      o.type = 'sine';
      o.frequency.setValueAtTime(40, t);
      g.gain.setValueAtTime(0.15, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.15);
      o.start(t); o.stop(t + 0.15);
      
      // 第二声
      const o2 = this.ctx.createOscillator();
      const g2 = this.ctx.createGain();
      o2.connect(g2); g2.connect(this.ctx.destination);
      o2.type = 'sine';
      o2.frequency.setValueAtTime(35, t + 0.2);
      g2.gain.setValueAtTime(0.1, t + 0.2);
      g2.gain.exponentialRampToValueAtTime(0.001, t + 0.35);
      o2.start(t + 0.2); o2.stop(t + 0.35);
    }
  },
  
  // 尖锐的噪音（jumpscare 替代）
  screech() {
    this.ensure();
    if (!this.ctx) return;
    const o = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    o.connect(g); g.connect(this.ctx.destination);
    o.type = 'sawtooth';
    o.frequency.setValueAtTime(200, this.ctx.currentTime);
    o.frequency.exponentialRampToValueAtTime(2000, this.ctx.currentTime + 0.5);
    o.frequency.exponentialRampToValueAtTime(100, this.ctx.currentTime + 1);
    g.gain.setValueAtTime(0.12, this.ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 1);
    o.start(); o.stop(this.ctx.currentTime + 1);
  },
  
  // 门打开声（低频）
  doorOpen() {
    this.ensure();
    if (!this.ctx) return;
    const bufferSize = this.ctx.sampleRate * 0.8;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * 0.3 * (1 - i / bufferSize);
    }
    const source = this.ctx.createBufferSource();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();
    source.buffer = buffer;
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(200, this.ctx.currentTime);
    gain.gain.setValueAtTime(0.2, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.8);
    source.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);
    source.start();
    source.stop(this.ctx.currentTime + 0.8);
  },
  
  // 风声
  wind() {
    this.ensure();
    if (!this.ctx) return;
    const bufferSize = this.ctx.sampleRate * 2;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * 0.08 * Math.sin(i / this.ctx.sampleRate * 2);
    }
    const source = this.ctx.createBufferSource();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();
    source.buffer = buffer;
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(300, this.ctx.currentTime);
    filter.Q.setValueAtTime(0.5, this.ctx.currentTime);
    gain.gain.setValueAtTime(0.06, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 2);
    source.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);
    source.start();
    source.stop(this.ctx.currentTime + 2);
  },
  
  // 打字机声音
  typewriter() {
    this.ensure();
    if (!this.ctx) return;
    for (let i = 0; i < 6; i++) {
      const t = this.ctx.currentTime + i * 0.08 + Math.random() * 0.04;
      const o = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      o.connect(g); g.connect(this.ctx.destination);
      o.type = 'square';
      o.frequency.setValueAtTime(100 + Math.random() * 50, t);
      g.gain.setValueAtTime(0.03, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.02);
      o.start(t); o.stop(t + 0.02);
    }
  },
  
  // 嗡嗡声
  hum() {
    this.ensure();
    if (!this.ctx) return;
    const o = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    o.connect(g); g.connect(this.ctx.destination);
    o.type = 'sine';
    o.frequency.setValueAtTime(60, this.ctx.currentTime);
    g.gain.setValueAtTime(0.05, this.ctx.currentTime);
    g.gain.setValueAtTime(0.05, this.ctx.currentTime + 0.5);
    g.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 1);
    o.start(); o.stop(this.ctx.currentTime + 1);
  }
};

// 全局：用户交互后初始化 AudioContext
document.addEventListener('click', () => AudioFX.init(), { once: true });
document.addEventListener('keydown', () => AudioFX.init(), { once: true });