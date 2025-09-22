/**
 * Click-It-Goin: Buildings System
 * Manages building purchases and passive income generation
 */

class BuildingsManager {
    constructor() {
        this.buildings = {
            cursor: {
                name: 'Cursor',
                description: 'Automatically clicks for you',
                baseCost: 15,
                baseProduction: 0.1,
                icon: '🖱️',
                costMultiplier: 1.15
            },
            grandma: {
                name: 'Grandma',
                description: 'A nice grandma to bake more points',
                baseCost: 100,
                baseProduction: 1,
                icon: '👵',
                costMultiplier: 1.15
            },
            farm: {
                name: 'Farm',
                description: 'Grows points from the ground',
                baseCost: 1100,
                baseProduction: 8,
                icon: '🚜',
                costMultiplier: 1.15
            },
            mine: {
                name: 'Mine',
                description: 'Mines points from deep underground',
                baseCost: 12000,
                baseProduction: 47,
                icon: '⛏️',
                costMultiplier: 1.15
            },
            factory: {
                name: 'Factory',
                description: 'Produces points in bulk',
                baseCost: 130000,
                baseProduction: 260,
                icon: '🏭',
                costMultiplier: 1.15
            },
            bank: {
                name: 'Bank',
                description: 'Generates points through interest',
                baseCost: 1400000,
                baseProduction: 1400,
                icon: '🏦',
                costMultiplier: 1.15
            },
            temple: {
                name: 'Temple',
                description: 'Sacred place that generates points',
                baseCost: 20000000,
                baseProduction: 7800,
                icon: '🏛️',
                costMultiplier: 1.15
            },
            wizard_tower: {
                name: 'Wizard Tower',
                description: 'Magically generates points',
                baseCost: 330000000,
                baseProduction: 44000,
                icon: '🧙',
                costMultiplier: 1.15
            },
            shipment: {
                name: 'Shipment',
                description: 'Delivers points from far away',
                baseCost: 5100000000,
                baseProduction: 260000,
                icon: '🚢',
                costMultiplier: 1.15
            },
            alchemy_lab: {
                name: 'Alchemy Lab',
                description: 'Transmutes clicks into points',
                baseCost: 75000000000,
                baseProduction: 1600000,
                icon: '⚗️',
                costMultiplier: 1.15
            }
        };

        this.init();
    }

    /**
     * Initialize buildings system
     */
    init() {
        this.updateDisplay();
        console.log('🏗️ Buildings system initialized');
    }

    /**
     * Calculate building cost
     */
    getBuildingCost(buildingId, currentCount) {
        const building = this.buildings[buildingId];
        if (!building) return Infinity;
        
        return Math.floor(building.baseCost * Math.pow(building.costMultiplier, currentCount));
    }

    /**
     * Calculate building production
     */
    getBuildingProduction(buildingId, count) {
        const building = this.buildings[buildingId];
        if (!building || count <= 0) return 0;
        
        return building.baseProduction * count;
    }

    /**
     * Calculate total passive income
     */
    getTotalPassiveIncome() {
        let total = 0;
        const gameState = window.game ? window.game.getGameState() : { buildings: {} };
        
        for (const [buildingId, count] of Object.entries(gameState.buildings)) {
            total += this.getBuildingProduction(buildingId, count);
        }
        
        return total;
    }

    /**
     * Purchase a building
     */
    purchaseBuilding(buildingId) {
        if (!window.game) return false;
        
        const gameState = window.game.getGameState();
        const currentCount = gameState.buildings[buildingId] || 0;
        const cost = this.getBuildingCost(buildingId, currentCount);
        
        if (gameState.points >= cost) {
            // Deduct cost
            gameState.points -= cost;
            
            // Add building
            gameState.buildings[buildingId] = (gameState.buildings[buildingId] || 0) + 1;
            
            // Update passive income
            this.updatePassiveIncome();
            
            // Update game state
            window.game.updateGameState(gameState);
            
            // Update display
            this.updateDisplay();
            
            // Show purchase effect
            this.showPurchaseEffect(buildingId);
            
            console.log(`✅ Purchased ${this.buildings[buildingId].name} for ${cost} points`);
            return true;
        }
        
        return false;
    }

