/**
 * Click-It-Goin: Core Game Logic
 * Main game controller and state management
 */

class ClickItGoinGame {
    constructor() {
        this.gameState = {
            points: 0,
            totalPoints: 0,
            pointsPerClick: 1,
            pointsPerSecond: 0,
            totalClicks: 0,
            buildings: {
                cursor: 0,
                grandma: 0,
                farm: 0,
                mine: 0,
                factory: 0,
                bank: 0,
                temple: 0,
                wizard_tower: 0,
                shipment: 0,
                alchemy_lab: 0
            },
            upgrades: [],
            achievements: [],
            prestigePoints: 0,
            prestigeLevel: 0,
            lastSaveTime: new Date().toISOString()
        };

        this.isInitialized = false;
        this.saveInterval = null;
        this.gameLoop = null;
        
        this.goldenCookie = {
            active: false,
            timer: null,
            element: null
        };
        this.buffs = {
            clickFrenzy: {
                active: false,
                timer: null,
                multiplier: 777,
                duration: 30000
            }
        };

        this.newsTicker = {
            headlines: [
                "Local resident heroically clicks a button. The world watches.",
                "Scientists baffled by sudden surge in point production.",
                "Grandmas on strike, demanding more comfortable rocking chairs.",
                "Point farmers protest: 'We're tired of being paid in points!'",
                "Mine output slightly down due to canary unionizing.",
                "BREAKING NEWS: Local resident clicks a button; more at 11.",
                "Is point inflation a real threat? Experts say 'maybe'.",
                "New study finds clicking may be good for your index finger.",
                "Wizard Tower reports 'minor magical mishap'. Nearby town now floating.",
                "Alchemy Lab accidentally turns lead into more lead. 'A minor setback,' says head alchemist.",
                "Shipments of points delayed due to space pirates.",
                "Temples report record attendance. 'The points compel them,' says priest.",
                "Banks offer new 'point-backed securities'. What could go wrong?",
                "Factories now running on 100% pure ambition (and a little bit of coal)."
            ],
            interval: null
        };

        this.init();
    }

    async init() {
        console.log('🍪 Initializing Click-It-Goin...');
        
        try {
            this.showLoadingScreen();
            await this.loadGame();
            this.initializeUI();
            this.startGameLoop();
            this.startAutoSave();
            this.startGoldenCookieSpawner();
            this.startNewsTicker();
            
            setTimeout(() => {
                this.hideLoadingScreen();
                this.isInitialized = true;
                console.log('✅ Game initialized successfully!');
            }, 1500);
            
        } catch (error) {
            console.error('❌ Failed to initialize game:', error);
            this.hideLoadingScreen();
        }
    }

    showLoadingScreen() {
        const loadingScreen = document.getElementById('loading-screen');
        if (loadingScreen) loadingScreen.classList.remove('hidden');
    }

    hideLoadingScreen() {
        const loadingScreen = document.getElementById('loading-screen');
        if (loadingScreen) loadingScreen.classList.add('hidden');
    }

    initializeUI() {
        const mainClicker = document.getElementById('main-clicker');
        if (mainClicker) mainClicker.addEventListener('click', (e) => this.handleClick(e));
        this.updateDisplay();
    }

    calculateClickPower() {
        let clickPower = this.gameState.pointsPerClick;
        if (this.buffs.clickFrenzy.active) {
            clickPower *= this.buffs.clickFrenzy.multiplier;
        }
        return clickPower;
    }

    handleClick(event) {
        if (!this.isInitialized) return;

        const pointsGained = this.calculateClickPower();
        this.gameState.points += pointsGained;
        this.gameState.totalPoints += pointsGained;
        this.gameState.totalClicks++;

        this.createClickEffect(pointsGained);
        this.createCookieParticleEffect(event);
        this.updateDisplay();
        this.checkAchievements();

        const clicker = document.getElementById('main-clicker');
        if (clicker) {
            clicker.classList.add('click-animation');
            setTimeout(() => clicker.classList.remove('click-animation'), 300);
        }
    }

