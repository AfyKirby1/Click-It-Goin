/**
 * Click-It-Goin: Achievements System
 * Manages achievement unlocking and rewards
 */

class AchievementsManager {
    constructor() {
        this.achievements = {
            // Clicking Achievements
            'first_click': {
                name: 'First Click',
                description: 'Click for the first time',
                icon: '👆',
                requirement: { clicks: 1 },
                reward: { points: 10 },
                unlocked: false
            },
            'clicking_frenzy': {
                name: 'Clicking Frenzy',
                description: 'Click 100 times',
                icon: '🔥',
                requirement: { clicks: 100 },
                reward: { points: 1000 },
                unlocked: false
            },
            'clicking_master': {
                name: 'Clicking Master',
                description: 'Click 1,000 times',
                icon: '⚡',
                requirement: { clicks: 1000 },
                reward: { points: 10000 },
                unlocked: false
            },
            'clicking_legend': {
                name: 'Clicking Legend',
                description: 'Click 10,000 times',
                icon: '👑',
                requirement: { clicks: 10000 },
                reward: { points: 100000 },
                unlocked: false
            },
            'clicking_god': {
                name: 'Clicking God',
                description: 'Click 100,000 times',
                icon: '🌟',
                requirement: { clicks: 100000 },
                reward: { points: 1000000 },
                unlocked: false
            },

            // Points Achievements
            'first_points': {
                name: 'First Points',
                description: 'Earn your first 100 points',
                icon: '💰',
                requirement: { totalPoints: 100 },
                reward: { points: 50 },
                unlocked: false
            },
            'point_collector': {
                name: 'Point Collector',
                description: 'Earn 1,000 total points',
                icon: '💎',
                requirement: { totalPoints: 1000 },
                reward: { points: 500 },
                unlocked: false
            },
            'point_hoarder': {
                name: 'Point Hoarder',
                description: 'Earn 10,000 total points',
                icon: '🏆',
                requirement: { totalPoints: 10000 },
                reward: { points: 5000 },
                unlocked: false
            },
            'point_millionaire': {
                name: 'Point Millionaire',
                description: 'Earn 1,000,000 total points',
                icon: '💸',
                requirement: { totalPoints: 1000000 },
                reward: { points: 500000 },
                unlocked: false
            },
            'point_billionaire': {
                name: 'Point Billionaire',
                description: 'Earn 1,000,000,000 total points',
                icon: '💎',
                requirement: { totalPoints: 1000000000 },
                reward: { points: 500000000 },
                unlocked: false
            },

            // Building Achievements
            'first_building': {
                name: 'First Building',
                description: 'Buy your first building',
                icon: '🏠',
                requirement: { buildings: { any: 1 } },
                reward: { points: 100 },
                unlocked: false
            },
            'cursor_master': {
                name: 'Cursor Master',
                description: 'Own 10 cursors',
                icon: '🖱️',
                requirement: { buildings: { cursor: 10 } },
                reward: { points: 1000 },
                unlocked: false
            },
            'grandma_army': {
                name: 'Grandma Army',
                description: 'Own 25 grandmas',
                icon: '👵',
                requirement: { buildings: { grandma: 25 } },
                reward: { points: 5000 },
                unlocked: false
            },
            'farm_tycoon': {
                name: 'Farm Tycoon',
                description: 'Own 50 farms',
                icon: '🚜',
                requirement: { buildings: { farm: 50 } },
                reward: { points: 25000 },
                unlocked: false
            },
            'mining_magnate': {
                name: 'Mining Magnate',
                description: 'Own 100 mines',
                icon: '⛏️',
                requirement: { buildings: { mine: 100 } },
                reward: { points: 100000 },
                unlocked: false
            },
            'factory_owner': {
                name: 'Factory Owner',
                description: 'Own 200 factories',
                icon: '🏭',
                requirement: { buildings: { factory: 200 } },
                reward: { points: 500000 },
                unlocked: false
            },
            'banking_empire': {
                name: 'Banking Empire',
                description: 'Own 500 banks',
                icon: '🏦',
                requirement: { buildings: { bank: 500 } },
                reward: { points: 2500000 },
                unlocked: false
            },
            'temple_keeper': {
                name: 'Temple Keeper',
                description: 'Own 1000 temples',
                icon: '🏛️',
                requirement: { buildings: { temple: 1000 } },
                reward: { points: 10000000 },
                unlocked: false
            },
            'wizard_apprentice': {
                name: 'Wizard Apprentice',
                description: 'Own 2000 wizard towers',
                icon: '🧙',
                requirement: { buildings: { wizard_tower: 2000 } },
                reward: { points: 50000000 },
                unlocked: false
            },
            'shipping_mogul': {
                name: 'Shipping Mogul',
                description: 'Own 5000 shipments',
                icon: '🚢',
                requirement: { buildings: { shipment: 5000 } },
                reward: { points: 250000000 },
                unlocked: false
            },
            'alchemy_master': {
                name: 'Alchemy Master',
                description: 'Own 10000 alchemy labs',
                icon: '⚗️',
                requirement: { buildings: { alchemy_lab: 10000 } },
                reward: { points: 1000000000 },
                unlocked: false
            },

            // Speed Achievements
            'speed_demon': {
                name: 'Speed Demon',
                description: 'Reach 100 points per second',
                icon: '🏃',
                requirement: { pointsPerSecond: 100 },
                reward: { points: 10000 },
                unlocked: false
            },
            'speed_king': {
                name: 'Speed King',
                description: 'Reach 1,000 points per second',
                icon: '🚀',
                requirement: { pointsPerSecond: 1000 },
                reward: { points: 100000 },
                unlocked: false
            },
            'speed_emperor': {
                name: 'Speed Emperor',
                description: 'Reach 10,000 points per second',
                icon: '⚡',
                requirement: { pointsPerSecond: 10000 },
                reward: { points: 1000000 },
                unlocked: false
            },
            'speed_god': {
                name: 'Speed God',
                description: 'Reach 100,000 points per second',
                icon: '🌟',
                requirement: { pointsPerSecond: 100000 },
                reward: { points: 10000000 },
                unlocked: false
            },

            // Special Achievements
            'upgrade_hunter': {
                name: 'Upgrade Hunter',
                description: 'Buy your first upgrade',
                icon: '⚡',
                requirement: { upgrades: 1 },
                reward: { points: 500 },
                unlocked: false
            },
            'upgrade_collector': {
                name: 'Upgrade Collector',
                description: 'Buy 10 upgrades',
                icon: '🎯',
                requirement: { upgrades: 10 },
                reward: { points: 5000 },
                unlocked: false
            },
            'upgrade_master': {
                name: 'Upgrade Master',
                description: 'Buy 25 upgrades',
                icon: '🏆',
                requirement: { upgrades: 25 },
                reward: { points: 25000 },
                unlocked: false
            },
            'prestige_novice': {
                name: 'Prestige Novice',
                description: 'Prestige for the first time',
                icon: '✨',
                requirement: { prestige: 1 },
                reward: { points: 0, prestigePoints: 1 },
                unlocked: false
            },
            'prestige_expert': {
                name: 'Prestige Expert',
                description: 'Prestige 5 times',
                icon: '🌟',
                requirement: { prestige: 5 },
                reward: { points: 0, prestigePoints: 5 },
                unlocked: false
            },
            'prestige_master': {
                name: 'Prestige Master',
                description: 'Prestige 25 times',
                icon: '👑',
                requirement: { prestige: 25 },
                reward: { points: 0, prestigePoints: 25 },
                unlocked: false
            }
        };

        this.init();
    }

