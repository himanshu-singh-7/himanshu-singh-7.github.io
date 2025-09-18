// Stats Manager - Handles game statistics and session data
class StatsManager {
    constructor() {
        this.sessionStats = {
            games: [],
            totalGames: 0,
            totalTime: 0,
            totalWords: 0,
            totalCharacters: 0,
            totalErrors: 0
        };
        this.loadSessionData();
    }

    recordGame(results) {
        const gameRecord = {
            id: Date.now(),
            timestamp: new Date().toISOString(),
            mode: results.mode,
            difficulty: results.difficulty,
            difficultyName: results.difficultyName,
            category: results.category,
            score: results.score,
            duration: results.duration,
            stats: results.stats,
            wpmHistory: results.wpmHistory,
            reason: results.reason
        };

        this.sessionStats.games.push(gameRecord);
        this.sessionStats.totalGames++;
        this.sessionStats.totalTime += results.duration;
        this.sessionStats.totalWords += results.stats.wordsTyped;
        this.sessionStats.totalCharacters += results.stats.wordsTyped * 5; // Approximate
        this.sessionStats.totalErrors += results.stats.errors;

        this.saveSessionData();
        return gameRecord;
    }

    getAllStats() {
        const games = this.sessionStats.games;
        
        if (games.length === 0) {
            return this.getEmptyStats();
        }

        const stats = {
            totalGames: games.length,
            averageWPM: this.calculateAverageWPM(),
            bestWPM: this.getBestWPM(),
            averageAccuracy: this.calculateAverageAccuracy(),
            bestAccuracy: this.getBestAccuracy(),
            totalTime: this.sessionStats.totalTime,
            totalWords: this.sessionStats.totalWords,
            totalErrors: this.sessionStats.totalErrors,
            averageScore: this.calculateAverageScore(),
            bestScore: this.getBestScore(),
            modeStats: this.getModeStats(),
            difficultyStats: this.getDifficultyStats(),
            categoryStats: this.getCategoryStats(),
            recentGames: this.getRecentGames(),
            topScores: this.getTopScores(),
            improvementTrend: this.getImprovementTrend(),
            streakStats: this.getStreakStats()
        };

        return stats;
    }

    getEmptyStats() {
        return {
            totalGames: 0,
            averageWPM: 0,
            bestWPM: 0,
            averageAccuracy: 0,
            bestAccuracy: 0,
            totalTime: 0,
            totalWords: 0,
            totalErrors: 0,
            averageScore: 0,
            bestScore: 0,
            modeStats: {},
            difficultyStats: {},
            categoryStats: {},
            recentGames: [],
            topScores: [],
            improvementTrend: [],
            streakStats: { best: 0, average: 0 }
        };
    }

    calculateAverageWPM() {
        const games = this.sessionStats.games;
        if (games.length === 0) return 0;
        
        const totalWPM = games.reduce((sum, game) => sum + game.stats.wpm, 0);
        return Math.round(totalWPM / games.length);
    }

    getBestWPM() {
        const games = this.sessionStats.games;
        if (games.length === 0) return 0;
        
        return Math.max(...games.map(game => game.stats.wpm));
    }

    calculateAverageAccuracy() {
        const games = this.sessionStats.games;
        if (games.length === 0) return 0;
        
        const totalAccuracy = games.reduce((sum, game) => sum + game.stats.accuracy, 0);
        return Math.round(totalAccuracy / games.length);
    }

    getBestAccuracy() {
        const games = this.sessionStats.games;
        if (games.length === 0) return 0;
        
        return Math.max(...games.map(game => game.stats.accuracy));
    }

    calculateAverageScore() {
        const games = this.sessionStats.games;
        if (games.length === 0) return 0;
        
        const totalScore = games.reduce((sum, game) => sum + game.score, 0);
        return Math.round(totalScore / games.length);
    }

    getBestScore() {
        const games = this.sessionStats.games;
        if (games.length === 0) return 0;
        
        return Math.max(...games.map(game => game.score));
    }

