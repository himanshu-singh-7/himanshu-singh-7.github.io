// Game Engine - Core typing game logic
class GameEngine {
    constructor() {
        this.gameData = new GameData();
        this.reset();
    }

    reset() {
        this.isPlaying = false;
        this.isPaused = false;
        this.mode = null;
        this.difficulty = 1;
        this.category = 'common';
        this.currentText = '';
        this.currentPosition = 0;
        this.userInput = '';
        this.startTime = null;
        this.endTime = null;
        this.duration = 0;
        this.timeLimit = 0;
        
        // Statistics
        this.stats = {
            totalCharacters: 0,
            correctCharacters: 0,
            incorrectCharacters: 0,
            totalWords: 0,
            correctWords: 0,
            errors: 0,
            currentStreak: 0,
            longestStreak: 0,
            wpmHistory: [],
            keystrokeHistory: []
        };

        // Real-time tracking
        this.lastWPMUpdate = Date.now();
        this.recentKeystrokes = [];
        this.currentWord = '';
        this.wordStartTime = Date.now();
    }

    startGame(mode, difficulty, category, options = {}) {
        this.reset();
        this.mode = mode;
        this.difficulty = difficulty;
        this.category = category;
        this.timeLimit = options.timeLimit || 0;

        // Generate text based on mode and category
        const textLength = this.getTextLength(mode);
        this.currentText = this.gameData.generateText(category, difficulty, textLength);
        this.stats.totalCharacters = this.currentText.length;

        // Start timing
        this.startTime = Date.now();
        this.isPlaying = true;
        this.lastWPMUpdate = Date.now();

        return {
            text: this.currentText,
            mode: mode,
            difficulty: difficulty,
            category: category,
            timeLimit: this.timeLimit
        };
    }

    getTextLength(mode) {
        const lengths = {
            timeAttack: 200,
            endless: 500,
            accuracy: 100,
            speedBurst: 50
        };
        return lengths[mode] || 100;
    }

    processKeystroke(char, inputValue) {
        if (!this.isPlaying || this.isPaused) return null;

        const currentTime = Date.now();
        const expectedChar = this.currentText[this.currentPosition];
        const isCorrect = char === expectedChar;

        // Update user input
        this.userInput = inputValue;

        // Record keystroke
        this.recentKeystrokes.push({
            char: char,
            expected: expectedChar,
            correct: isCorrect,
            timestamp: currentTime,
            position: this.currentPosition
        });

        // Keep only last 50 keystrokes for recent WPM calculation
        if (this.recentKeystrokes.length > 50) {
            this.recentKeystrokes.shift();
        }

        // Update statistics
        if (isCorrect) {
            this.stats.correctCharacters++;
            this.stats.currentStreak++;
            this.stats.longestStreak = Math.max(this.stats.longestStreak, this.stats.currentStreak);
        } else {
            this.stats.incorrectCharacters++;
            this.stats.errors++;
            this.stats.currentStreak = 0;
        }

        // Update position
        this.currentPosition = Math.min(this.currentPosition + 1, this.currentText.length);

        // Check for word completion
        if (expectedChar === ' ' || this.currentPosition >= this.currentText.length) {
            this.stats.totalWords++;
            if (this.isWordCorrect()) {
                this.stats.correctWords++;
            }
            this.currentWord = '';
            this.wordStartTime = currentTime;
        }

        // Update WPM history periodically
        if (currentTime - this.lastWPMUpdate > 1000) { // Every second
            this.updateWPMHistory();
            this.lastWPMUpdate = currentTime;
        }

        // Check for game end conditions
        const gameEndReason = this.checkGameEnd();

        return {
            isCorrect: isCorrect,
            currentPosition: this.currentPosition,
            progress: this.currentPosition / this.currentText.length,
            stats: this.getCurrentStats(),
            gameEnded: gameEndReason !== null,
            gameEndReason: gameEndReason
        };
    }

    isWordCorrect() {
        const startPos = this.currentPosition - this.currentWord.length - 1;
        const endPos = this.currentPosition;
        const expectedWord = this.currentText.substring(startPos, endPos);
        return this.userInput.substring(startPos, endPos) === expectedWord;
    }

    updateWPMHistory() {
        const currentWPM = this.calculateWPM();
        this.stats.wpmHistory.push({
            time: Date.now() - this.startTime,
            wpm: currentWPM
        });
    }