    createClickEffect(points) {
        const clicker = document.getElementById('main-clicker');
        if (!clicker) return;

        const effect = document.createElement('div');
        effect.className = 'click-effect';
        effect.textContent = `+${this.formatNumber(points)}`;
        effect.style.cssText = `
            position: absolute; top: 50%; left: 50%;
            transform: translate(-50%, -50%); color: #ffd700;
            font-weight: bold; font-size: 1.2rem;
            pointer-events: none; z-index: 10;
            animation: floatUp 1s ease-out forwards;
        `;

        if (!document.getElementById('click-effect-styles')) {
            const style = document.createElement('style');
            style.id = 'click-effect-styles';
            style.textContent = `
                @keyframes floatUp {
                    0% { opacity: 1; transform: translate(-50%, -50%) scale(1); }
                    100% { opacity: 0; transform: translate(-50%, -200%) scale(1.2); }
                }`;
            document.head.appendChild(style);
        }
        clicker.appendChild(effect);
        setTimeout(() => effect.parentNode?.removeChild(effect), 1000);
    }

    createCookieParticleEffect(event) {
        const container = document.getElementById('click-effects');
        if (!container) return;

        const rect = container.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        for (let i = 0; i < 5; i++) {
            const particle = document.createElement('div');
            particle.className = 'cookie-particle';
            particle.textContent = '🍪';

            const endX = (Math.random() - 0.5) * 200;
            const endY = (Math.random() - 0.5) * 200;

            particle.style.setProperty('--end-x', `${endX}px`);
            particle.style.setProperty('--end-y', `${endY}px`);

            particle.style.left = `${x}px`;
            particle.style.top = `${y}px`;

            container.appendChild(particle);

            setTimeout(() => {
                particle.remove();
            }, 1000); // Match animation duration
        }
    }

    startGameLoop() {
        this.gameLoop = setInterval(() => this.updateGame(), 100);
    }

    updateGame() {
        if (!this.isInitialized) return;

        if (this.gameState.pointsPerSecond > 0) {
            const passiveIncome = this.gameState.pointsPerSecond / 10;
            this.gameState.points += passiveIncome;
            this.gameState.totalPoints += passiveIncome;
        }
        this.updateDisplay();
    }

    updateDisplay() {
        this.updatePointsDisplay();
        this.updateStatsDisplay();
        this.updateBuildingsDisplay();
        this.updateUpgradesDisplay();
        this.updateAchievementsDisplay();
        this.updatePrestigeDisplay();
    }

    updatePointsDisplay() {
        const pointsDisplay = document.getElementById('points-display');
        if (pointsDisplay) pointsDisplay.textContent = this.formatNumber(this.gameState.points);
    }

    updateStatsDisplay() {
        const pointsPerClick = document.getElementById('points-per-click');
        const pointsPerSecond = document.getElementById('points-per-second');
        const prestigeLevel = document.getElementById('prestige-level');
        const clickPower = document.getElementById('click-power-display');
        const totalClicks = document.getElementById('total-clicks-display');

        if (pointsPerClick) pointsPerClick.textContent = this.formatNumber(this.calculateClickPower());
        if (pointsPerSecond) pointsPerSecond.textContent = this.formatNumber(this.gameState.pointsPerSecond);
        if (prestigeLevel) prestigeLevel.textContent = this.gameState.prestigeLevel;
        if (clickPower) clickPower.textContent = this.formatNumber(this.calculateClickPower());
        if (totalClicks) totalClicks.textContent = this.formatNumber(this.gameState.totalClicks);
    }

    updateBuildingsDisplay() { if (window.buildingsManager) window.buildingsManager.updateDisplay(); }
    updateUpgradesDisplay() { if (window.upgradesManager) window.upgradesManager.updateDisplay(); }
    updateAchievementsDisplay() { if (window.achievementsManager) window.achievementsManager.updateDisplay(); }
    updatePrestigeDisplay() { if (window.prestigeManager) window.prestigeManager.updateDisplay(); }
    checkAchievements() { if (window.achievementsManager) window.achievementsManager.checkAchievements(); }

    formatNumber(num) {
        if (num < 1000) return Math.floor(num).toString();
        const suffixes = ["", "K", "M", "B", "T", "Q"];
        const i = Math.floor(Math.log10(num) / 3);
        return (num / Math.pow(1000, i)).toFixed(1) + suffixes[i];
    }

    startGoldenCookieSpawner() {
        setInterval(() => {
            if (!this.goldenCookie.active && Math.random() < 0.15) {
                this.spawnGoldenCookie();
            }
        }, 30000);
    }

