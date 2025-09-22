/**
 * Click-It-Goin: Prestige System
 * Manages prestige mechanics and permanent upgrades
 */

class PrestigeManager {
    constructor() {
        this.prestigeUpgrades = {
            'prestige_click_power': {
                name: 'Click Power',
                description: 'Increases click power by 10% per level',
                baseCost: 1,
                costMultiplier: 2,
                maxLevel: 100,
                effect: 0.1,
                icon: '💪'
            },
            'prestige_building_efficiency': {
                name: 'Building Efficiency',
                description: 'Increases all building efficiency by 5% per level',
                baseCost: 1,
                costMultiplier: 2,
                maxLevel: 100,
                effect: 0.05,
                icon: '🏗️'
            },
            'prestige_points_per_second': {
                name: 'Points Per Second',
                description: 'Increases points per second by 2% per level',
                baseCost: 1,
                costMultiplier: 2,
                maxLevel: 100,
                effect: 0.02,
                icon: '⚡'
            },
            'prestige_luck': {
                name: 'Luck',
                description: 'Increases chance of bonus points by 1% per level',
                baseCost: 2,
                costMultiplier: 3,
                maxLevel: 50,
                effect: 0.01,
                icon: '🍀'
            },
            'prestige_golden_cookie': {
                name: 'Golden Cookie',
                description: 'Increases golden cookie spawn rate by 5% per level',
                baseCost: 5,
                costMultiplier: 4,
                maxLevel: 20,
                effect: 0.05,
                icon: '🍪'
            },
            'prestige_prestige_points': {
                name: 'Prestige Points',
                description: 'Increases prestige points gained by 10% per level',
                baseCost: 10,
                costMultiplier: 5,
                maxLevel: 10,
                effect: 0.1,
                icon: '✨'
            }
        };

        this.init();
    }

    /**
     * Initialize prestige system
     */
    init() {
        this.updateDisplay();
        console.log('✨ Prestige system initialized');
    }

    /**
     * Calculate prestige points gained from reset
     */
    calculatePrestigePoints() {
        if (!window.game) return 0;
        
        const gameState = window.game.getGameState();
        const totalPoints = gameState.totalPoints || 0;
        
        // Base formula: sqrt(totalPoints / 1000000)
        const basePoints = Math.sqrt(totalPoints / 1000000);
        
        // Apply prestige points bonus
        const prestigePointsBonus = this.getPrestigeUpgradeLevel('prestige_prestige_points');
        const bonusMultiplier = 1 + (prestigePointsBonus * 0.1);
        
        return Math.floor(basePoints * bonusMultiplier);
    }

    /**
     * Check if player can prestige
     */
    canPrestige() {
        if (!window.game) return false;
        
        const gameState = window.game.getGameState();
        const totalPoints = gameState.totalPoints || 0;
        
        // Need at least 1 million total points to prestige
        return totalPoints >= 1000000;
    }

    /**
     * Perform prestige reset
     */
    prestige() {
        if (!this.canPrestige() || !window.game) return false;
        
        const gameState = window.game.getGameState();
        const prestigePointsGained = this.calculatePrestigePoints();
        
        // Add prestige points
        gameState.prestigePoints += prestigePointsGained;
        gameState.prestigeLevel += 1;
        
        // Reset game state
        gameState.points = 0;
        gameState.totalPoints = 0;
        gameState.pointsPerClick = 1;
        gameState.pointsPerSecond = 0;
        gameState.totalClicks = 0;
        gameState.buildings = {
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
        };
        gameState.upgrades = [];
        gameState.achievements = [];
        
        // Apply prestige bonuses
        this.applyPrestigeBonuses(gameState);
        
        // Update game state
        window.game.updateGameState(gameState);
        
        // Show prestige notification
        this.showPrestigeNotification(prestigePointsGained);
        
        // Update displays
        this.updateDisplay();
        if (window.buildingsManager) window.buildingsManager.updateDisplay();
        if (window.upgradesManager) window.upgradesManager.updateDisplay();
        if (window.achievementsManager) window.achievementsManager.updateDisplay();
        
        console.log(`✨ Prestiged! Gained ${prestigePointsGained} prestige points`);
        return true;
    }

    /**
     * Apply prestige bonuses to game state
     */
    applyPrestigeBonuses(gameState) {
        // Apply click power bonus
        const clickPowerLevel = this.getPrestigeUpgradeLevel('prestige_click_power');
        if (clickPowerLevel > 0) {
            gameState.pointsPerClick *= (1 + clickPowerLevel * 0.1);
        }
        
        // Apply building efficiency bonus
        const buildingEfficiencyLevel = this.getPrestigeUpgradeLevel('prestige_building_efficiency');
        if (buildingEfficiencyLevel > 0) {
            // This will be applied in buildings manager
            gameState.prestigeBuildingEfficiency = 1 + buildingEfficiencyLevel * 0.05;
        }
        
        // Apply points per second bonus
        const pointsPerSecondLevel = this.getPrestigeUpgradeLevel('prestige_points_per_second');
        if (pointsPerSecondLevel > 0) {
            gameState.prestigePointsPerSecond = 1 + pointsPerSecondLevel * 0.02;
        }
        
        // Apply luck bonus
        const luckLevel = this.getPrestigeUpgradeLevel('prestige_luck');
        if (luckLevel > 0) {
            gameState.prestigeLuck = luckLevel * 0.01;
        }
        
        // Apply golden cookie bonus
        const goldenCookieLevel = this.getPrestigeUpgradeLevel('prestige_golden_cookie');
        if (goldenCookieLevel > 0) {
            gameState.prestigeGoldenCookie = 1 + goldenCookieLevel * 0.05;
        }
    }

