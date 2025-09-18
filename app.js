// Main Application Controller - Initializes and coordinates all components
class TypingGame {
    constructor() {
        this.version = '1.0.0';
        this.uiController = null;
        this.gameEngine = null;
        this.statsManager = null;
        this.audioManager = null;
        
        this.init();
    }

    init() {
        // Wait for DOM to be fully loaded
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => {
                this.initialize();
            });
        } else {
            this.initialize();
        }
    }

    initialize() {
        try {
            // Initialize all components
            this.statsManager = new StatsManager();
            this.audioManager = new AudioManager();
            this.gameEngine = new GameEngine();
            this.uiController = new UIController();

            // Set up global error handling
            this.setupErrorHandling();

            // Set up performance monitoring
            this.setupPerformanceMonitoring();

            // Display welcome message
            this.showWelcomeMessage();

            console.log('🎮 711typer initialized successfully');
            
        } catch (error) {
            console.error('Failed to initialize 711typer:', error);
            this.handleInitializationError(error);
        }
    }

    setupErrorHandling() {
        // Global error handler
        window.addEventListener('error', (event) => {
            console.error('Global error:', event.error);
            this.handleError(event.error);
        });

        // Unhandled promise rejection handler
        window.addEventListener('unhandledrejection', (event) => {
            console.error('Unhandled promise rejection:', event.reason);
            this.handleError(event.reason);
        });
    }

    setupPerformanceMonitoring() {
        // Monitor performance metrics
        if ('performance' in window) {
            // Log initial load time
            window.addEventListener('load', () => {
                const loadTime = performance.now();
                console.log(`📊 Initial load time: ${loadTime.toFixed(2)}ms`);
            });

            // Monitor memory usage periodically (if available)
            if ('memory' in performance) {
                setInterval(() => {
                    const memory = performance.memory;
                    if (memory.usedJSHeapSize > memory.jsHeapSizeLimit * 0.9) {
                        console.warn('⚠️ High memory usage detected');
                    }
                }, 30000); // Check every 30 seconds
            }
        }
    }

    showWelcomeMessage() {
        // Show a subtle welcome indication
        const logo = document.querySelector('.logo');
        if (logo) {
            logo.style.opacity = '0';
            logo.style.transform = 'translateY(-10px)';
            
            setTimeout(() => {
                logo.style.transition = 'all 0.5s ease-out';
                logo.style.opacity = '1';
                logo.style.transform = 'translateY(0)';
            }, 100);
        }
    }

    handleError(error) {
        // Log error details
        console.error('Application error:', {
            message: error.message,
            stack: error.stack,
            timestamp: new Date().toISOString(),
            userAgent: navigator.userAgent,
            url: window.location.href
        });

        // Show user-friendly error message if UI is available
        if (this.uiController) {
            this.showErrorMessage('Something went wrong. Please refresh the page to continue.');
        }
    }

    handleInitializationError(error) {
        // Show critical error message
        const app = document.getElementById('app');
        if (app) {
            app.innerHTML = `
                <div style="
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    justify-content: center;
                    height: 100vh;
                    text-align: center;
                    padding: 2rem;
                    font-family: system-ui, sans-serif;
                ">
                    <h1 style="color: #ef4444; margin-bottom: 1rem;">
                        Failed to Load 711typer
                    </h1>
                    <p style="color: #64748b; margin-bottom: 2rem; max-width: 500px;">
                        We're sorry, but the typing game failed to initialize. 
                        This might be due to browser compatibility issues or network problems.
                    </p>
                    <button 
                        onclick="window.location.reload()"
                        style="
                            background: #3b82f6;
                            color: white;
                            border: none;
                            padding: 0.75rem 1.5rem;
                            border-radius: 0.5rem;
                            font-size: 1rem;
                            cursor: pointer;
                        "
                    >
                        Reload Page
                    </button>
                    <details style="margin-top: 2rem; max-width: 500px;">
                        <summary style="color: #64748b; cursor: pointer;">
                            Technical Details
                        </summary>
                        <pre style="
                            background: #f1f5f9;
                            padding: 1rem;
                            border-radius: 0.5rem;
                            font-size: 0.75rem;
                            text-align: left;
                            overflow-x: auto;
                            margin-top: 1rem;
                        ">${error.stack}</pre>
                    </details>
                </div>
            `;
        }
    }

    showErrorMessage(message) {
        // Create and show error notification
        const errorDiv = document.createElement('div');
        errorDiv.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: #fee2e2;
            color: #dc2626;
            padding: 1rem;
            border-radius: 0.5rem;
            border: 1px solid #fecaca;
            max-width: 400px;
            z-index: 10000;
            box-shadow: 0 10px 15px -3px rgb(0 0 0 / 0.1);
        `;
        errorDiv.textContent = message;
        
        document.body.appendChild(errorDiv);
        
        // Auto-remove after 5 seconds
        setTimeout(() => {
            if (errorDiv.parentNode) {
                errorDiv.parentNode.removeChild(errorDiv);
            }
        }, 5000);
    }

    // Public API methods for external integration
    getStats() {
        return this.statsManager ? this.statsManager.getAllStats() : null;
    }

    exportData() {
        if (!this.statsManager) return null;
        return this.statsManager.exportStats();
    }

    clearData() {
        if (this.statsManager) {
            this.statsManager.clearStats();
            console.log('📊 All game data cleared');
        }
    }

    // Accessibility helpers
    enableHighContrastMode() {
        document.documentElement.setAttribute('data-theme', 'high-contrast');
        if (this.audioManager) {
            this.audioManager.enableHighContrastSounds();
        }
    }

    enableReducedMotion() {
        document.documentElement.style.setProperty('--transition', 'none');
        if (this.audioManager) {
            this.audioManager.enableReducedSounds();
        }
    }

    // Development helpers
    getDebugInfo() {
        return {
            version: this.version,
            performance: {
                loadTime: performance.now(),
                memory: 'memory' in performance ? performance.memory : 'Not available'
            },
            components: {
                uiController: !!this.uiController,
                gameEngine: !!this.gameEngine,
                statsManager: !!this.statsManager,
                audioManager: !!this.audioManager
            },
            browser: {
                userAgent: navigator.userAgent,
                language: navigator.language,
                online: navigator.onLine
            }
        };
    }

    // Lifecycle methods
    pause() {
        if (this.gameEngine && this.gameEngine.isPlaying) {
            this.gameEngine.pauseGame();
        }
    }

    resume() {
        if (this.gameEngine && this.gameEngine.isPaused) {
            this.gameEngine.resumeGame();
        }
    }

    destroy() {
        // Clean up resources
        if (this.uiController && this.uiController.gameInterval) {
            clearInterval(this.uiController.gameInterval);
        }
        
        // Clear any stored data if needed
        console.log('🎮 711typer destroyed');
    }
}

// Initialize the game when script loads
const typingGame = new TypingGame();

// Make game instance globally available for debugging
window.TypingGame = typingGame;

// Handle page visibility changes
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        typingGame.pause();
    }
});

// Handle page unload
window.addEventListener('beforeunload', () => {
    typingGame.destroy();
});

console.log('🎮 711typer loaded successfully!');