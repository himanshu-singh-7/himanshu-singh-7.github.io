// UI Controller - Manages user interface and screen transitions
class UIController {
    constructor() {
        this.currentScreen = 'menu';
        this.gameEngine = new GameEngine();
        this.statsManager = new StatsManager();
        this.audioManager = new AudioManager();
        
        this.selectedMode = null;
        this.selectedDifficulty = 1;
        this.selectedCategory = 'common';
        
        this.gameInterval = null;
        this.init();
    }

    init() {
        this.bindEvents();
        this.updateUI();
        this.loadSettings();
    }

    bindEvents() {
        // Menu screen events
        document.querySelectorAll('.game-mode').forEach(mode => {
            mode.addEventListener('click', (e) => {
                this.selectGameMode(mode.dataset.mode);
            });
        });

        document.querySelectorAll('.difficulty-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.selectDifficulty(parseInt(btn.dataset.level));
            });
        });

        document.getElementById('categorySelect').addEventListener('change', (e) => {
            this.selectedCategory = e.target.value;
            this.updateStartButton();
        });

        document.getElementById('startGameBtn').addEventListener('click', () => {
            this.startGame();
        });

        // Game screen events
        document.getElementById('textInput').addEventListener('input', (e) => {
            this.handleInput(e);
        });

        document.getElementById('textInput').addEventListener('keydown', (e) => {
            this.handleKeydown(e);
        });

        document.getElementById('pauseBtn').addEventListener('click', () => {
            this.togglePause();
        });

        // Results screen events
        document.getElementById('playAgainBtn').addEventListener('click', () => {
            this.startGame();
        });

        document.getElementById('mainMenuBtn').addEventListener('click', () => {
            this.showScreen('menu');
        });

        document.getElementById('viewStatsBtn').addEventListener('click', () => {
            this.showStatsScreen();
        });

        // Stats screen events
        document.getElementById('backToMenuBtn').addEventListener('click', () => {
            this.showScreen('menu');
        });

        // Header controls
        document.getElementById('themeToggle').addEventListener('click', () => {
            this.toggleTheme();
        });

        document.getElementById('soundToggle').addEventListener('click', () => {
            this.toggleSound();
        });

        document.getElementById('settingsBtn').addEventListener('click', () => {
            this.showSettings();
        });

        // Settings modal
        document.getElementById('closeSettings').addEventListener('click', () => {
            this.hideSettings();
        });

        // Settings controls
        this.bindSettingsEvents();

        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            this.handleGlobalKeydown(e);
        });

        // Prevent focus loss on game input
        document.getElementById('textInput').addEventListener('blur', (e) => {
            if (this.gameEngine.isPlaying && !this.gameEngine.isPaused) {
                setTimeout(() => e.target.focus(), 0);
            }
        });
    }

    bindSettingsEvents() {
        // Theme selection
        document.getElementById('themeSelect').addEventListener('change', (e) => {
            this.setTheme(e.target.value);
        });

        // Font size
        document.getElementById('fontSizeSlider').addEventListener('input', (e) => {
            this.setFontSize(e.target.value);
        });

        // Sound settings
        document.getElementById('soundEnabled').addEventListener('change', (e) => {
            this.audioManager.setEnabled(e.target.checked);
            this.updateSoundToggleIcon();
        });

        document.getElementById('volumeSlider').addEventListener('input', (e) => {
            this.audioManager.setVolume(e.target.value / 100);
            document.getElementById('volumeValue').textContent = `${e.target.value}%`;
        });

        // Accessibility settings
        document.getElementById('highContrast').addEventListener('change', (e) => {
            this.setHighContrast(e.target.checked);
        });

        document.getElementById('reduceMotion').addEventListener('change', (e) => {
            this.setReducedMotion(e.target.checked);
        });
    }

    selectGameMode(mode) {
        // Remove previous selection
        document.querySelectorAll('.game-mode').forEach(m => {
            m.classList.remove('selected');
        });

        // Add selection to clicked mode
        document.querySelector(`[data-mode="${mode}"]`).classList.add('selected');
        this.selectedMode = mode;
        this.updateStartButton();
    }

    selectDifficulty(level) {
        // Remove previous selection
        document.querySelectorAll('.difficulty-btn').forEach(btn => {
            btn.classList.remove('active');
        });

        // Add selection to clicked level
        document.querySelector(`[data-level="${level}"]`).classList.add('active');
        this.selectedDifficulty = level;
        this.updateStartButton();
    }

    updateStartButton() {
        const startBtn = document.getElementById('startGameBtn');
        startBtn.disabled = !this.selectedMode;
    }

    startGame() {
        if (!this.selectedMode) return;

        const options = this.getGameOptions();
        const gameSetup = this.gameEngine.startGame(
            this.selectedMode,
            this.selectedDifficulty,
            this.selectedCategory,
            options
        );

        this.showScreen('game');
        this.setupGameDisplay(gameSetup);
        this.startGameLoop();
        this.audioManager.play('gameStart');

        // Focus on input
        setTimeout(() => {
            document.getElementById('textInput').focus();
        }, 100);
    }

    getGameOptions() {
        const options = {};
        
        if (this.selectedMode === 'timeAttack') {
            // Default to 2 minutes for time attack
            options.timeLimit = 120;
        }

        return options;
    }

    setupGameDisplay(gameSetup) {
        this.displayText(gameSetup.text);
        this.updateGameStats();
        this.updateProgress(0);
        
        // Clear input
        document.getElementById('textInput').value = '';
        
        // Update pause button
        document.getElementById('pauseBtn').textContent = 'Pause';
    }

    displayText(text) {
        const textContent = document.getElementById('textContent');
        const highlightedText = this.gameEngine.getTextWithHighlighting();
        
        textContent.innerHTML = '';
        highlightedText.forEach(charObj => {
            const span = document.createElement('span');
            span.textContent = charObj.char;
            span.className = `char ${charObj.className}`;
            span.dataset.index = charObj.index;
            textContent.appendChild(span);
        });
    }

    handleInput(e) {
        if (!this.gameEngine.isPlaying || this.gameEngine.isPaused) return;

        const inputValue = e.target.value;
        const lastChar = inputValue[inputValue.length - 1];

        if (lastChar) {
            const result = this.gameEngine.processKeystroke(lastChar, inputValue);
            
            if (result) {
                this.updateGameDisplay(result);
                this.audioManager.play(result.isCorrect ? 'keyCorrect' : 'keyIncorrect');
                
                if (result.gameEnded) {
                    this.endGame(result.gameEndReason);
                }
            }
        }
    }

    handleKeydown(e) {
        // Prevent certain keys from affecting the input
        if (e.key === 'Tab') {
            e.preventDefault();
        }
    }

    updateGameDisplay(result) {
        this.displayText();
        this.updateGameStats(result.stats);
        this.updateProgress(result.progress);
        this.scrollTextDisplay();
    }

    scrollTextDisplay() {
        const textDisplay = document.getElementById('textDisplay');
        const currentChar = document.querySelector('.char.current');
        
        if (currentChar) {
            const displayRect = textDisplay.getBoundingClientRect();
            const charRect = currentChar.getBoundingClientRect();
            
            // Scroll if current character is not visible
            if (charRect.top < displayRect.top || charRect.bottom > displayRect.bottom) {
                currentChar.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        }
    }

    updateGameStats(stats = null) {
        const currentStats = stats || this.gameEngine.getCurrentStats();
        
        document.getElementById('wpmStat').textContent = currentStats.wpm;
        document.getElementById('accuracyStat').textContent = `${currentStats.accuracy}%`;
        document.getElementById('errorsStat').textContent = currentStats.errors;
        
        // Update time
        const timeElement = document.getElementById('timeStat');
        if (this.selectedMode === 'timeAttack') {
            const remaining = this.gameEngine.getTimeRemaining();
            timeElement.textContent = this.gameEngine.getFormattedTime(remaining);
        } else {
            const elapsed = currentStats.timeElapsed / 1000;
            timeElement.textContent = this.gameEngine.getFormattedTime(elapsed);
        }

        // Update live stats
        document.getElementById('liveWPM').textContent = currentStats.wpm;
        document.getElementById('recentWPM').textContent = currentStats.recentWPM;
    }

    updateProgress(progress) {
        document.getElementById('progressFill').style.width = `${progress * 100}%`;
    }

    startGameLoop() {
        this.gameInterval = setInterval(() => {
            if (this.gameEngine.isPlaying && !this.gameEngine.isPaused) {
                this.updateGameStats();
                
                // Check for time-based game end
                if (this.selectedMode === 'timeAttack' && this.gameEngine.getTimeRemaining() <= 0) {
                    this.endGame('timeUp');
                }
            }
        }, 100); // Update every 100ms for smooth time display
    }

    stopGameLoop() {
        if (this.gameInterval) {
            clearInterval(this.gameInterval);
            this.gameInterval = null;
        }
    }

    togglePause() {
        if (!this.gameEngine.isPlaying) return;

        const pauseBtn = document.getElementById('pauseBtn');
        
        if (this.gameEngine.isPaused) {
            this.gameEngine.resumeGame();
            pauseBtn.textContent = 'Pause';
            document.getElementById('textInput').focus();
        } else {
            this.gameEngine.pauseGame();
            pauseBtn.textContent = 'Resume';
            document.getElementById('textInput').blur();
        }
    }

    endGame(reason) {
        this.stopGameLoop();
        const results = this.gameEngine.endGame(reason);
        
        if (results) {
            this.statsManager.recordGame(results);
            this.showResults(results);
            this.audioManager.play('gameEnd');
        }
    }

    showResults(results) {
        this.showScreen('results');
        
        // Update results display
        document.getElementById('finalScore').textContent = results.score;
        document.getElementById('finalWPM').textContent = results.stats.wpm;
        document.getElementById('finalAccuracy').textContent = `${results.stats.accuracy}%`;
        document.getElementById('totalWords').textContent = results.stats.wordsTyped;
        document.getElementById('totalErrors').textContent = results.stats.errors;
        document.getElementById('totalTime').textContent = this.gameEngine.getFormattedTime(results.duration / 1000);
        document.getElementById('longestStreak').textContent = results.stats.longestStreak;

        // Draw performance chart
        this.drawPerformanceChart(results.wpmHistory);
    }

    drawPerformanceChart(wpmHistory) {
        const canvas = document.getElementById('performanceChart');
        const ctx = canvas.getContext('2d');
        
        // Set canvas size
        const rect = canvas.getBoundingClientRect();
        canvas.width = rect.width;
        canvas.height = rect.height;

        if (wpmHistory.length < 2) {
            ctx.fillStyle = 'var(--text-secondary)';
            ctx.font = '16px var(--font-sans)';
            ctx.textAlign = 'center';
            ctx.fillText('Not enough data for chart', canvas.width / 2, canvas.height / 2);
            return;
        }

        // Clear canvas
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Chart settings
        const padding = 40;
        const chartWidth = canvas.width - padding * 2;
        const chartHeight = canvas.height - padding * 2;

        // Find min/max values
        const maxWPM = Math.max(...wpmHistory.map(h => h.wpm));
        const minWPM = Math.min(...wpmHistory.map(h => h.wpm));
        const maxTime = Math.max(...wpmHistory.map(h => h.time));

        // Draw chart background
        ctx.fillStyle = 'var(--bg-tertiary)';
        ctx.fillRect(padding, padding, chartWidth, chartHeight);

        // Draw WPM line
        ctx.strokeStyle = 'var(--accent-primary)';
        ctx.lineWidth = 3;
        ctx.beginPath();

        wpmHistory.forEach((point, index) => {
            const x = padding + (point.time / maxTime) * chartWidth;
            const y = padding + chartHeight - ((point.wpm - minWPM) / (maxWPM - minWPM)) * chartHeight;
            
            if (index === 0) {
                ctx.moveTo(x, y);
            } else {
                ctx.lineTo(x, y);
            }
        });

        ctx.stroke();

        // Draw axes
        ctx.strokeStyle = 'var(--border)';
        ctx.lineWidth = 1;
        
        // Y-axis
        ctx.beginPath();
        ctx.moveTo(padding, padding);
        ctx.lineTo(padding, padding + chartHeight);
        ctx.stroke();

        // X-axis
        ctx.beginPath();
        ctx.moveTo(padding, padding + chartHeight);
        ctx.lineTo(padding + chartWidth, padding + chartHeight);
        ctx.stroke();

        // Labels
        ctx.fillStyle = 'var(--text-secondary)';
        ctx.font = '12px var(--font-sans)';
        ctx.textAlign = 'center';
        
        // Y-axis labels
        ctx.textAlign = 'right';
        ctx.fillText(`${maxWPM}`, padding - 10, padding + 5);
        ctx.fillText(`${minWPM}`, padding - 10, padding + chartHeight + 5);
        
        // X-axis labels
        ctx.textAlign = 'center';
        ctx.fillText('0s', padding, padding + chartHeight + 20);
        ctx.fillText(`${Math.round(maxTime / 1000)}s`, padding + chartWidth, padding + chartHeight + 20);
    }

    showStatsScreen() {
        this.showScreen('stats');
        this.updateStatsDisplay();
    }

    updateStatsDisplay() {
        const stats = this.statsManager.getAllStats();
        
        // Overall performance
        document.getElementById('avgWPM').textContent = stats.averageWPM;
        document.getElementById('bestWPM').textContent = stats.bestWPM;
        document.getElementById('avgAccuracy').textContent = `${stats.averageAccuracy}%`;
        document.getElementById('gamesPlayed').textContent = stats.totalGames;

        // Game mode stats
        const gameModeStats = document.getElementById('gameModeStats');
        gameModeStats.innerHTML = '';
        
        Object.entries(stats.modeStats).forEach(([mode, modeStats]) => {
            const modeDiv = document.createElement('div');
            modeDiv.className = 'stats-row';
            modeDiv.innerHTML = `
                <span>${mode}</span>
                <span>${modeStats.games} games, ${modeStats.bestWPM} WPM best</span>
            `;
            gameModeStats.appendChild(modeDiv);
        });

        // Recent sessions
        this.updateRecentSessions(stats.recentGames);
        
        // Leaderboard
        this.updateLeaderboard(stats.topScores);
    }

    updateRecentSessions(recentGames) {
        const container = document.getElementById('recentSessions');
        container.innerHTML = '';
        
        recentGames.slice(0, 5).forEach(game => {
            const sessionDiv = document.createElement('div');
            sessionDiv.className = 'stats-row';
            sessionDiv.innerHTML = `
                <span>${game.mode} - ${game.difficultyName}</span>
                <span>${game.stats.wpm} WPM, ${game.stats.accuracy}%</span>
            `;
            container.appendChild(sessionDiv);
        });
    }

    updateLeaderboard(topScores) {
        const container = document.getElementById('leaderboard');
        container.innerHTML = '';
        
        topScores.slice(0, 5).forEach((score, index) => {
            const scoreDiv = document.createElement('div');
            scoreDiv.className = 'stats-row';
            scoreDiv.innerHTML = `
                <span>#${index + 1} - ${score.mode}</span>
                <span>${score.score} pts</span>
            `;
            container.appendChild(scoreDiv);
        });
    }

    showScreen(screenName) {
        // Hide all screens
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.add('hidden');
        });

        // Show selected screen
        document.getElementById(`${screenName}Screen`).classList.remove('hidden');
        this.currentScreen = screenName;

        // Stop game loop when leaving game screen
        if (screenName !== 'game') {
            this.stopGameLoop();
        }
    }

    showSettings() {
        document.getElementById('settingsModal').classList.remove('hidden');
    }

    hideSettings() {
        document.getElementById('settingsModal').classList.add('hidden');
        this.saveSettings();
    }

    toggleTheme() {
        const themes = ['light', 'dark', 'high-contrast'];
        const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
        const currentIndex = themes.indexOf(currentTheme);
        const nextTheme = themes[(currentIndex + 1) % themes.length];
        this.setTheme(nextTheme);
    }

    setTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        document.getElementById('themeSelect').value = theme;
        this.updateThemeIcon(theme);
    }

    updateThemeIcon(theme) {
        const themeToggle = document.getElementById('themeToggle').querySelector('.icon');
        const icons = { light: '🌙', dark: '☀️', 'high-contrast': '🌗' };
        themeToggle.textContent = icons[theme] || '🌙';
    }

    toggleSound() {
        this.audioManager.toggleEnabled();
        this.updateSoundToggleIcon();
    }

    updateSoundToggleIcon() {
        const soundToggle = document.getElementById('soundToggle').querySelector('.icon');
        soundToggle.textContent = this.audioManager.enabled ? '🔊' : '🔇';
        document.getElementById('soundEnabled').checked = this.audioManager.enabled;
    }

    setFontSize(size) {
        document.documentElement.style.setProperty('--font-size-base', `${size}px`);
        document.getElementById('fontSizeValue').textContent = `${size}px`;
        document.getElementById('fontSizeSlider').value = size;
    }

    setHighContrast(enabled) {
        if (enabled) {
            this.setTheme('high-contrast');
        }
        document.getElementById('highContrast').checked = enabled;
    }

    setReducedMotion(enabled) {
        document.documentElement.style.setProperty(
            '--transition', 
            enabled ? 'none' : 'all 0.2s ease-in-out'
        );
        document.getElementById('reduceMotion').checked = enabled;
    }

    handleGlobalKeydown(e) {
        // Global keyboard shortcuts
        if (e.ctrlKey || e.metaKey) {
            switch (e.key) {
                case 'r':
                    if (this.currentScreen === 'results') {
                        e.preventDefault();
                        this.startGame();
                    }
                    break;
                case 'm':
                    if (this.currentScreen !== 'menu') {
                        e.preventDefault();
                        this.showScreen('menu');
                    }
                    break;
            }
        }

        // Escape key
        if (e.key === 'Escape') {
            if (this.currentScreen === 'game') {
                this.togglePause();
            } else if (document.getElementById('settingsModal').classList.contains('hidden') === false) {
                this.hideSettings();
            }
        }

        // Space bar to pause/resume
        if (e.key === ' ' && this.currentScreen === 'game' && e.target !== document.getElementById('textInput')) {
            e.preventDefault();
            this.togglePause();
        }
    }

    updateUI() {
        this.updateStartButton();
        this.updateThemeIcon(document.documentElement.getAttribute('data-theme') || 'light');
        this.updateSoundToggleIcon();
    }

    loadSettings() {
        // Load settings from sessionStorage
        const settings = JSON.parse(sessionStorage.getItem('typingGameSettings') || '{}');
        
        if (settings.theme) this.setTheme(settings.theme);
        if (settings.fontSize) this.setFontSize(settings.fontSize);
        if (settings.soundEnabled !== undefined) this.audioManager.setEnabled(settings.soundEnabled);
        if (settings.volume !== undefined) this.audioManager.setVolume(settings.volume);
        if (settings.highContrast) this.setHighContrast(settings.highContrast);
        if (settings.reduceMotion) this.setReducedMotion(settings.reduceMotion);
    }

    saveSettings() {
        const settings = {
            theme: document.documentElement.getAttribute('data-theme'),
            fontSize: document.getElementById('fontSizeSlider').value,
            soundEnabled: document.getElementById('soundEnabled').checked,
            volume: document.getElementById('volumeSlider').value / 100,
            highContrast: document.getElementById('highContrast').checked,
            reduceMotion: document.getElementById('reduceMotion').checked
        };
        
        sessionStorage.setItem('typingGameSettings', JSON.stringify(settings));
    }
}

// Export for use in other files
window.UIController = UIController;