    /**
     * Initialize achievements system
     */
    init() {
        this.loadAchievements();
        this.updateDisplay();
        console.log('🏆 Achievements system initialized');
    }

    /**
     * Load achievements from game state
     */
    loadAchievements() {
        if (!window.game) return;
        
        const gameState = window.game.getGameState();
        if (gameState.achievements) {
            for (const achievementId of gameState.achievements) {
                if (this.achievements[achievementId]) {
                    this.achievements[achievementId].unlocked = true;
                }
            }
        }
    }

    /**
     * Check if achievement requirements are met
     */
    checkAchievementRequirement(achievementId) {
        const achievement = this.achievements[achievementId];
        if (!achievement || achievement.unlocked) return false;
        
        const gameState = window.game ? window.game.getGameState() : {};
        
        // Check clicks requirement
        if (achievement.requirement.clicks) {
            if ((gameState.totalClicks || 0) < achievement.requirement.clicks) return false;
        }
        
        // Check total points requirement
        if (achievement.requirement.totalPoints) {
            if ((gameState.totalPoints || 0) < achievement.requirement.totalPoints) return false;
        }
        
        // Check points per second requirement
        if (achievement.requirement.pointsPerSecond) {
            if ((gameState.pointsPerSecond || 0) < achievement.requirement.pointsPerSecond) return false;
        }
        
        // Check building requirements
        if (achievement.requirement.buildings) {
            for (const [buildingId, requiredCount] of Object.entries(achievement.requirement.buildings)) {
                if (buildingId === 'any') {
                    // Check if any building has the required count
                    const totalBuildings = Object.values(gameState.buildings || {}).reduce((sum, count) => sum + count, 0);
                    if (totalBuildings < requiredCount) return false;
                } else {
                    const currentCount = (gameState.buildings || {})[buildingId] || 0;
                    if (currentCount < requiredCount) return false;
                }
            }
        }
        
        // Check upgrades requirement
        if (achievement.requirement.upgrades) {
            const upgradeCount = (gameState.upgrades || []).length;
            if (upgradeCount < achievement.requirement.upgrades) return false;
        }
        
        // Check prestige requirement
        if (achievement.requirement.prestige) {
            if ((gameState.prestigeLevel || 0) < achievement.requirement.prestige) return false;
        }
        
        return true;
    }

