export const playableFighters = [
  {
    id: 'infinity-wielder',
    techniqueName: 'Limitless Infinity',
    classTitle: 'Spatial Manipulation & Gravitational Force',
    themeColor: '#0071e3',
    glowColor: 'rgba(0, 113, 227, 0.6)',
    kanji: '無量空処',
    avatarModel: {
      bodyColor: '#0f172a',
      auraColor: '#00e5ff',
      scarfColor: '#0071e3',
      eyeColor: '#38bdf8'
    },
    stats: { attack: 95, speed: 98, energyRate: 100 },
    lore: 'Master of space convergence and divergence. Attacks slow to a halt before reaching this vessel.',
    basicAttack: { name: 'Divergent Strike', type: 'melee', damage: 18, energy: 12 },
    abilities: [
      { key: 'Q', name: 'Lapse: Blue', desc: 'Gravitational vortex that pulls target inward and implodes matter.', damage: 35, energy: 25, cd: 3.5, color: '#3b82f6' },
      { key: 'E', name: 'Reversal: Red', desc: 'Divergent explosive wave that knocks enemies across the battlefield.', damage: 45, energy: 30, cd: 5.0, color: '#ef4444' },
      { key: 'R', name: 'Black Flash', desc: 'Microsecond spatial distortion magnifying kinetic strike exponentially.', damage: 65, energy: 40, cd: 7.0, color: '#a855f7' }
    ],
    ultimate: {
      key: 'F',
      name: 'DOMAIN EXPANSION: INFINITE VOID',
      desc: 'Transfers the entire reality into the center of infinity, overwhelming cognitive senses and freezing all opponents in boundless sensory data.',
      duration: 7000,
      damage: 120,
      color: '#00f2fe'
    }
  },
  {
    id: 'cleave-monarch',
    techniqueName: 'Malevolent Cleave',
    classTitle: 'Slashing Dissection & Thermal Furnace',
    themeColor: '#ff2d55',
    glowColor: 'rgba(255, 45, 85, 0.6)',
    kanji: '伏魔御廚子',
    avatarModel: {
      bodyColor: '#1c1917',
      auraColor: '#ff2d55',
      scarfColor: '#991b1b',
      eyeColor: '#ef4444'
    },
    stats: { attack: 100, speed: 94, energyRate: 95 },
    lore: 'An unstoppable destructive force unleashing invisible spatial blades that cleave through solid matter.',
    basicAttack: { name: 'Dismantle Slash', type: 'slash', damage: 22, energy: 14 },
    abilities: [
      { key: 'Q', name: 'Cleave Flurry', desc: 'Rapid crescent slashes adapting to target toughness.', damage: 40, energy: 25, cd: 3.0, color: '#f43f5e' },
      { key: 'E', name: 'Divine Flame (Fūga)', desc: 'Incinerating thermal furnace arrow piercing through defenses.', damage: 55, energy: 35, cd: 6.0, color: '#f97316' },
      { key: 'R', name: 'World Bisecting Slash', desc: 'Extends target coordinate space to cut the fabric of space itself.', damage: 70, energy: 45, cd: 8.0, color: '#e11d48' }
    ],
    ultimate: {
      key: 'F',
      name: 'DOMAIN EXPANSION: MALEVOLENT SHRINE',
      desc: 'Opens a barrierless temple that rains millions of unrelenting Cleave and Dismantle slashes over a 200m radius.',
      duration: 7000,
      damage: 130,
      color: '#ff2d55'
    }
  },
  {
    id: 'shadow-sovereign',
    techniqueName: 'Shadow Monarch Awakening',
    classTitle: 'Necrotic Extraction & Telekinetic Authority',
    themeColor: '#a855f7',
    glowColor: 'rgba(168, 85, 247, 0.6)',
    kanji: '그림자 군주',
    avatarModel: {
      bodyColor: '#090514',
      auraColor: '#c084fc',
      scarfColor: '#7e22ce',
      eyeColor: '#e9d5ff'
    },
    stats: { attack: 98, speed: 96, energyRate: 98 },
    lore: 'Ruler of death who turns fallen adversaries into loyal shadow soldiers with a single command.',
    basicAttack: { name: 'Dagger Thrust', type: 'rapid', damage: 20, energy: 13 },
    abilities: [
      { key: 'Q', name: 'Ruler’s Authority', desc: 'Invisible telekinetic force gripping enemies and crushing them downward.', damage: 38, energy: 25, cd: 3.5, color: '#a855f7' },
      { key: 'E', name: 'Shadow Extraction (Arise)', desc: 'Extracts 3 shadow soldiers that charge and strike the enemy.', damage: 50, energy: 35, cd: 5.5, color: '#9333ea' },
      { key: 'R', name: 'Shadow Step Teleport', desc: 'Flits through darkness behind the foe for an instant critical strike.', damage: 60, energy: 38, cd: 6.5, color: '#6b21a8' }
    ],
    ultimate: {
      key: 'F',
      name: 'REALM OF THE MONARCH: SHADOW ARMY',
      desc: 'Dyes the entire dimension in absolute darkness as thousands of shadow legions erupt from the abyss.',
      duration: 7000,
      damage: 125,
      color: '#c084fc'
    }
  },
  {
    id: 'gear-liberator',
    techniqueName: 'Sun God Liberation (Gear 5)',
    classTitle: 'Rubberized Reality & Freedom Overdrive',
    themeColor: '#fbbf24',
    glowColor: 'rgba(251, 191, 36, 0.6)',
    kanji: '太陽の神ニカ',
    avatarModel: {
      bodyColor: '#ffffff',
      auraColor: '#fef08a',
      scarfColor: '#f59e0b',
      eyeColor: '#d97706'
    },
    stats: { attack: 96, speed: 100, energyRate: 94 },
    lore: 'Warrior of Liberation possessing complete cartoon freedom, turning thoughts and surroundings into rubber.',
    basicAttack: { name: 'Gatling Punch', type: 'barrage', damage: 19, energy: 12 },
    abilities: [
      { key: 'Q', name: 'Gomu Gomu Pistol Stretch', desc: 'Elastic high-impact punch launched across the whole arena.', damage: 36, energy: 25, cd: 3.0, color: '#f59e0b' },
      { key: 'E', name: 'Lightning Grab & Throw', desc: 'Catches a celestial lightning bolt and hurls it as a spear.', damage: 48, energy: 32, cd: 5.0, color: '#facc15' },
      { key: 'R', name: 'King Cobra Ricochet', desc: 'Accelerating corkscrew strike ricocheting unpredictably off walls.', damage: 62, energy: 40, cd: 7.0, color: '#eab308' }
    ],
    ultimate: {
      key: 'F',
      name: 'AWAKENING: BAJRANG GUN OVERDRIVE',
      desc: 'Inflates fist to the size of a celestial island coated in Conqueror’s Haki to obliterate the arena.',
      duration: 7000,
      damage: 135,
      color: '#fde047'
    }
  }
]
