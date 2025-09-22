/**
 * Click-It-Goin: Upgrades System
 * Manages upgrade purchases and effects
 */

class UpgradesManager {
    constructor() {
        this.upgrades = {
            // Click Power Upgrades
            'click_power_1': {
                name: 'Reinforced Cursor',
                description: 'Doubles your clicking power',
                cost: 100,
                type: 'click_power',
                effect: 2,
                requirement: { buildings: { cursor: 1 } },
                icon: '💪'
            },
            'click_power_2': {
                name: 'Carpal Tunnel Prevention Cream',
                description: 'Triples your clicking power',
                cost: 500,
                type: 'click_power',
                effect: 3,
                requirement: { buildings: { cursor: 1 }, upgrades: ['click_power_1'] },
                icon: '🧴'
            },
            'click_power_3': {
                name: 'Ambidextrous',
                description: 'Quadruples your clicking power',
                cost: 10000,
                type: 'click_power',
                effect: 4,
                requirement: { buildings: { cursor: 10 }, upgrades: ['click_power_2'] },
                icon: '🤲'
            },
            'click_power_4': {
                name: 'Thousand Fingers',
                description: 'Makes every cursor 10% more effective',
                cost: 100000,
                type: 'click_power',
                effect: 1.1,
                requirement: { buildings: { cursor: 25 }, upgrades: ['click_power_3'] },
                icon: '👆'
            },

            // Building Efficiency Upgrades
            'grandma_efficiency_1': {
                name: 'Forwards from Grandma',
                description: 'Grandmas are twice as efficient',
                cost: 1000,
                type: 'building_efficiency',
                effect: 2,
                target: 'grandma',
                requirement: { buildings: { grandma: 1 } },
                icon: '📧'
            },
            'farm_efficiency_1': {
                name: 'Cheap Hoes',
                description: 'Farms are twice as efficient',
                cost: 11000,
                type: 'building_efficiency',
                effect: 2,
                target: 'farm',
                requirement: { buildings: { farm: 1 } },
                icon: '🪓'
            },
            'mine_efficiency_1': {
                name: 'Fertilizer',
                description: 'Mines are twice as efficient',
                cost: 120000,
                type: 'building_efficiency',
                effect: 2,
                target: 'mine',
                requirement: { buildings: { mine: 1 } },
                icon: '💎'
            },
            'factory_efficiency_1': {
                name: 'Child Labor',
                description: 'Factories are twice as efficient',
                cost: 1300000,
                type: 'building_efficiency',
                effect: 2,
                target: 'factory',
                requirement: { buildings: { factory: 1 } },
                icon: '👶'
            },

            // Global Efficiency Upgrades
            'global_efficiency_1': {
                name: 'Starter Kit',
                description: 'All buildings are 10% more efficient',
                cost: 50000,
                type: 'global_efficiency',
                effect: 1.1,
                requirement: { buildings: { cursor: 5, grandma: 5 } },
                icon: '📦'
            },
            'global_efficiency_2': {
                name: 'Steel Plated Rolling Pins',
                description: 'All buildings are 20% more efficient',
                cost: 500000,
                type: 'global_efficiency',
                effect: 1.2,
                requirement: { buildings: { farm: 5, mine: 5 }, upgrades: ['global_efficiency_1'] },
                icon: '🥖'
            },
            'global_efficiency_3': {
                name: 'Lubricated Levers',
                description: 'All buildings are 30% more efficient',
                cost: 5000000,
                type: 'global_efficiency',
                effect: 1.3,
                requirement: { buildings: { factory: 5, bank: 5 }, upgrades: ['global_efficiency_2'] },
                icon: '⚙️'
            },

            // Special Upgrades
            'lucky_digit': {
                name: 'Lucky Digit',
                description: 'Gain 1% of your points per second per click',
                cost: 777777,
                type: 'special',
                effect: 0.01,
                requirement: { buildings: { temple: 1 } },
                icon: '🍀'
            },
            'serendipity': {
                name: 'Serendipity',
                description: 'Gain 1% of your points per second per click',
                cost: 7777777,
                type: 'special',
                effect: 0.01,
                requirement: { buildings: { wizard_tower: 1 }, upgrades: ['lucky_digit'] },
                icon: '✨'
            },
            'get_lucky': {
                name: 'Get Lucky',
                description: 'Gain 1% of your points per second per click',
                cost: 77777777,
                type: 'special',
                effect: 0.01,
                requirement: { buildings: { shipment: 1 }, upgrades: ['serendipity'] },
                icon: '🎰'
            }
        };

        this.init();
    }