    /**
     * Get prestige upgrade level
     */
    getPrestigeUpgradeLevel(upgradeId) {
        if (!window.game) return 0;
        
        const gameState = window.game.getGameState();
        return gameState.prestigeUpgrades ? (gameState.prestigeUpgrades[upgradeId] || 0) : 0;
    }

    /**
     * Purchase prestige upgrade
     */
    purchasePrestigeUpgrade(upgradeId) {
        if (!window.game) return false;
        
        const upgrade = this.prestigeUpgrades[upgradeId];
        if (!upgrade) return false;
        
        const gameState = window.game.getGameState();
        const currentLevel = this.getPrestigeUpgradeLevel(upgradeId);
        
        // Check if max level reached
        if (currentLevel >= upgrade.maxLevel) return false;
        
        // Calculate cost
        const cost = Math.floor(upgrade.baseCost * Math.pow(upgrade.costMultiplier, currentLevel));
        
        // Check if can afford
        if (gameState.prestigePoints < cost) return false;
        
        // Deduct cost
        gameState.prestigePoints -= cost;
        
        // Add level
        if (!gameState.prestigeUpgrades) gameState.prestigeUpgrades = {};
        gameState.prestigeUpgrades[upgradeId] = currentLevel + 1;
        
        // Update game state
        window.game.updateGameState(gameState);
        
        // Update display
        this.updateDisplay();
        
        // Show purchase effect
        this.showPurchaseEffect(upgradeId);
        
        console.log(`✨ Purchased ${upgrade.name} level ${currentLevel + 1} for ${cost} prestige points`);
        return true;
    }

    /**
     * Show purchase effect
     */
    showPurchaseEffect(upgradeId) {
        const upgrade = this.prestigeUpgrades[upgradeId];
        if (!upgrade) return;
        
        // Create floating effect
        const effect = document.createElement('div');
        effect.className = 'purchase-effect';
        effect.innerHTML = `✨ ${upgrade.name} upgraded!`;
        effect.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: linear-gradient(45deg, #9013fe, #ff6b6b);
            color: white;
            padding: 10px 20px;
            border-radius: 25px;
            font-weight: bold;
            font-size: 1.1rem;
            z-index: 1000;
            animation: purchaseFloat 2s ease-out forwards;
            pointer-events: none;
        `;
        
        document.body.appendChild(effect);
        
        // Remove effect after animation
        setTimeout(() => {
            if (effect.parentNode) {
                effect.parentNode.removeChild(effect);
            }
        }, 2000);
    }

    /**
     * Show prestige notification
     */
    showPrestigeNotification(prestigePointsGained) {
        // Create notification
        const notification = document.createElement('div');
        notification.className = 'prestige-notification';
        notification.innerHTML = `
            <div class="prestige-content">
                <div class="prestige-icon">✨</div>
                <div class="prestige-text">
                    <div class="prestige-title">Prestige Complete!</div>
                    <div class="prestige-description">You gained ${prestigePointsGained} prestige points!</div>
                    <div class="prestige-subtitle">Your progress has been reset, but you're stronger than before!</div>
                </div>
            </div>
        `;
        
        notification.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: linear-gradient(45deg, #9013fe, #ff6b6b);
            color: white;
            padding: 30px;
            border-radius: 15px;
            box-shadow: 0 8px 30px rgba(0, 0, 0, 0.5);
            z-index: 1000;
            animation: prestigePulse 3s ease-out;
            max-width: 400px;
            text-align: center;
            border: 3px solid #ffd700;
        `;
        
        // Add CSS animation if not already added
        if (!document.getElementById('prestige-notification-styles')) {
            const style = document.createElement('style');
            style.id = 'prestige-notification-styles';
            style.textContent = `
                @keyframes prestigePulse {
                    0% { transform: translate(-50%, -50%) scale(0.8); opacity: 0; }
                    20% { transform: translate(-50%, -50%) scale(1.1); opacity: 1; }
                    80% { transform: translate(-50%, -50%) scale(1); opacity: 1; }
                    100% { transform: translate(-50%, -50%) scale(1); opacity: 0; }
                }
                .prestige-content {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    gap: 15px;
                }
                .prestige-icon {
                    font-size: 3rem;
                    animation: spin 2s linear infinite;
                }
                .prestige-title {
                    font-size: 1.5rem;
                    font-weight: bold;
                    color: #ffd700;
                }
                .prestige-description {
                    font-size: 1.2rem;
                    font-weight: bold;
                }
                .prestige-subtitle {
                    font-size: 0.9rem;
                    opacity: 0.9;
                }
                @keyframes spin {
                    from { transform: rotate(0deg); }
                    to { transform: rotate(360deg); }
                }
            `;
            document.head.appendChild(style);
        }
        
        document.body.appendChild(notification);
        
        // Remove notification after 5 seconds
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 5000);
    }

