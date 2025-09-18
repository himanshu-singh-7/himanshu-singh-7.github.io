// Audio Manager - Handles sound effects and audio feedback
class AudioManager {
    constructor() {
        this.enabled = true;
        this.volume = 0.5;
        this.audioContext = null;
        this.sounds = {};
        
        this.init();
    }

    init() {
        // Initialize Web Audio API
        try {
            this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
            this.createSounds();
        } catch (error) {
            console.warn('Web Audio API not supported:', error);
            this.enabled = false;
        }
    }

    createSounds() {
        // Create different sound effects using oscillators
        this.sounds = {
            keyCorrect: this.createTone(800, 0.1, 'sine'),
            keyIncorrect: this.createTone(200, 0.2, 'sawtooth'),
            gameStart: this.createChord([440, 554.37, 659.25], 0.5),
            gameEnd: this.createChord([523.25, 659.25, 783.99], 0.8),
            levelUp: this.createChord([523.25, 659.25, 783.99, 1046.50], 1.0),
            achievement: this.createMelody([523.25, 659.25, 783.99, 1046.50], [0.2, 0.2, 0.2, 0.4])
        };
    }

    createTone(frequency, duration, type = 'sine') {
        return () => {
            if (!this.enabled || !this.audioContext) return;

            const oscillator = this.audioContext.createOscillator();
            const gainNode = this.audioContext.createGain();

            oscillator.connect(gainNode);
            gainNode.connect(this.audioContext.destination);

            oscillator.frequency.setValueAtTime(frequency, this.audioContext.currentTime);
            oscillator.type = type;

            // Envelope for smoother sound
            const now = this.audioContext.currentTime;
            gainNode.gain.setValueAtTime(0, now);
            gainNode.gain.linearRampToValueAtTime(this.volume * 0.3, now + 0.01);
            gainNode.gain.exponentialRampToValueAtTime(0.001, now + duration);

            oscillator.start(now);
            oscillator.stop(now + duration);
        };
    }

    createChord(frequencies, duration) {
        return () => {
            if (!this.enabled || !this.audioContext) return;

            const now = this.audioContext.currentTime;
            const masterGain = this.audioContext.createGain();
            masterGain.connect(this.audioContext.destination);
            masterGain.gain.setValueAtTime(this.volume * 0.2, now);

            frequencies.forEach(frequency => {
                const oscillator = this.audioContext.createOscillator();
                const gainNode = this.audioContext.createGain();

                oscillator.connect(gainNode);
                gainNode.connect(masterGain);

                oscillator.frequency.setValueAtTime(frequency, now);
                oscillator.type = 'sine';

                // Envelope
                gainNode.gain.setValueAtTime(0, now);
                gainNode.gain.linearRampToValueAtTime(1, now + 0.01);
                gainNode.gain.exponentialRampToValueAtTime(0.001, now + duration);

                oscillator.start(now);
                oscillator.stop(now + duration);
            });
        };
    }

    createMelody(frequencies, durations) {
        return () => {
            if (!this.enabled || !this.audioContext) return;

            let currentTime = this.audioContext.currentTime;

            frequencies.forEach((frequency, index) => {
                const duration = durations[index] || 0.2;
                const oscillator = this.audioContext.createOscillator();
                const gainNode = this.audioContext.createGain();

                oscillator.connect(gainNode);
                gainNode.connect(this.audioContext.destination);

                oscillator.frequency.setValueAtTime(frequency, currentTime);
                oscillator.type = 'sine';

                // Envelope
                gainNode.gain.setValueAtTime(0, currentTime);
                gainNode.gain.linearRampToValueAtTime(this.volume * 0.3, currentTime + 0.01);
                gainNode.gain.exponentialRampToValueAtTime(0.001, currentTime + duration);

                oscillator.start(currentTime);
                oscillator.stop(currentTime + duration);

                currentTime += duration;
            });
        };
    }

    play(soundName) {
        if (!this.enabled || !this.sounds[soundName]) return;

        try {
            // Resume audio context if suspended (required by some browsers)
            if (this.audioContext.state === 'suspended') {
                this.audioContext.resume();
            }

            this.sounds[soundName]();
        } catch (error) {
            console.warn(`Failed to play sound ${soundName}:`, error);
        }
    }

    setEnabled(enabled) {
        this.enabled = enabled;
    }

    toggleEnabled() {
        this.enabled = !this.enabled;
        return this.enabled;
    }

    setVolume(volume) {
        this.volume = Math.max(0, Math.min(1, volume));
    }

    getVolume() {
        return this.volume;
    }

    // Create contextual sound feedback
    playKeystrokeSound(isCorrect, wpm = 0) {
        if (!this.enabled) return;

        if (isCorrect) {
            // Vary pitch slightly based on WPM for dynamic feedback
            const basePitch = 800;
            const pitchVariation = Math.min(200, wpm * 2);
            const pitch = basePitch + (Math.random() - 0.5) * pitchVariation;
            
            this.createTone(pitch, 0.08, 'sine')();
        } else {
            this.play('keyIncorrect');
        }
    }

    playStreakSound(streakLength) {
        if (!this.enabled || streakLength < 10) return;

        // Play special sound for streak milestones
        const milestones = [10, 25, 50, 100];
        const milestone = milestones.find(m => streakLength % m === 0);
        
        if (milestone) {
            const frequencies = [440, 554.37, 659.25, 783.99];
            const chordFreqs = frequencies.slice(0, Math.min(4, milestone / 10));
            this.createChord(chordFreqs, 0.6)();
        }
    }

    playWPMMillestone(wpm) {
        if (!this.enabled) return;

        const milestones = [25, 40, 60, 80, 100];
        const milestone = milestones.find(m => wpm >= m);
        
        if (milestone && wpm === milestone) {
            this.play('levelUp');
        }
    }

    playAccuracyFeedback(accuracy) {
        if (!this.enabled) return;

        if (accuracy >= 98) {
            // Perfect accuracy celebration
            this.play('achievement');
        } else if (accuracy < 80) {
            // Low accuracy warning (subtle)
            this.createTone(300, 0.3, 'triangle')();
        }
    }

    // Background ambient sounds (optional)
    startAmbientMode(mode = 'focus') {
        // Could add subtle background sounds for focus
        // Implementation would depend on specific requirements
    }

    stopAmbientMode() {
        // Stop any ambient sounds
    }

    // Accessibility features
    enableHighContrastSounds() {
        // Adjust sound frequencies for better distinction
        this.sounds.keyCorrect = this.createTone(1000, 0.15, 'sine');
        this.sounds.keyIncorrect = this.createTone(150, 0.3, 'square');
    }

    enableReducedSounds() {
        // Simpler, less frequent sounds for reduced sensory input
        this.sounds.keyCorrect = () => {}; // Silent
        this.sounds.keyIncorrect = this.createTone(400, 0.1, 'sine');
    }
}

// Export for use in other files
window.AudioManager = AudioManager;