    calculateWPM(useRecent = false) {
        const currentTime = Date.now();
        const elapsedMinutes = (currentTime - this.startTime) / 60000;
        
        if (elapsedMinutes < 0.1) return 0; // Avoid division by very small numbers

        if (useRecent && this.recentKeystrokes.length > 0) {
            // Calculate WPM for last 10 keystrokes
            const recentStrokes = this.recentKeystrokes.slice(-10);
            const recentTime = (recentStrokes[recentStrokes.length - 1].timestamp - recentStrokes[0].timestamp) / 60000;
            const recentChars = recentStrokes.filter(k => k.correct).length;
            return recentTime > 0 ? Math.round((recentChars / 5) / recentTime) : 0;
        }

        const correctWords = this.stats.correctCharacters / 5; // Standard: 5 chars = 1 word
        return Math.round(correctWords / elapsedMinutes);
    }

    calculateAccuracy() {
        if (this.stats.totalCharacters === 0) return 100;
        return Math.round((this.stats.correctCharacters / this.currentPosition) * 100);
    }

    getCurrentStats() {
        return {
            wpm: this.calculateWPM(),
            recentWPM: this.calculateWPM(true),
            accuracy: this.calculateAccuracy(),
            errors: this.stats.errors,
            progress: this.currentPosition / this.currentText.length,
            timeElapsed: this.startTime ? Date.now() - this.startTime : 0,
            wordsTyped: this.stats.totalWords,
            correctWords: this.stats.correctWords,
            currentStreak: this.stats.currentStreak,
            longestStreak: this.stats.longestStreak
        };
    }

    checkGameEnd() {
        // Check completion
        if (this.currentPosition >= this.currentText.length) {
            return 'completed';
        }

        // Check time limit
        if (this.timeLimit > 0 && (Date.now() - this.startTime) >= this.timeLimit * 1000) {
            return 'timeUp';
        }

        // Check error threshold for endless mode
        if (this.mode === 'endless') {
            const maxErrors = this.gameData.gameModes.endless.maxErrors;
            if (this.stats.errors >= maxErrors) {
                return 'tooManyErrors';
            }
        }

        // Check accuracy threshold for accuracy mode
        if (this.mode === 'accuracy' && this.stats.totalWords >= 10) {
            const currentAccuracy = this.calculateAccuracy();
            const targetAccuracy = this.gameData.gameModes.accuracy.targetAccuracy;
            if (currentAccuracy < targetAccuracy - 10) { // Allow some leeway
                return 'accuracyTooLow';
            }
        }

        return null;
    }

    endGame(reason = 'manual') {
        if (!this.isPlaying) return null;

        this.isPlaying = false;
        this.endTime = Date.now();
        this.duration = this.endTime - this.startTime;

        const finalStats = this.getCurrentStats();
        const score = this.gameData.calculateScore(
            finalStats.wpm,
            finalStats.accuracy,
            this.mode,
            this.difficulty
        );

        return {
            reason: reason,
            score: score,
            stats: finalStats,
            duration: this.duration,
            mode: this.mode,
            difficulty: this.difficulty,
            category: this.category,
            wpmHistory: this.stats.wpmHistory,
            difficultyName: this.gameData.difficultySettings[this.difficulty].name
        };
    }

    pauseGame() {
        if (!this.isPlaying || this.isPaused) return false;
        this.isPaused = true;
        this.pauseStartTime = Date.now();
        return true;
    }

    resumeGame() {
        if (!this.isPlaying || !this.isPaused) return false;
        this.isPaused = false;
        // Adjust start time to account for pause duration
        const pauseDuration = Date.now() - this.pauseStartTime;
        this.startTime += pauseDuration;
        return true;
    }

    getTextWithHighlighting() {
        if (!this.currentText) return [];

        return this.currentText.split('').map((char, index) => {
            let className = '';
            
            if (index < this.currentPosition) {
                // Already typed
                className = this.userInput[index] === char ? 'correct' : 'incorrect';
            } else if (index === this.currentPosition) {
                // Current character
                className = 'current';
            }

            return {
                char: char,
                className: className,
                index: index
            };
        });
    }

    getTimeRemaining() {
        if (!this.timeLimit || !this.startTime) return 0;
        const elapsed = (Date.now() - this.startTime) / 1000;
        return Math.max(0, this.timeLimit - elapsed);
    }

    getFormattedTime(seconds) {
        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = Math.floor(seconds % 60);
        return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
    }
}

// Export for use in other files
window.GameEngine = GameEngine;