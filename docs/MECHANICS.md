# 🎮 Click-It-Goin: Game Mechanics Documentation

## 📋 Overview

This document provides comprehensive documentation of all game mechanics in Click-It-Goin. It serves as the central reference for current systems and will be updated as new mechanics are added.

**Last Updated**: January 10, 2025  
**Version**: 1.0.1

---

## 🖱️ Core Clicking Mechanics

### Basic Clicking
- **Base Click Power**: 1 point per click
- **Click Effects**: Floating text animations showing points gained
- **Total Clicks**: Tracked for statistics and achievements
- **Visual Feedback**: Cookie button scaling and glow effects on click
- **Main Clicker**: Beautiful golden cookie with chocolate chips and marshmallows

### Click Power Calculation
```
Final Click Power = Base Click Power × Upgrade Multipliers × Buff Multipliers
```

### Active Buffs
- **Click Frenzy**: 777x multiplier for 30 seconds (from Golden Cookie)
- **Buff Display**: Real-time countdown timer in header

---

## 🏗️ Building System

### Building Types & Stats

| Building | Icon | Base Cost | Base Production | Cost Multiplier |
|----------|------|-----------|-----------------|-----------------|
| **Cursor** | 🖱️ | 15 | 0.1 pts/sec | 1.15x |
| **Grandma** | 👵 | 100 | 1 pts/sec | 1.15x |
| **Farm** | 🚜 | 1,100 | 8 pts/sec | 1.15x |
| **Mine** | ⛏️ | 12,000 | 47 pts/sec | 1.15x |
| **Factory** | 🏭 | 130,000 | 260 pts/sec | 1.15x |
| **Bank** | 🏦 | 1,400,000 | 1,400 pts/sec | 1.15x |
| **Temple** | 🏛️ | 20,000,000 | 7,800 pts/sec | 1.15x |
| **Wizard Tower** | 🧙 | 330,000,000 | 44,000 pts/sec | 1.15x |
| **Shipment** | 🚢 | 5,100,000,000 | 260,000 pts/sec | 1.15x |
| **Alchemy Lab** | ⚗️ | 75,000,000,000 | 1,600,000 pts/sec | 1.15x |

### Building Mechanics
- **Cost Scaling**: Each building costs 15% more than the previous one
- **Production Calculation**: `Base Production × Count × Efficiency Multipliers`
- **Passive Income**: Buildings generate points automatically every 100ms
- **Visual Feedback**: Hover effects and purchase animations

### Building Descriptions
- **Cursor**: "Automatically clicks for you"
- **Grandma**: "A nice grandma to bake more points"
- **Farm**: "Grows points from the ground"
- **Mine**: "Mines points from deep underground"
- **Factory**: "Produces points in bulk"
- **Bank**: "Generates points through interest"
- **Temple**: "Sacred place that generates points"
- **Wizard Tower**: "Magically generates points"
- **Shipment**: "Delivers points from far away"
- **Alchemy Lab**: "Transmutes clicks into points"

---

## ⚡ Upgrade System

### Upgrade Categories

#### 1. Click Power Upgrades
| Upgrade | Cost | Effect | Requirements |
|---------|------|--------|--------------|
| **Reinforced Cursor** 💪 | 100 | 2x click power | 1 Cursor |
| **Carpal Tunnel Prevention Cream** 🧴 | 500 | 3x click power | 1 Cursor + Reinforced Cursor |
| **Ambidextrous** 🤲 | 10,000 | 4x click power | 10 Cursors + Carpal Tunnel Cream |
| **Thousand Fingers** 👆 | 100,000 | 1.1x per cursor | 25 Cursors + Ambidextrous |

#### 2. Building Efficiency Upgrades
| Upgrade | Cost | Target | Effect | Requirements |
|---------|------|--------|--------|--------------|
| **Forwards from Grandma** 📧 | 1,000 | Grandma | 2x efficiency | 1 Grandma |
| **Cheap Hoes** 🪓 | 11,000 | Farm | 2x efficiency | 1 Farm |
| **Fertilizer** 💎 | 120,000 | Mine | 2x efficiency | 1 Mine |
| **Child Labor** 👶 | 1,300,000 | Factory | 2x efficiency | 1 Factory |

#### 3. Global Efficiency Upgrades
| Upgrade | Cost | Effect | Requirements |
|---------|------|--------|--------------|
| **Starter Kit** 📦 | 50,000 | 1.1x all buildings | 5 Cursors + 5 Grandmas |
| **Steel Plated Rolling Pins** 🥖 | 500,000 | 1.2x all buildings | 5 Farms + 5 Mines + Starter Kit |
| **Lubricated Levers** ⚙️ | 5,000,000 | 1.3x all buildings | 5 Factories + 5 Banks + Steel Pins |

