class AudioManager {
    constructor() {
        this.audioContext = null;
        this.sounds = {};
        this.musicVolume = 0.5;
        this.sfxVolume = 0.7;
        this.enabled = true;
    }
    
    init() {
        try {
            const AudioContext = window.AudioContext || window.webkitAudioContext;
            this.audioContext = new AudioContext();
        } catch (e) {
            console.warn('Web Audio API is not supported in this browser');
        }
    }
    
    playTone(frequency, duration, type = 'sine', volume = 0.3) {
        if (!this.enabled || !this.audioContext) return;
        
        const oscillator = this.audioContext.createOscillator();
        const gainNode = this.audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(this.audioContext.destination);
        
        oscillator.type = type;
        oscillator.frequency.setValueAtTime(frequency, this.audioContext.currentTime);
        
        gainNode.gain.setValueAtTime(volume * this.sfxVolume, this.audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + duration);
        
        oscillator.start(this.audioContext.currentTime);
        oscillator.stop(this.audioContext.currentTime + duration);
    }
    
    playShoot() {
        this.playTone(800, 0.05, 'square', 0.2);
        setTimeout(() => this.playTone(1000, 0.05, 'square', 0.15), 20);
    }
    
    playExplosion() {
        this.playTone(100, 0.3, 'sawtooth', 0.4);
        setTimeout(() => this.playTone(80, 0.2, 'sawtooth', 0.3), 50);
        setTimeout(() => this.playTone(60, 0.15, 'sawtooth', 0.2), 100);
    }
    
    playHit() {
        this.playTone(200, 0.1, 'square', 0.3);
    }
    
    playPowerup() {
        this.playTone(523, 0.1, 'sine', 0.3);
        setTimeout(() => this.playTone(659, 0.1, 'sine', 0.3), 100);
        setTimeout(() => this.playTone(784, 0.15, 'sine', 0.3), 200);
    }
    
    playDamage() {
        this.playTone(150, 0.2, 'sawtooth', 0.4);
        setTimeout(() => this.playTone(100, 0.15, 'sawtooth', 0.3), 50);
    }
    
    playGameOver() {
        this.playTone(440, 0.3, 'sine', 0.4);
        setTimeout(() => this.playTone(349, 0.3, 'sine', 0.4), 300);
        setTimeout(() => this.playTone(294, 0.5, 'sine', 0.4), 600);
    }
    
    playSkill() {
        this.playTone(300, 0.1, 'sine', 0.3);
        setTimeout(() => this.playTone(400, 0.1, 'sine', 0.3), 50);
        setTimeout(() => this.playTone(500, 0.1, 'sine', 0.3), 100);
        setTimeout(() => this.playTone(600, 0.15, 'sine', 0.3), 150);
    }
    
    toggle() {
        this.enabled = !this.enabled;
        return this.enabled;
    }
}

const audioManager = new AudioManager();