    /**
     * Initialize upgrades system
     */
    init() {
        this.updateDisplay();
        console.log('⚡ Upgrades system initialized');
    }

    /**
     * Check if upgrade requirements are met
     */
    checkRequirements(upgradeId) {
        const upgrade = this.upgrades[upgradeId];
        if (!upgrade || !upgrade.requirement) return true;
        
        const gameState = window.game ? window.game.getGameState() : { buildings: {}, upgrades: [] };
        
        // Check building requirements
        if (upgrade.requirement.buildings) {
            for (const [buildingId, requiredCount] of Object.entries(upgrade.requirement.buildings)) {
                const currentCount = gameState.buildings[buildingId] || 0;
                if (currentCount < requiredCount) return false;
            }
        }
        
        // Check upgrade requirements
        if (upgrade.requirement.upgrades) {
            for (const requiredUpgrade of upgrade.requirement.upgrades) {
                if (!gameState.upgrades.includes(requiredUpgrade)) return false;
            }
        }
        
        return true;
    }

    /**
     * Check if upgrade is already purchased
     */
    isPurchased(upgradeId) {
        if (!window.game) return false;
        const gameState = window.game.getGameState();
        return gameState.upgrades.includes(upgradeId);
    }

    /**
     * Check if upgrade can be afforded
     */
    canAfford(upgradeId) {
        if (!window.game) return false;
        const gameState = window.game.getGameState();
        const upgrade = this.upgrades[upgradeId];
        return gameState.points >= upgrade.cost;
    }

    /**
     * Purchase an upgrade
     */
    purchaseUpgrade(upgradeId) {
        if (!window.game) return false;
        
        const upgrade = this.upgrades[upgradeId];
        if (!upgrade) return false;
        
        const gameState = window.game.getGameState();
        
        // Check if already purchased
        if (this.isPurchased(upgradeId)) return false;
        
        // Check requirements
        if (!this.checkRequirements(upgradeId)) return false;
        
        // Check affordability
        if (!this.canAfford(upgradeId)) return false;
        
        // Deduct cost
        gameState.points -= upgrade.cost;
        
        // Add upgrade
        gameState.upgrades.push(upgradeId);
        
        // Apply upgrade effect
        this.applyUpgradeEffect(upgradeId);
        
        // Update game state
        window.game.updateGameState(gameState);
        
        // Update display
        this.updateDisplay();
        
        // Show purchase effect
        this.showPurchaseEffect(upgradeId);
        
        console.log(`✅ Purchased ${upgrade.name} for ${upgrade.cost} points`);
        return true;
    }

    /**
     * Apply upgrade effect
     */
    applyUpgradeEffect(upgradeId) {
        const upgrade = this.upgrades[upgradeId];
        if (!upgrade || !window.game) return;
        
        const gameState = window.game.getGameState();
        
        switch (upgrade.type) {
            case 'click_power':
                gameState.pointsPerClick *= upgrade.effect;
                break;
            case 'building_efficiency':
                // This will be handled by buildings manager
                break;
            case 'global_efficiency':
                // This will be handled by buildings manager
                break;
            case 'special':
                // Special effects are handled in the click handler
                break;
        }
        
        window.game.updateGameState(gameState);
    }

    /**
     * Get click power multiplier from upgrades
     */
    getClickPowerMultiplier() {
        if (!window.game) return 1;
        
        const gameState = window.game.getGameState();
        let multiplier = 1;
        
        for (const upgradeId of gameState.upgrades) {
            const upgrade = this.upgrades[upgradeId];
            if (upgrade && upgrade.type === 'click_power') {
                multiplier *= upgrade.effect;
            }
        }
        
        return multiplier;
    }