#### 4. Special Upgrades
| Upgrade | Cost | Effect | Requirements |
|---------|------|--------|--------------|
| **Lucky Digit** 🍀 | 777,777 | 1% of PPS per click | 1 Temple |
| **Serendipity** ✨ | 7,777,777 | 1% of PPS per click | 1 Wizard Tower + Lucky Digit |
| **Get Lucky** 🎰 | 77,777,777 | 1% of PPS per click | 1 Shipment + Serendipity |

### Upgrade Mechanics
- **One-Time Purchase**: Each upgrade can only be bought once
- **Requirement System**: Must meet building/upgrade prerequisites
- **Cost Scaling**: Exponential cost increases
- **Effect Stacking**: Multiple upgrades multiply together

---

## 🏆 Achievement System

### Achievement Categories

#### 1. Clicking Achievements (5 achievements)
| Achievement | Requirement | Reward | Icon |
|-------------|-------------|--------|------|
| **First Click** | 1 click | 10 points | 👆 |
| **Clicking Frenzy** | 100 clicks | 1,000 points | 🔥 |
| **Clicking Master** | 1,000 clicks | 10,000 points | ⚡ |
| **Clicking Legend** | 10,000 clicks | 100,000 points | 👑 |
| **Clicking God** | 100,000 clicks | 1,000,000 points | 🌟 |

#### 2. Points Achievements (5 achievements)
| Achievement | Requirement | Reward | Icon |
|-------------|-------------|--------|------|
| **First Points** | 100 total points | 50 points | 💰 |
| **Point Collector** | 1,000 total points | 500 points | 💎 |
| **Point Hoarder** | 10,000 total points | 5,000 points | 🏆 |
| **Point Millionaire** | 1,000,000 total points | 500,000 points | 💸 |
| **Point Billionaire** | 1,000,000,000 total points | 500,000,000 points | 💎 |

#### 3. Building Achievements (10 achievements)
| Achievement | Requirement | Reward | Icon |
|-------------|-------------|--------|------|
| **First Building** | Any building | 100 points | 🏠 |
| **Cursor Master** | 10 cursors | 1,000 points | 🖱️ |
| **Grandma Army** | 25 grandmas | 5,000 points | 👵 |
| **Farm Tycoon** | 50 farms | 25,000 points | 🚜 |
| **Mining Magnate** | 100 mines | 100,000 points | ⛏️ |
| **Factory Owner** | 200 factories | 500,000 points | 🏭 |
| **Banking Empire** | 500 banks | 2,500,000 points | 🏦 |
| **Temple Keeper** | 1,000 temples | 10,000,000 points | 🏛️ |
| **Wizard Apprentice** | 2,000 wizard towers | 50,000,000 points | 🧙 |
| **Shipping Mogul** | 5,000 shipments | 250,000,000 points | 🚢 |
| **Alchemy Master** | 10,000 alchemy labs | 1,000,000,000 points | ⚗️ |

#### 4. Speed Achievements (4 achievements)
| Achievement | Requirement | Reward | Icon |
|-------------|-------------|--------|------|
| **Speed Demon** | 100 PPS | 10,000 points | 🏃 |
| **Speed King** | 1,000 PPS | 100,000 points | 🚀 |
| **Speed Emperor** | 10,000 PPS | 1,000,000 points | ⚡ |
| **Speed God** | 100,000 PPS | 10,000,000 points | 🌟 |

#### 5. Special Achievements (6 achievements)
| Achievement | Requirement | Reward | Icon |
|-------------|-------------|--------|------|
| **Upgrade Hunter** | 1 upgrade | 1,000 points | 🔧 |
| **Upgrade Collector** | 10 upgrades | 10,000 points | 📦 |
| **Upgrade Master** | 25 upgrades | 100,000 points | ⚙️ |
| **Prestige Novice** | 1 prestige | 1,000,000 points | ✨ |
| **Prestige Expert** | 5 prestiges | 10,000,000 points | 🌟 |
| **Prestige Master** | 25 prestiges | 100,000,000 points | 👑 |

### Achievement Mechanics
- **One-Time Rewards**: Each achievement gives a one-time bonus
- **Progress Tracking**: Real-time progress display
- **Visual Notifications**: Animated unlock notifications
- **Automatic Unlocking**: Achievements unlock automatically when requirements are met

---

## ✨ Prestige System

### Prestige Mechanics
- **Reset Trigger**: Requires 1,000,000 total points
- **Prestige Points Formula**: `sqrt(totalPoints / 1,000,000) × Prestige Points Bonus`
- **Prestige Level**: Tracks number of prestiges completed
- **Complete Reset**: All progress reset except prestige upgrades

