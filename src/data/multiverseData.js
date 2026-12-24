export const UNIVERSE_TABS = [
  { value: 'one-piece', label: 'One Piece', jp: 'ワンピース', accent: '#f59e0b' },
  { value: 'jjk', label: 'Jujutsu Kaisen', jp: '呪術廻戦', accent: '#3b82f6' },
  { value: 'naruto', label: 'Naruto', jp: 'ナルト', accent: '#fb923c' },
  { value: 'solo-leveling', label: 'Solo Leveling', jp: '나 혼자만 레벨업', accent: '#a855f7' }
]

export const MULTIVERSE_DATA = {
  'one-piece': {
    id: 'one-piece',
    name: 'One Piece World',
    jp: 'ワンピース',
    tagline: 'Grand Line • Devil Fruits • Haki & Liberation',
    accent: '#f59e0b',
    characters: [
      {
        id: 'luffy',
        name: 'Monkey D. Luffy',
        epithet: 'Straw Hat • Emperor of the Sea',
        jp: 'モンキー・D・ルフィ',
        image: '/assets/anime/luffy_gear5_nika_1790663701608.jpg',
        accent: '#f59e0b',
        description:
          'Captain of the Straw Hat Pirates who ate the Hito Hito no Mi, Model: Nika. Push through every Gear from blood-pumping Gear 2 all the way to the Drums of Liberation in Gear 5.',
        defaultForm: 'gear-5',
        forms: [
          {
            id: 'base',
            label: 'Base',
            color: '#ef4444',
            fx: 'ring',
            image: '/assets/anime/op_pirate_overdrive.jpg',
            filter: 'saturate(0.92) brightness(0.96)',
            tagline: 'Rubber Body • Will of D.',
            stats: { Power: 76, Speed: 78, Haki: 72, Range: 74 }
          },
          {
            id: 'gear-2',
            label: 'Gear 2',
            color: '#f43f5e',
            fx: 'steam',
            image: '/assets/anime/op_pirate_overdrive.jpg',
            filter: 'saturate(1.25) contrast(1.06) hue-rotate(-8deg)',
            tagline: 'Blood-Pump Overdrive • Jet Speed',
            stats: { Power: 82, Speed: 94, Haki: 78, Range: 76 }
          },
          {
            id: 'gear-3',
            label: 'Gear 3',
            color: '#fb923c',
            fx: 'impact',
            image: '/assets/anime/op_pirate_overdrive.jpg',
            filter: 'contrast(1.12) saturate(1.15)',
            tagline: 'Bone Balloon • Giant Armament Fist',
            stats: { Power: 92, Speed: 74, Haki: 85, Range: 86 }
          },
          {
            id: 'gear-4',
            label: 'Gear 4',
            color: '#dc2626',
            fx: 'lightning',
            image: '/assets/anime/op_pirate_overdrive.jpg',
            filter: 'contrast(1.18) saturate(1.3)',
            tagline: 'Boundman & Snakeman • Muscle Balloon',
            stats: { Power: 95, Speed: 97, Haki: 93, Range: 92 }
          },
          {
            id: 'gear-5',
            label: 'Gear 5',
            color: '#facc15',
            fx: 'nika',
            image: '/assets/anime/luffy_gear5_nika_1790663701608.jpg',
            filter: 'saturate(1.1) brightness(1.04)',
            tagline: 'Sun God Nika • Drums of Liberation',
            stats: { Power: 100, Speed: 100, Haki: 100, Range: 98 }
          }
        ],
        abilities: [
          { name: 'Gomu Gomu no Jet Gatling', type: 'steam', desc: 'Supersonic Gear 2 barrage turning fists into blinding crimson vapor streaks.' },
          { name: 'Elephant Gun / Red Roc', type: 'impact', desc: 'Gear 3 Armament-coated giant fist ignited with blazing fire impact.' },
          { name: 'King Cobra (Snakeman)', type: 'lightning', desc: 'Accelerating ricochet punch infused with vulcanized Haki lightning.' },
          { name: 'Bajrang Gun (Gear 5)', type: 'nika', desc: 'Island-sized Conqueror’s Haki fist backed by the Drums of Liberation.' }
        ]
      },
      {
        id: 'zoro',
        name: 'Roronoa Zoro',
        epithet: 'King of Hell • Pirate Hunter',
        jp: 'ロロノア・ゾロ',
        image: '/assets/anime/op_swordsman_emerald.jpg',
        accent: '#10b981',
        description:
          'Master of Three Sword Style (Santoryu) wielding Enma, Wado Ichimonji, and Sandai Kitetsu. Channels lethal Advanced Conqueror’s Haki into emerald flames.',
        defaultForm: 'koh',
        forms: [
          { id: 'santoryu', label: 'Santoryu', color: '#10b981', fx: 'slash', tagline: 'Three Sword Style', stats: { Power: 90, Speed: 88, Haki: 86, Range: 82 } },
          { id: 'asura', label: 'Asura', color: '#a855f7', fx: 'triple-slash', tagline: 'Nine Sword Demon Illusion', stats: { Power: 95, Speed: 93, Haki: 92, Range: 88 } },
          { id: 'koh', label: 'King of Hell', color: '#22c55e', fx: 'triple-slash', tagline: 'Enma Conqueror’s Coating', stats: { Power: 99, Speed: 95, Haki: 98, Range: 94 } }
        ],
        abilities: [
          { name: 'Oni Giri (鬼斬り)', type: 'slash', desc: 'Signature high-speed three-blade cross slash cleaving straight through steel.' },
          { name: 'Asura: Dead Man’s Game', type: 'triple-slash', desc: 'Projects a nine-sword demonic aura inflicting a devastating Conqueror’s strike.' },
          { name: 'King of Hell: Dragon Damnation', type: 'triple-slash', desc: 'Coats all three blades in roaring emerald-black Haki flames.' }
        ]
      },
      {
        id: 'sanji',
        name: 'Vinsmoke Sanji',
        epithet: 'Black Leg • Stealth Black',
        jp: 'ヴィンスモーク・サンジ',
        image: '/assets/anime/op_kick_blueflame.jpg',
        accent: '#38bdf8',
        description:
          'Master kicker of the Straw Hats whose awakened Germa exoskeleton enables scorching blue-white plasma flames hotter than magma.',
        defaultForm: 'ifrit',
        forms: [
          { id: 'diable', label: 'Diable Jambe', color: '#f97316', fx: 'fire', tagline: 'Superheated Crimson Kick', stats: { Power: 86, Speed: 92, Haki: 84, Range: 72 } },
          { id: 'ifrit', label: 'Ifrit Jambe', color: '#38bdf8', fx: 'lightning', tagline: 'Blue Plasma Overdrive', stats: { Power: 94, Speed: 98, Haki: 92, Range: 80 } }
        ],
        abilities: [
          { name: 'Sky Walk (Geppo)', type: 'steam', desc: 'Kicks the air violently to soar across battlefields at insane speed.' },
          { name: 'Boeuf Burst (Ifrit)', type: 'lightning', desc: 'Rapid sequence of blue-flame kicks erupting in shockwave detonations.' }
        ]
      },
      {
        id: 'law',
        name: 'Trafalgar D. Law',
        epithet: 'Surgeon of Death',
        jp: 'トラファルガー・ロー',
        image: '/assets/anime/op_spatial_dome.jpg',
        accent: '#06b6d4',
        description:
          'Wielder of the awakened Ope Ope no Mi creating a surgical spatial dome where he commands instant teleportation and internal shockwaves.',
        defaultForm: 'awakened',
        forms: [
          { id: 'room', label: 'ROOM', color: '#06b6d4', fx: 'domain', tagline: 'Spatial Operating Dome', stats: { Power: 86, Speed: 90, Haki: 86, Range: 96 } },
          { id: 'awakened', label: 'K-ROOM', color: '#22d3ee', fx: 'domain', tagline: 'Awakened Anesthesia Blade', stats: { Power: 96, Speed: 92, Haki: 92, Range: 99 } }
        ],
        abilities: [
          { name: 'ROOM — Shambles', type: 'domain', desc: 'Expands a cyan dome swapping coordinates of any object or fighter inside.' },
          { name: 'Puncture Wille', type: 'impact', desc: 'Extends blade deep inside targets before releasing a colossal shockwave.' }
        ]
      }
    ]
  },

  jjk: {
    id: 'jjk',
    name: 'Jujutsu Kaisen World',
    jp: '呪術廻戦',
    tagline: 'Cursed Energy • Domain Expansions • Six Eyes',
    accent: '#3b82f6',
    characters: [
      {
        id: 'gojo',
        name: 'Satoru Gojo',
        epithet: 'The Strongest Sorcerer',
        jp: '五条 悟',
        image: '/assets/anime/gojo_infinite_void_1790663631605.jpg',
        accent: '#3b82f6',
        description:
          'Bearer of the Limitless and Six Eyes. Manipulates space at the atomic level, stopping attacks infinitely close to him before erasing matter with Hollow Purple.',
        defaultForm: 'void',
        forms: [
          { id: 'infinity', label: 'Limitless', color: '#60a5fa', fx: 'domain', tagline: 'Absolute Spatial Barrier', stats: { Power: 94, Speed: 98, Energy: 96, Range: 90 } },
          { id: 'void', label: 'Infinite Void', color: '#3b82f6', fx: 'purple', tagline: 'Domain Expansion • 無量空処', stats: { Power: 100, Speed: 100, Energy: 100, Range: 98 } }
        ],
        abilities: [
          { name: 'Cursed Technique Lapse: Blue', type: 'domain', desc: 'Creates intense gravitational convergence collapsing space inward.' },
          { name: 'Hollow Purple (虚式「茈」)', type: 'purple', desc: 'Collides Red & Blue to unleash an imaginary mass erasing everything in its path.' },
          { name: 'Infinite Void (無量空処)', type: 'domain', desc: 'Floods opponents’ minds with boundless raw information freezing them completely.' }
        ]
      },
      {
        id: 'sukuna',
        name: 'Ryomen Sukuna',
        epithet: 'King of Curses',
        jp: '両面宿儺',
        image: '/assets/anime/sukuna_malevolent_shrine_1790663652186.jpg',
        accent: '#f43f5e',
        description:
          'The undisputed King of Curses. Commands an open-barrier 200-meter Malevolent Shrine that relentlessly shreds all matter with Cleave and Dismantle.',
        defaultForm: 'shrine',
        forms: [
          { id: 'king', label: 'Heian Form', color: '#ef4444', fx: 'slash', tagline: 'Four-Armed Calamity', stats: { Power: 99, Speed: 97, Energy: 99, Range: 96 } },
          { id: 'shrine', label: 'Malevolent Shrine', color: '#f43f5e', fx: 'triple-slash', tagline: 'Open Barrier • 伏魔御廚子', stats: { Power: 100, Speed: 98, Energy: 100, Range: 100 } }
        ],
        abilities: [
          { name: 'Cleave & Dismantle', type: 'triple-slash', desc: 'Adaptive invisible slashes tearing through cursed energy and steel alike.' },
          { name: 'Divine Flame (Fuga)', type: 'fire', desc: 'Compresses cursed flames into an apocalyptic thermal explosion.' },
          { name: 'World Cutting Slash', type: 'slash', desc: 'Expands the targeting coordinate system to bisect space itself.' }
        ]
      },
      {
        id: 'yuji',
        name: 'Yuji Itadori',
        epithet: 'Vessel • Black Flash Prodigy',
        jp: '虎杖 悠仁',
        image: null,
        accent: '#ef4444',
        description:
          'Relentless close-combat sorcerer capable of chaining consecutive Black Flashes—distorting space within a millionth of a second.',
        defaultForm: 'bf',
        forms: [
          { id: 'bf', label: 'Black Flash', color: '#dc2626', fx: 'lightning', tagline: 'Spatial Distortion (黒閃)', stats: { Power: 94, Speed: 95, Energy: 88, Range: 72 } }
        ],
        abilities: [
          { name: 'Divergent Fist', type: 'impact', desc: 'Delivers twin impact waves with delayed cursed energy resonance.' },
          { name: 'Black Flash Chain (黒閃)', type: 'lightning', desc: 'Amplifies raw strike force to the 2.5th power in black-red sparks.' }
        ]
      },
      {
        id: 'yuta',
        name: 'Yuta Okkotsu',
        epithet: 'Special Grade • Queen of Curses',
        jp: '乙骨 憂太',
        image: null,
        accent: '#a855f7',
        description:
          'Special Grade sorcerer partnered with Rika Orimoto, possessing boundless cursed energy reserves and the ability to mimic enemy techniques.',
        defaultForm: 'love',
        forms: [
          { id: 'love', label: 'Mutual Love', color: '#a855f7', fx: 'domain', tagline: 'Domain Expansion • Katana Field', stats: { Power: 96, Speed: 94, Energy: 99, Range: 92 } }
        ],
        abilities: [
          { name: 'Pure Love Beam', type: 'purple', desc: 'Concentrated high-output blast forged alongside Rika.' },
          { name: 'Authentic Mutual Love', type: 'domain', desc: 'Domain lined with infinite katanas holding copied cursed techniques.' }
        ]
      }
    ]
  },

  naruto: {
    id: 'naruto',
    name: 'Naruto World',
    jp: 'ナルト',
    tagline: 'Shinobi Nations • Chakra Modes • Dojutsu',
    accent: '#fb923c',
    characters: [
      {
        id: 'naruto-uzumaki',
        name: 'Naruto Uzumaki',
        epithet: 'Seventh Hokage • Child of Prophecy',
        jp: 'うずまきナルト',
        image: '/assets/anime/naruto_chakra_mode.jpg',
        accent: '#f97316',
        description:
          'Hero of the Hidden Leaf who unified Shinobi nations through sheer resolve. Cycles cleanly from Sage Mode through Six Paths to the overwhelming Baryon Mode.',
        defaultForm: 'baryon',
        forms: [
          { id: 'sage', label: 'Sage Mode', color: '#eab308', fx: 'ring', tagline: 'Nature Energy Mastery', stats: { Power: 86, Speed: 88, Chakra: 90, Range: 86 } },
          { id: 'kcm', label: 'Kurama Mode', color: '#f97316', fx: 'spiral', tagline: 'Nine-Tails Chakra Link', stats: { Power: 94, Speed: 96, Chakra: 98, Range: 94 } },
          { id: 'baryon', label: 'Baryon Mode', color: '#ef4444', fx: 'fire', tagline: 'Nuclear Chakra Fusion', stats: { Power: 100, Speed: 100, Chakra: 100, Range: 92 } }
        ],
        abilities: [
          { name: 'Wind Style: Rasenshuriken', type: 'spiral', desc: 'Microscopic spinning vortex shredding targets at the cellular level.' },
          { name: 'Six Paths: Tailed Beast Bomb', type: 'impact', desc: 'Colossal dense chakra sphere detonating with shockwave rings.' },
          { name: 'Baryon Mode Strike', type: 'fire', desc: 'Fuses Naruto & Kurama chakra for blinding solar-red velocity.' }
        ]
      },
      {
        id: 'sasuke',
        name: 'Sasuke Uchiha',
        epithet: 'Shadow Hokage • Rinnegan',
        jp: 'うちはサスケ',
        image: '/assets/anime/sasuke_lightning_armor.jpg',
        accent: '#8b5cf6',
        description:
          'Master of Eternal Mangekyo Sharingan and Rinnegan. Pairs lightning-speed Chidori strikes with violet Susanoo armor and black Amaterasu flames.',
        defaultForm: 'susanoo',
        forms: [
          { id: 'chidori', label: 'Chidori', color: '#38bdf8', fx: 'lightning', tagline: 'Lightning Blade Overdrive', stats: { Power: 90, Speed: 96, Chakra: 88, Range: 78 } },
          { id: 'susanoo', label: 'Susanoo', color: '#8b5cf6', fx: 'domain', tagline: 'Indra’s Arrow • Rinnegan', stats: { Power: 98, Speed: 96, Chakra: 96, Range: 99 } }
        ],
        abilities: [
          { name: 'Amaterasu', type: 'purple', desc: 'Unextinguishable jet-black flames burning straight through matter.' },
          { name: 'Indra’s Arrow', type: 'lightning', desc: 'Lightning-charged Susanoo bow piercing straight across the horizon.' }
        ]
      },
      {
        id: 'itachi',
        name: 'Itachi Uchiha',
        epithet: 'Prodigy of the Leaf',
        jp: 'うちはイタチ',
        image: '/assets/anime/itachi_crimson_moon.jpg',
        accent: '#dc2626',
        description:
          'Tactical genius and master of Mangekyo Genjutsu. Traps opponents in Tsukuyomi where 72 hours unfold inside a single second.',
        defaultForm: 'tsukuyomi',
        forms: [
          { id: 'tsukuyomi', label: 'Tsukuyomi', color: '#dc2626', fx: 'spiral', tagline: 'Crimson Sharingan Illusion', stats: { Power: 92, Speed: 95, Chakra: 88, Range: 94 } }
        ],
        abilities: [
          { name: 'Tsukuyomi (月読)', type: 'domain', desc: 'Bends time and space inside a blood-red genjutsu horizon.' },
          { name: 'Totsuka Blade & Yata Mirror', type: 'slash', desc: 'Ethereal sealing sword paired with an omnidirectional reflective shield.' }
        ]
      },
      {
        id: 'madara',
        name: 'Madara Uchiha',
        epithet: 'Ghost of the Uchiha',
        jp: 'うちはマダラ',
        image: null,
        accent: '#6366f1',
        description:
          'Legendary founder of the Hidden Leaf whose Perfect Susanoo slices mountains in half with effortless sword sweeps.',
        defaultForm: 'meteor',
        forms: [
          { id: 'meteor', label: 'Ten-Tails', color: '#6366f1', fx: 'impact', tagline: 'Tengai Shinsei • Meteor', stats: { Power: 100, Speed: 95, Chakra: 100, Range: 100 } }
        ],
        abilities: [
          { name: 'Tengai Shinsei (Heaven Concealed)', type: 'impact', desc: 'Pulls twin colossal meteors directly down from orbit.' },
          { name: 'Perfect Susanoo Slash', type: 'slash', desc: 'Giant azure blade whose shockwave alone bisects mountain peaks.' }
        ]
      }
    ]
  },

  'solo-leveling': {
    id: 'solo-leveling',
    name: 'Solo Leveling World',
    jp: '나 혼자만 레벨업',
    tagline: 'Shadow Monarch • Dungeons • Infinite Legion',
    accent: '#a855f7',
    characters: [
      {
        id: 'jinwoo',
        name: 'Sung Jin-Woo',
        epithet: 'Shadow Monarch • Ashborn’s Heir',
        jp: '성진우 (그림자 군주)',
        image: '/assets/anime/sung_jinwoo_arise_1790663672831.jpg',
        accent: '#a855f7',
        description:
          'Once the weakest E-Rank hunter, now the sovereign of death commanding millions of immortal shadow soldiers with a single decree: "ARISE".',
        defaultForm: 'monarch',
        forms: [
          { id: 'assassin', label: 'Shadow Blades', color: '#6366f1', fx: 'slash', tagline: 'Kamish’s Wrath Dual Daggers', stats: { Power: 95, Speed: 99, Mana: 94, Range: 82 } },
          { id: 'monarch', label: 'ARISE (Monarch)', color: '#a855f7', fx: 'arise', tagline: 'Shadow Extraction • Sovereign', stats: { Power: 100, Speed: 100, Mana: 100, Range: 100 } }
        ],
        abilities: [
          { name: 'ARISE (일어나라)', type: 'arise', desc: 'Extracts the souls of fallen enemies into immortal violet shadow soldiers.' },
          { name: 'Monarch’s Domain', type: 'domain', desc: 'Spreads shadow darkness boosting every soldier’s combat output by 50%.' },
          { name: 'Ruler’s Authority', type: 'impact', desc: 'Invisible telekinetic force hurling titans without physical contact.' }
        ]
      },
      {
        id: 'igris',
        name: 'Igris',
        epithet: 'Blood-Red Commander',
        jp: '이그리트',
        image: '/assets/anime/igris_shadow_knight.jpg',
        accent: '#e11d48',
        description:
          'Jin-Woo’s most loyal knight commander, wielding a blazing greatsword fueled by silent precision and relentless shadow speed.',
        defaultForm: 'marshal',
        forms: [
          { id: 'marshal', label: 'Marshal Knight', color: '#e11d48', fx: 'slash', tagline: 'Crimson Shadow Greatsword', stats: { Power: 94, Speed: 96, Mana: 90, Range: 84 } }
        ],
        abilities: [
          { name: 'Demon King’s Longsword', type: 'triple-slash', desc: 'Cleaves entire formations in crimson shadow lightning.' },
          { name: 'Silent Execution', type: 'slash', desc: 'Zero-telegraph vertical draw ending duels instantaneously.' }
        ]
      },
      {
        id: 'beru',
        name: 'Beru',
        epithet: 'Marshal • Former Ant King',
        jp: '베르',
        image: null,
        accent: '#8b5cf6',
        description:
          'Fierce shadow marshal gifted with monstrous flight velocity, rapid regeneration, and venomous claw combos.',
        defaultForm: 'ant-king',
        forms: [
          { id: 'ant-king', label: 'Shadow Marshal', color: '#8b5cf6', fx: 'lightning', tagline: 'Hyper-Velocity Claws', stats: { Power: 95, Speed: 99, Mana: 92, Range: 78 } }
        ],
        abilities: [
          { name: 'Venom Fang Flurry', type: 'lightning', desc: 'Blinding blitz of violet claw strikes overwhelming even S-Rank guards.' },
          { name: 'Shadow Regeneration', type: 'arise', desc: 'Instant reconstruction drawn directly from the Monarch’s mana pool.' }
        ]
      },
      {
        id: 'bellion',
        name: 'Bellion',
        epithet: 'Grand Marshal of the Shadow Army',
        jp: '벨리온',
        image: null,
        accent: '#6366f1',
        description:
          'First-born shadow born directly from the World Tree, wielding a colossal whip-sword capable of splitting sky-high fortresses.',
        defaultForm: 'grand',
        forms: [
          { id: 'grand', label: 'Grand Marshal', color: '#6366f1', fx: 'triple-slash', tagline: 'Winged Sovereign General', stats: { Power: 99, Speed: 96, Mana: 97, Range: 96 } }
        ],
        abilities: [
          { name: 'Whip-Blade Tempest', type: 'triple-slash', desc: 'Segmented greatsword expanding into a sweeping cyclone of steel.' },
          { name: 'Skywing Charge', type: 'arise', desc: 'Descends from above flanked by thousands of winged shadow knights.' }
        ]
      }
    ]
  }
}