    /**
     * Get building efficiency multiplier
     */
    getBuildingEfficiencyMultiplier(buildingId) {
        if (!window.game) return 1;
        
        const gameState = window.game.getGameState();
        let multiplier = 1;
        
        for (const upgradeId of gameState.upgrades) {
            const upgrade = this.upgrades[upgradeId];
            if (upgrade && upgrade.type === 'building_efficiency' && upgrade.target === buildingId) {
                multiplier *= upgrade.effect;
            }
        }
        
        return multiplier;
    }

    /**
     * Get global efficiency multiplier
     */
    getGlobalEfficiencyMultiplier() {
        if (!window.game) return 1;
        
        const gameState = window.game.getGameState();
        let multiplier = 1;
        
        for (const upgradeId of gameState.upgrades) {
            const upgrade = this.upgrades[upgradeId];
            if (upgrade && upgrade.type === 'global_efficiency') {
                multiplier *= upgrade.effect;
            }
        }
        
        return multiplier;
    }

    /**
     * Get special click bonus
     */
    getSpecialClickBonus() {
        if (!window.game) return 0;
        
        const gameState = window.game.getGameState();
        let bonus = 0;
        
        for (const upgradeId of gameState.upgrades) {
            const upgrade = this.upgrades[upgradeId];
            if (upgrade && upgrade.type === 'special') {
                bonus += gameState.pointsPerSecond * upgrade.effect;
            }
        }
        
        return bonus;
    }

    /**
     * Show purchase effect
     */
    showPurchaseEffect(upgradeId) {
        const upgrade = this.upgrades[upgradeId];
        if (!upgrade) return;
        
        // Create floating effect
        const effect = document.createElement('div');
        effect.className = 'purchase-effect';
        effect.innerHTML = `⚡ ${upgrade.name} purchased!`;
        effect.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: linear-gradient(45deg, #4a90e2, #7ed321);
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
     * Update upgrades display
     */
    updateDisplay() {
        const container = document.getElementById('upgrades-container');
        if (!container) return;
        
        const gameState = window.game ? window.game.getGameState() : { points: 0, upgrades: [] };
        container.innerHTML = '';
        
        // Filter available upgrades
        const availableUpgrades = Object.entries(this.upgrades).filter(([upgradeId, upgrade]) => {
            return !this.isPurchased(upgradeId) && this.checkRequirements(upgradeId);
        });
        
        // Sort by cost
        availableUpgrades.sort((a, b) => a[1].cost - b[1].cost);
        
        for (const [upgradeId, upgrade] of availableUpgrades) {
            const canAfford = this.canAfford(upgradeId);
            
            const upgradeElement = document.createElement('div');
            upgradeElement.className = `upgrade-item ${canAfford ? '' : 'unavailable'}`;
            upgradeElement.innerHTML = `
                <div class="item-info">
                    <div class="item-name">${upgrade.icon} ${upgrade.name}</div>
                    <div class="item-description">${upgrade.description}</div>
                    <div class="item-stats">
                        ${upgrade.type === 'click_power' ? `Click Power: ${upgrade.effect}x` : ''}
                        ${upgrade.type === 'building_efficiency' ? `Building Efficiency: ${upgrade.effect}x` : ''}
                        ${upgrade.type === 'global_efficiency' ? `Global Efficiency: ${upgrade.effect}x` : ''}
                        ${upgrade.type === 'special' ? `Special Effect: ${upgrade.effect * 100}%` : ''}
                    </div>
                </div>
                <div class="item-cost">
                    <div>${this.formatNumber(upgrade.cost)}</div>
                </div>
            `;
            
            if (canAfford) {
                upgradeElement.addEventListener('click', () => this.purchaseUpgrade(upgradeId));
            }
            
            container.appendChild(upgradeElement);
        }
        
        // Show message if no upgrades available
        if (availableUpgrades.length === 0) {
            const messageElement = document.createElement('div');
            messageElement.className = 'text-center text-secondary';
            messageElement.innerHTML = 'No upgrades available<br>Buy more buildings to unlock upgrades!';
            container.appendChild(messageElement);
        }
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
     * Get upgrade data
     */
    getUpgradeData(upgradeId) {
        return this.upgrades[upgradeId];
    }

    /**
     * Get all upgrades data
     */
    getAllUpgrades() {
        return this.upgrades;
    }
}

// Initialize upgrades manager when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    window.upgradesManager = new UpgradesManager();
});

// Export for use by other modules
window.UpgradesManager = UpgradesManager;