    getModeStats() {
        const games = this.sessionStats.games;
        const modeStats = {};
        
        games.forEach(game => {
            if (!modeStats[game.mode]) {
                modeStats[game.mode] = {
                    games: 0,
                    totalWPM: 0,
                    bestWPM: 0,
                    totalAccuracy: 0,
                    bestAccuracy: 0,
                    totalScore: 0,
                    bestScore: 0
                };
            }
            
            const stats = modeStats[game.mode];
            stats.games++;
            stats.totalWPM += game.stats.wpm;
            stats.bestWPM = Math.max(stats.bestWPM, game.stats.wpm);
            stats.totalAccuracy += game.stats.accuracy;
            stats.bestAccuracy = Math.max(stats.bestAccuracy, game.stats.accuracy);
            stats.totalScore += game.score;
            stats.bestScore = Math.max(stats.bestScore, game.score);
        });

        // Calculate averages
        Object.keys(modeStats).forEach(mode => {
            const stats = modeStats[mode];
            stats.averageWPM = Math.round(stats.totalWPM / stats.games);
            stats.averageAccuracy = Math.round(stats.totalAccuracy / stats.games);
            stats.averageScore = Math.round(stats.totalScore / stats.games);
        });

        return modeStats;
    }

    getDifficultyStats() {
        const games = this.sessionStats.games;
        const difficultyStats = {};
        
        games.forEach(game => {
            const key = game.difficultyName;
            if (!difficultyStats[key]) {
                difficultyStats[key] = {
                    games: 0,
                    totalWPM: 0,
                    bestWPM: 0,
                    totalAccuracy: 0,
                    bestAccuracy: 0,
                    totalScore: 0,
                    bestScore: 0
                };
            }
            
            const stats = difficultyStats[key];
            stats.games++;
            stats.totalWPM += game.stats.wpm;
            stats.bestWPM = Math.max(stats.bestWPM, game.stats.wpm);
            stats.totalAccuracy += game.stats.accuracy;
            stats.bestAccuracy = Math.max(stats.bestAccuracy, game.stats.accuracy);
            stats.totalScore += game.score;
            stats.bestScore = Math.max(stats.bestScore, game.score);
        });

        // Calculate averages
        Object.keys(difficultyStats).forEach(difficulty => {
            const stats = difficultyStats[difficulty];
            stats.averageWPM = Math.round(stats.totalWPM / stats.games);
            stats.averageAccuracy = Math.round(stats.totalAccuracy / stats.games);
            stats.averageScore = Math.round(stats.totalScore / stats.games);
        });

        return difficultyStats;
    }

    getCategoryStats() {
        const games = this.sessionStats.games;
        const categoryStats = {};
        
        games.forEach(game => {
            if (!categoryStats[game.category]) {
                categoryStats[game.category] = {
                    games: 0,
                    totalWPM: 0,
                    bestWPM: 0,
                    totalAccuracy: 0,
                    bestAccuracy: 0
                };
            }
            
            const stats = categoryStats[game.category];
            stats.games++;
            stats.totalWPM += game.stats.wpm;
            stats.bestWPM = Math.max(stats.bestWPM, game.stats.wpm);
            stats.totalAccuracy += game.stats.accuracy;
            stats.bestAccuracy = Math.max(stats.bestAccuracy, game.stats.accuracy);
        });

        // Calculate averages
        Object.keys(categoryStats).forEach(category => {
            const stats = categoryStats[category];
            stats.averageWPM = Math.round(stats.totalWPM / stats.games);
            stats.averageAccuracy = Math.round(stats.totalAccuracy / stats.games);
        });

        return categoryStats;
    }

    getRecentGames(count = 10) {
        return this.sessionStats.games
            .slice(-count)
            .reverse();
    }

    getTopScores(count = 10) {
        return this.sessionStats.games
            .sort((a, b) => b.score - a.score)
            .slice(0, count);
    }