### Prestige Upgrades (6 types)

#### 1. Click Power
- **Base Cost**: 1 prestige point
- **Effect**: +10% click power per level
- **Max Level**: 100
- **Cost Multiplier**: 2x
- **Icon**: 💪

#### 2. Building Efficiency
- **Base Cost**: 1 prestige point
- **Effect**: +5% all building efficiency per level
- **Max Level**: 100
- **Cost Multiplier**: 2x
- **Icon**: 🏗️

#### 3. Points Per Second
- **Base Cost**: 1 prestige point
- **Effect**: +2% PPS per level
- **Max Level**: 100
- **Cost Multiplier**: 2x
- **Icon**: ⚡

#### 4. Luck
- **Base Cost**: 2 prestige points
- **Effect**: +1% bonus point chance per level
- **Max Level**: 50
- **Cost Multiplier**: 3x
- **Icon**: 🍀

#### 5. Golden Cookie
- **Base Cost**: 5 prestige points
- **Effect**: +5% golden cookie spawn rate per level
- **Max Level**: 20
- **Cost Multiplier**: 4x
- **Icon**: 🍪

#### 6. Prestige Points
- **Base Cost**: 10 prestige points
- **Effect**: +10% prestige points gained per level
- **Max Level**: 10
- **Cost Multiplier**: 5x
- **Icon**: ✨

### Prestige Benefits
- **Permanent Progress**: Upgrades persist through resets
- **Exponential Growth**: Each prestige makes the next easier
- **Strategic Depth**: Players must choose upgrade priorities
- **Infinite Progression**: Endless gameplay potential

---

## 🍪 Golden Cookie System

### Spawning Mechanics
- **Spawn Rate**: 15% chance every 30 seconds
- **Position**: Random placement across game container
- **Duration**: 15 seconds before auto-despawn
- **Visual**: 80px golden cookie with shimmer animation

### Click Frenzy Effect
- **Multiplier**: 777x click power
- **Duration**: 30 seconds
- **Buff Display**: Real-time countdown timer
- **Stacking**: Extends existing frenzy duration

### Prestige Integration
- **Spawn Rate Bonus**: Upgradable with prestige points
- **Formula**: `Base Rate × (1 + Golden Cookie Prestige Level × 0.05)`

---

## 📊 Game State & Data

### Core Game State
```javascript
{
    points: 0,                    // Current points
    totalPoints: 0,               // Lifetime points earned
    pointsPerClick: 1,            // Base click power
    pointsPerSecond: 0,           // Current passive income
    totalClicks: 0,               // Lifetime clicks
    buildings: {                  // Building counts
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
    upgrades: [],                 // Purchased upgrade IDs
    achievements: [],             // Unlocked achievement IDs
    prestigePoints: 0,            // Available prestige points
    prestigeLevel: 0,             // Current prestige level
    lastSaveTime: "ISO string"    // Last save timestamp
}
```

### Save System
- **Auto-Save**: Every 30 seconds
- **Manual Save**: On page unload
- **Data Format**: JSON
- **Storage**: Server-side file storage
- **Backup**: Browser local storage

---

## 🎯 Future Mechanics (Planned)

### Advanced Systems
- **Skill Trees**: Specialized clicking techniques
- **Territory System**: Expand empire across regions
- **Resource Nodes**: Special currency generation
- **Dynamic Events**: Market cycles and disasters
- **Mini-Games**: Additional gameplay mechanics

### Social Features
- **Guild System**: Player alliances
- **Competitive Leagues**: Ranked seasons
- **Trading Market**: Resource exchange
- **Community Content**: Player-created buildings

### Technical Enhancements
- **Cross-Platform Sync**: Mobile and desktop
- **Offline Progress**: Continue earning while away
- **Advanced Analytics**: Player behavior tracking
- **Mod Support**: User-created content

---

## 🔧 Technical Implementation

### Game Loop
- **Update Frequency**: 10 times per second (100ms)
- **Passive Income**: Calculated and added each tick
- **Display Updates**: Only when values change
- **Performance**: Optimized for smooth 60 FPS

### Number Formatting
- **Small Numbers**: Display as integers
- **Large Numbers**: Scientific notation with suffixes (K, M, B, T, Q)
- **Precision**: 1 decimal place for formatted numbers

### Error Handling
- **Graceful Degradation**: Game continues with missing features
- **Save Recovery**: Automatic data recovery on errors
- **User Feedback**: Clear error messages and status updates

---

*This mechanics documentation will be continuously updated as new systems are added to Click-It-Goin. Each new mechanic should be thoroughly documented here before implementation.*