    /**
     * Unlock an achievement
     */
    unlockAchievement(achievementId) {
        const achievement = this.achievements[achievementId];
        if (!achievement || achievement.unlocked) return false;
        
        achievement.unlocked = true;
        
        // Add to game state
        if (window.game) {
            const gameState = window.game.getGameState();
            if (!gameState.achievements) gameState.achievements = [];
            if (!gameState.achievements.includes(achievementId)) {
                gameState.achievements.push(achievementId);
            }
            
            // Apply reward
            if (achievement.reward.points) {
                gameState.points += achievement.reward.points;
                gameState.totalPoints += achievement.reward.points;
            }
            if (achievement.reward.prestigePoints) {
                gameState.prestigePoints += achievement.reward.prestigePoints;
            }
            
            window.game.updateGameState(gameState);
        }
        
        // Show unlock notification
        this.showAchievementUnlock(achievementId);
        
        console.log(`🏆 Achievement unlocked: ${achievement.name}`);
        return true;
    }

    /**
     * Show achievement unlock notification
     */
    showAchievementUnlock(achievementId) {
        const achievement = this.achievements[achievementId];
        if (!achievement) return;
        
        // Create notification
        const notification = document.createElement('div');
        notification.className = 'achievement-notification';
        notification.innerHTML = `
            <div class="achievement-content">
                <div class="achievement-icon">${achievement.icon}</div>
                <div class="achievement-text">
                    <div class="achievement-title">Achievement Unlocked!</div>
                    <div class="achievement-name">${achievement.name}</div>
                    <div class="achievement-description">${achievement.description}</div>
                    ${achievement.reward.points ? `<div class="achievement-reward">+${this.formatNumber(achievement.reward.points)} points</div>` : ''}
                    ${achievement.reward.prestigePoints ? `<div class="achievement-reward">+${achievement.reward.prestigePoints} prestige points</div>` : ''}
                </div>
            </div>
        `;
        
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: linear-gradient(45deg, #ffd700, #ffed4e);
            color: #1a1a2e;
            padding: 15px 20px;
            border-radius: 10px;
            box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
            z-index: 1000;
            animation: slideInRight 0.5s ease-out;
            max-width: 300px;
            border: 2px solid #b8860b;
        `;
        
        // Add CSS animation if not already added
        if (!document.getElementById('achievement-notification-styles')) {
            const style = document.createElement('style');
            style.id = 'achievement-notification-styles';
            style.textContent = `
                @keyframes slideInRight {
                    from { transform: translateX(100%); opacity: 0; }
                    to { transform: translateX(0); opacity: 1; }
                }
                .achievement-content {
                    display: flex;
                    align-items: center;
                    gap: 15px;
                }
                .achievement-icon {
                    font-size: 2rem;
                }
                .achievement-text {
                    flex: 1;
                }
                .achievement-title {
                    font-weight: bold;
                    font-size: 0.9rem;
                    color: #b8860b;
                }
                .achievement-name {
                    font-weight: bold;
                    font-size: 1.1rem;
                    margin: 2px 0;
                }
                .achievement-description {
                    font-size: 0.8rem;
                    color: #666;
                    margin: 2px 0;
                }
                .achievement-reward {
                    font-weight: bold;
                    font-size: 0.9rem;
                    color: #4a90e2;
                    margin: 2px 0;
                }
            `;
            document.head.appendChild(style);
        }
        
        document.body.appendChild(notification);
        
        // Remove notification after 5 seconds
        setTimeout(() => {
            if (notification.parentNode) {
                notification.style.animation = 'slideInRight 0.5s ease-out reverse';
                setTimeout(() => {
                    if (notification.parentNode) {
                        notification.parentNode.removeChild(notification);
                    }
                }, 500);
            }
        }, 5000);
    }

    /**
     * Check all achievements
     */
    checkAchievements() {
        for (const achievementId of Object.keys(this.achievements)) {
            if (this.checkAchievementRequirement(achievementId)) {
                this.unlockAchievement(achievementId);
            }
        }
    }

    /**
     * Update achievements display
     */
    updateDisplay() {
        const container = document.getElementById('achievements-container');
        if (!container) return;
        
        container.innerHTML = '';
        
        // Separate unlocked and locked achievements
        const unlockedAchievements = [];
        const lockedAchievements = [];
        
        for (const [achievementId, achievement] of Object.entries(this.achievements)) {
            if (achievement.unlocked) {
                unlockedAchievements.push([achievementId, achievement]);
            } else {
                lockedAchievements.push([achievementId, achievement]);
            }
        }
        
        // Show unlocked achievements first
        for (const [achievementId, achievement] of unlockedAchievements) {
            const achievementElement = document.createElement('div');
            achievementElement.className = 'achievement-item unlocked';
            achievementElement.innerHTML = `
                <div class="item-info">
                    <div class="item-name">${achievement.icon} ${achievement.name}</div>
                    <div class="item-description">${achievement.description}</div>
                    <div class="item-stats">
                        ${achievement.reward.points ? `Reward: +${this.formatNumber(achievement.reward.points)} points` : ''}
                        ${achievement.reward.prestigePoints ? `Reward: +${achievement.reward.prestigePoints} prestige points` : ''}
                    </div>
                </div>
                <div class="achievement-status">✅</div>
            `;
            container.appendChild(achievementElement);
        }
        
        // Show locked achievements
        for (const [achievementId, achievement] of lockedAchievements) {
            const achievementElement = document.createElement('div');
            achievementElement.className = 'achievement-item';
            achievementElement.innerHTML = `
                <div class="item-info">
                    <div class="item-name">${achievement.icon} ${achievement.name}</div>
                    <div class="item-description">${achievement.description}</div>
                    <div class="item-stats">
                        ${achievement.reward.points ? `Reward: +${this.formatNumber(achievement.reward.points)} points` : ''}
                        ${achievement.reward.prestigePoints ? `Reward: +${achievement.reward.prestigePoints} prestige points` : ''}
                    </div>
                </div>
                <div class="achievement-status">🔒</div>
            `;
            container.appendChild(achievementElement);
        }
        
        // Show progress summary
        const progressElement = document.createElement('div');
        progressElement.className = 'achievement-progress';
        progressElement.innerHTML = `
            <div class="progress-text">
                Achievements: ${unlockedAchievements.length}/${Object.keys(this.achievements).length}
            </div>
        `;
        progressElement.style.cssText = `
            text-align: center;
            padding: 10px;
            background: var(--bg-secondary);
            border-radius: 8px;
            margin-top: 10px;
            font-weight: bold;
            color: var(--text-accent);
        `;
        container.appendChild(progressElement);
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
     * Get achievement data
     */
    getAchievementData(achievementId) {
        return this.achievements[achievementId];
    }

    /**
     * Get all achievements data
     */
    getAllAchievements() {
        return this.achievements;
    }
}

// Initialize achievements manager when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    window.achievementsManager = new AchievementsManager();
});

// Export for use by other modules
window.AchievementsManager = AchievementsManager;