    spawnGoldenCookie() {
        this.goldenCookie.active = true;
        const container = document.getElementById('golden-cookie-container');
        if (!container) return;

        const cookie = document.createElement('div');
        cookie.className = 'golden-cookie';
        cookie.textContent = '🍪';
        
        const containerRect = container.getBoundingClientRect();
        const x = Math.random() * (containerRect.width - 80);
        const y = Math.random() * (containerRect.height - 80);
        cookie.style.left = `${x}px`;
        cookie.style.top = `${y}px`;

        cookie.addEventListener('click', () => this.handleGoldenCookieClick());
        
        this.goldenCookie.element = cookie;
        container.appendChild(cookie);

        this.goldenCookie.timer = setTimeout(() => this.despawnGoldenCookie(), 15000);
    }

    despawnGoldenCookie() {
        if (!this.goldenCookie.active) return;
        if (this.goldenCookie.element && this.goldenCookie.element.parentNode) {
            this.goldenCookie.element.parentNode.removeChild(this.goldenCookie.element);
        }
        clearTimeout(this.goldenCookie.timer);
        this.goldenCookie.active = false;
        this.goldenCookie.element = null;
    }

    handleGoldenCookieClick() {
        if (!this.goldenCookie.active) return;
        this.despawnGoldenCookie();
        this.activateClickFrenzy();
    }

    activateClickFrenzy() {
        if (this.buffs.clickFrenzy.active) {
            clearTimeout(this.buffs.clickFrenzy.timer);
        }
        this.buffs.clickFrenzy.active = true;
        this.displayBuff('Click Frenzy!', this.buffs.clickFrenzy.duration);
        this.buffs.clickFrenzy.timer = setTimeout(() => this.deactivateClickFrenzy(), this.buffs.clickFrenzy.duration);
    }

    deactivateClickFrenzy() {
        this.buffs.clickFrenzy.active = false;
    }

    displayBuff(message, duration) {
        const container = document.getElementById('buff-container');
        if (!container) return;

        const buffElement = document.createElement('div');
        buffElement.className = 'buff-display';
        
        let secondsLeft = duration / 1000;
        buffElement.textContent = `${message} (${secondsLeft}s)`;

        const interval = setInterval(() => {
            secondsLeft--;
            if (secondsLeft > 0) {
                buffElement.textContent = `${message} (${secondsLeft}s)`;
            } else {
                clearInterval(interval);
                if(buffElement.parentNode) {
                    buffElement.parentNode.removeChild(buffElement);
                }
            }
        }, 1000);

        container.appendChild(buffElement);
    }

    startNewsTicker() {
        this.updateNewsTicker();
        this.newsTicker.interval = setInterval(() => this.updateNewsTicker(), 20000);
    }

    updateNewsTicker() {
        const tickerElement = document.getElementById('news-ticker-content');
        if (!tickerElement) return;

        const headline = this.newsTicker.headlines[Math.floor(Math.random() * this.newsTicker.headlines.length)];
        tickerElement.textContent = headline;
    }

    startAutoSave() {
        this.saveInterval = setInterval(() => this.saveGame(), 30000);
    }

    async saveGame() {
        try {
            const response = await fetch('/api/save', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ user_id: 'default', game_data: this.gameState })
            });
            if (response.ok) {
                this.updateSaveStatus('Game saved!');
                this.gameState.lastSaveTime = new Date().toISOString();
            } else {
                this.updateSaveStatus('Save failed!');
            }
        } catch (error) {
            console.error('Save error:', error);
            this.updateSaveStatus('Save error!');
        }
    }

    async loadGame() {
        try {
            const response = await fetch('/api/load?user_id=default');
            if (response.ok) {
                const data = await response.json();
                if (data.game_data) {
                    this.gameState = { ...this.gameState, ...data.game_data };
                    console.log('✅ Game loaded successfully');
                }
            }
        } catch (error) {
            console.error('Load error:', error);
            console.log('🆕 Starting new game');
        }
    }

    updateSaveStatus(message) {
        const saveStatus = document.getElementById('save-status');
        if (saveStatus) {
            saveStatus.textContent = message;
            setTimeout(() => { saveStatus.textContent = 'Ready to click!'; }, 3000);
        }
    }

    getGameState() {
        return this.gameState;
    }

    updateGameState(updates) {
        this.gameState = { ...this.gameState, ...updates };
    }

    cleanup() {
        if (this.saveInterval) clearInterval(this.saveInterval);
        if (this.gameLoop) clearInterval(this.gameLoop);
        if (this.newsTicker.interval) clearInterval(this.newsTicker.interval);
        this.saveGame();
    }
}

document.addEventListener('DOMContentLoaded', () => {
    window.game = new ClickItGoinGame();
    window.addEventListener('beforeunload', () => {
        if (window.game) window.game.cleanup();
    });
});

window.ClickItGoinGame = ClickItGoinGame;