    /**
     * Update passive income in game state
     */
    updatePassiveIncome() {
        if (!window.game) return;
        
        const gameState = window.game.getGameState();
        gameState.pointsPerSecond = this.getTotalPassiveIncome();
        window.game.updateGameState(gameState);
    }

    /**
     * Show purchase effect
     */
    showPurchaseEffect(buildingId) {
        const building = this.buildings[buildingId];
        if (!building) return;
        
        // Create floating effect
        const effect = document.createElement('div');
        effect.className = 'purchase-effect';
        effect.innerHTML = `🏗️ ${building.name} purchased!`;
        effect.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: linear-gradient(45deg, #ffd700, #ffed4e);
            color: #1a1a2e;
            padding: 10px 20px;
            border-radius: 25px;
            font-weight: bold;
            font-size: 1.1rem;
            z-index: 1000;
            animation: purchaseFloat 2s ease-out forwards;
            pointer-events: none;
        `;
        
        // Add CSS animation if not already added
        if (!document.getElementById('purchase-effect-styles')) {
            const style = document.createElement('style');
            style.id = 'purchase-effect-styles';
            style.textContent = `
                @keyframes purchaseFloat {
                    0% { opacity: 1; transform: translate(-50%, -50%) scale(0.8); }
                    50% { opacity: 1; transform: translate(-50%, -60%) scale(1.1); }
                    100% { opacity: 0; transform: translate(-50%, -80%) scale(1); }
                }
            `;
            document.head.appendChild(style);
        }
        
        document.body.appendChild(effect);
        
        // Remove effect after animation
        setTimeout(() => {
            if (effect.parentNode) {
                effect.parentNode.removeChild(effect);
            }
        }, 2000);
    }

    /**
     * Update buildings display
     */
    updateDisplay() {
        const container = document.getElementById('buildings-container');
        if (!container) return;
        
        const gameState = window.game ? window.game.getGameState() : { buildings: {}, points: 0 };
        container.innerHTML = '';
        
        for (const [buildingId, building] of Object.entries(this.buildings)) {
            const currentCount = gameState.buildings[buildingId] || 0;
            const cost = this.getBuildingCost(buildingId, currentCount);
            const canAfford = gameState.points >= cost;
            
            const buildingElement = document.createElement('div');
            buildingElement.className = `building-item ${canAfford ? '' : 'unavailable'}`;
            buildingElement.innerHTML = `
                <div class="item-info">
                    <div class="item-name">${building.icon} ${building.name}</div>
                    <div class="item-description">${building.description}</div>
                    <div class="item-stats">
                        Produces: ${this.formatNumber(building.baseProduction)}/s
                        ${currentCount > 0 ? `| Total: ${this.formatNumber(this.getBuildingProduction(buildingId, currentCount))}/s` : ''}
                    </div>
                </div>
                <div class="item-cost">
                    <div>${this.formatNumber(cost)}</div>
                    <div class="item-count">Owned: ${currentCount}</div>
                </div>
            `;
            
            if (canAfford) {
                buildingElement.addEventListener('click', () => this.purchaseBuilding(buildingId));
            }
            
            container.appendChild(buildingElement);
        }
    }

    /**
     * Format numbers for display
     */
    formatNumber(num) {
        if (num < 1000) return Math.floor(num).toString();
        if (num < 1000000) return (num / 1000).toFixed(1) + 'K';
        if (num < 1000000000) return (num / 1000000).toFixed(1) + 'M';
        if (num < 1000000000000) return (num / 1000000000).toFixed(1) + 'B';
        if (num < 1000000000000000) return (num / 1000000000000).toFixed(1) + 'T';
        return (num / 1000000000000000).toFixed(1) + 'Q';
    }

    /**
     * Get building data
     */
    getBuildingData(buildingId) {
        return this.buildings[buildingId];
    }

    /**
     * Get all buildings data
     */
    getAllBuildings() {
        return this.buildings;
    }
}

// Initialize buildings manager when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    window.buildingsManager = new BuildingsManager();
});

// Export for use by other modules
window.BuildingsManager = BuildingsManager;