    /**
     * Update prestige display
     */
    updateDisplay() {
        const container = document.getElementById('prestige-container');
        if (!container) return;
        
        const gameState = window.game ? window.game.getGameState() : { prestigePoints: 0, prestigeLevel: 0 };
        const canPrestige = this.canPrestige();
        const prestigePointsGained = this.calculatePrestigePoints();
        
        container.innerHTML = `
            <div class="prestige-info">
                <div class="prestige-stats">
                    <div class="prestige-stat">
                        <span class="stat-label">Prestige Points:</span>
                        <span class="stat-value">${this.formatNumber(gameState.prestigePoints)}</span>
                    </div>
                    <div class="prestige-stat">
                        <span class="stat-label">Prestige Level:</span>
                        <span class="stat-value">${gameState.prestigeLevel}</span>
                    </div>
                    <div class="prestige-stat">
                        <span class="stat-label">Next Prestige:</span>
                        <span class="stat-value">${canPrestige ? `+${this.formatNumber(prestigePointsGained)} points` : 'Need 1M total points'}</span>
                    </div>
                </div>
                
                <button id="prestige-button" class="prestige-button ${canPrestige ? '' : 'disabled'}" 
                        ${canPrestige ? '' : 'disabled'}>
                    ${canPrestige ? `Prestige (+${this.formatNumber(prestigePointsGained)} points)` : 'Prestige (Need 1M points)'}
                </button>
                
                <div class="prestige-upgrades">
                    <h3>Prestige Upgrades</h3>
                    <div id="prestige-upgrades-list">
                        ${this.renderPrestigeUpgrades()}
                    </div>
                </div>
            </div>
        `;
        
        // Add event listener for prestige button
        const prestigeButton = document.getElementById('prestige-button');
        if (prestigeButton && canPrestige) {
            prestigeButton.addEventListener('click', () => this.prestige());
        }
        
        // Add event listeners for upgrade buttons
        this.addUpgradeEventListeners();
    }

    /**
     * Render prestige upgrades
     */
    renderPrestigeUpgrades() {
        const gameState = window.game ? window.game.getGameState() : { prestigePoints: 0, prestigeUpgrades: {} };
        
        return Object.entries(this.prestigeUpgrades).map(([upgradeId, upgrade]) => {
            const currentLevel = this.getPrestigeUpgradeLevel(upgradeId);
            const cost = Math.floor(upgrade.baseCost * Math.pow(upgrade.costMultiplier, currentLevel));
            const canAfford = gameState.prestigePoints >= cost;
            const isMaxLevel = currentLevel >= upgrade.maxLevel;
            
            return `
                <div class="prestige-upgrade-item ${canAfford && !isMaxLevel ? '' : 'unavailable'}">
                    <div class="upgrade-info">
                        <div class="upgrade-name">${upgrade.icon} ${upgrade.name}</div>
                        <div class="upgrade-description">${upgrade.description}</div>
                        <div class="upgrade-level">Level: ${currentLevel}/${upgrade.maxLevel}</div>
                    </div>
                    <div class="upgrade-cost">
                        <div>${isMaxLevel ? 'MAX' : this.formatNumber(cost)}</div>
                        <button class="upgrade-button" data-upgrade="${upgradeId}" 
                                ${canAfford && !isMaxLevel ? '' : 'disabled'}>
                            ${isMaxLevel ? 'MAX' : 'Buy'}
                        </button>
                    </div>
                </div>
            `;
        }).join('');
    }

    /**
     * Add event listeners for upgrade buttons
     */
    addUpgradeEventListeners() {
        const upgradeButtons = document.querySelectorAll('.upgrade-button');
        upgradeButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                const upgradeId = e.target.dataset.upgrade;
                this.purchasePrestigeUpgrade(upgradeId);
            });
        });
    }

    /**
     * Format numbers for display
     */
    formatNumber(num) {
        if (num < 1000) return Math.floor(num).toString();
        if (num < 1000000) return (num / 1000).toFixed(1) + 'K';
        if (num < 1000000000) return (num / 1000000).toFixed(1) + 'M';
        if (num < 1000000000000) return (num / 1000000).toFixed(1) + 'B';
        if (num < 1000000000000000) return (num / 1000000000000).toFixed(1) + 'T';
        return (num / 1000000000000000).toFixed(1) + 'Q';
    }

    /**
     * Get prestige upgrade data
     */
    getPrestigeUpgradeData(upgradeId) {
        return this.prestigeUpgrades[upgradeId];
    }

    /**
     * Get all prestige upgrades data
     */
    getAllPrestigeUpgrades() {
        return this.prestigeUpgrades;
    }
}

// Initialize prestige manager when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    window.prestigeManager = new PrestigeManager();
});

// Export for use by other modules
window.PrestigeManager = PrestigeManager;