    getImprovementTrend(gameCount = 20) {
        const recentGames = this.sessionStats.games.slice(-gameCount);
        if (recentGames.length < 2) return [];

        const trend = [];
        const windowSize = Math.max(1, Math.floor(recentGames.length / 10));
        
        for (let i = 0; i < recentGames.length; i += windowSize) {
            const window = recentGames.slice(i, i + windowSize);
            const avgWPM = window.reduce((sum, game) => sum + game.stats.wpm, 0) / window.length;
            const avgAccuracy = window.reduce((sum, game) => sum + game.stats.accuracy, 0) / window.length;
            
            trend.push({
                gameIndex: i + windowSize / 2,
                wpm: Math.round(avgWPM),
                accuracy: Math.round(avgAccuracy)
            });
        }

        return trend;
    }

    getStreakStats() {
        const games = this.sessionStats.games;
        if (games.length === 0) return { best: 0, average: 0 };

        const streaks = games.map(game => game.stats.longestStreak);
        const bestStreak = Math.max(...streaks);
        const averageStreak = Math.round(streaks.reduce((sum, streak) => sum + streak, 0) / streaks.length);

        return { best: bestStreak, average: averageStreak };
    }

    getGameById(id) {
        return this.sessionStats.games.find(game => game.id === id);
    }

    getGamesByMode(mode) {
        return this.sessionStats.games.filter(game => game.mode === mode);
    }

    getGamesByDifficulty(difficulty) {
        return this.sessionStats.games.filter(game => game.difficulty === difficulty);
    }

    getGamesByCategory(category) {
        return this.sessionStats.games.filter(game => game.category === category);
    }

    getPersonalRecords() {
        const games = this.sessionStats.games;
        if (games.length === 0) return {};

        const records = {
            fastestWPM: null,
            highestAccuracy: null,
            longestStreak: null,
            highestScore: null,
            mostWords: null,
            longestTime: null
        };

        games.forEach(game => {
            if (!records.fastestWPM || game.stats.wpm > records.fastestWPM.stats.wpm) {
                records.fastestWPM = game;
            }
            
            if (!records.highestAccuracy || game.stats.accuracy > records.highestAccuracy.stats.accuracy) {
                records.highestAccuracy = game;
            }
            
            if (!records.longestStreak || game.stats.longestStreak > records.longestStreak.stats.longestStreak) {
                records.longestStreak = game;
            }
            
            if (!records.highestScore || game.score > records.highestScore.score) {
                records.highestScore = game;
            }
            
            if (!records.mostWords || game.stats.wordsTyped > records.mostWords.stats.wordsTyped) {
                records.mostWords = game;
            }
            
            if (!records.longestTime || game.duration > records.longestTime.duration) {
                records.longestTime = game;
            }
        });

        return records;
    }

    exportStats() {
        return {
            exportDate: new Date().toISOString(),
            version: '1.0',
            stats: this.sessionStats
        };
    }

    clearStats() {
        this.sessionStats = {
            games: [],
            totalGames: 0,
            totalTime: 0,
            totalWords: 0,
            totalCharacters: 0,
            totalErrors: 0
        };
        this.saveSessionData();
    }

    loadSessionData() {
        try {
            const data = sessionStorage.getItem('typingGameStats');
            if (data) {
                this.sessionStats = JSON.parse(data);
            }
        } catch (error) {
            console.warn('Failed to load session stats:', error);
            this.sessionStats = {
                games: [],
                totalGames: 0,
                totalTime: 0,
                totalWords: 0,
                totalCharacters: 0,
                totalErrors: 0
            };
        }
    }

    saveSessionData() {
        try {
            sessionStorage.setItem('typingGameStats', JSON.stringify(this.sessionStats));
        } catch (error) {
            console.warn('Failed to save session stats:', error);
        }
    }

    getSessionSummary() {
        const stats = this.getAllStats();
        return {
            gamesThisSession: stats.totalGames,
            averageWPMThisSession: stats.averageWPM,
            bestWPMThisSession: stats.bestWPM,
            totalTimeThisSession: Math.round(stats.totalTime / 60000), // in minutes
            improvementThisSession: this.calculateSessionImprovement()
        };
    }

    calculateSessionImprovement() {
        const games = this.sessionStats.games;
        if (games.length < 2) return 0;

        const firstGame = games[0];
        const lastGame = games[games.length - 1];
        
        return lastGame.stats.wpm - firstGame.stats.wpm;
    }
}

// Export for use in other files
window.StatsManager = StatsManager;