/**
 * Portfolio Content & Data Layer
 * ------------------------------
 * All profile info, projects, Minecraft mods, experience timeline,
 * skills, certifications, and editable contact placeholders live here.
 */
(function (global) {
  'use strict';

  const ASSETS = global.PORTFOLIO_ASSETS;

  global.PORTFOLIO_DATA = {
    profile: {
      displayName: 'PARTH CHAVAN',
      fullName: 'Parth Ajaykumar Chavan',
      monogram: 'PC',
      headlineRoles: 'Game Developer | Gameplay Programmer | Game Designer',
      intro:
        "I'm a Game Developer passionate about building interactive experiences, developing gameplay systems, and bringing creative game ideas to life. I work with Unity and Unreal Engine, with additional experience in Java-based Minecraft mod development.",
      availabilityStatus: 'Available for Game Dev & Gameplay Programming Roles (Editable)',
      educationSummary: {
        degree: 'Bachelor of Computer Applications (BCA) in Game Development',
        university: 'Ajeenkya DY Patil University',
        graduationYear: '2026'
      },
      aboutOverview:
        'I enjoy bridging programming logic and creative game design — turning ideas into responsive player interactions, cohesive game systems, and playable builds.',
      aboutExperiences: [
        'Developing gameplay mechanics',
        'Implementing player interactions',
        'Building game systems',
        'Working with Unity and Unreal Engine',
        'Creating Minecraft mods from scratch',
        'Working with teams on game projects',
        'Game mechanics and level design',
        'Working with both visual scripting and traditional programming'
      ]
    },

    /**
     * Featured Projects (Displayed in the Interactive Project Explorer)
     * Update links (githubUrl, itchUrl, externalUrl) when ready; null keeps a clean editable placeholder.
     */
    projects: [
      {
        id: 'tatya',
        featured: true,
        badge: 'FEATURED · IGDC SHOWCASE',
        title: 'TATYA',
        genre: 'Horror',
        engine: 'Unity',
        technologies: ['Unity', 'C#', 'Gameplay Systems', 'Interaction Pipeline'],
        teamType: 'Team',
        teamSize: '5 members (3 developers and 2 artists)',
        role: 'Gameplay & Systems Developer',
        shortDescription: 'Tatya is a horror game inspired by Tatya Vinchu.',
        overview:
          'Tatya is a horror game inspired by Tatya Vinchu, built by a 5-member team (3 developers and 2 artists) and showcased at IGDC.',
        mechanics: [
          'First-person/player movement and camera control tuned for horror pacing.',
          'Item pickup, inspection, and environmental interaction pipeline.',
          'Crafting table workflow combining collected items via crafting recipes.',
          'Triggered jumpscare sequences integrated with gameplay progression.'
        ],
        contributions: [
          'Developed the interaction pipeline.',
          'Implemented item interaction systems.',
          'Implemented jumpscare mechanics.',
          'Developed the crafting table system.',
          'Implemented crafting recipes.',
          'Worked on player movement.',
          'Worked on the camera system.'
        ],
        highlights: [
          'Showcased at IGDC (India Game Developer Conference).',
          'Collaborated in a 5-member multidisciplinary team of 3 developers and 2 artists.'
        ],
        detailSections: [
          { title: 'Game Overview', type: 'overview' },
          { title: 'Gameplay Mechanics', type: 'mechanics' },
          { title: 'My Technical Contributions', type: 'contributions' },
          { title: 'Development Highlights', type: 'highlights' }
        ],
        skillsUsed: [
          'Unity',
          'C#',
          'Gameplay Programming',
          'Game Mechanics',
          'Player Interaction Systems',
          'Game Systems Development',
          'Unity Development',
          'Visual Studio',
          'Git / GitHub'
        ],
        media: ASSETS.projects.tatya,
        links: {
          playable: null,
          repo: null
        }
      },
      {
        id: 'marbles',
        featured: false,
        badge: 'UNREAL ENGINE · NARRATIVE',
        title: 'MARBLES',
        genre: 'Horror / Narrative',
        engine: 'Unreal Engine',
        technologies: ['Unreal Engine', 'Unreal Engine Blueprints', 'C++'],
        teamType: 'Team / Collaborative',
        teamSize: 'Narrative & Gameplay Focus',
        role: 'Game Design, Narrative Design & Gameplay Developer',
        shortDescription:
          'A narrative-focused horror project developed using Unreal Engine.',
        overview:
          'Marbles is a narrative-focused horror project developed in Unreal Engine, combining atmospheric storytelling with Blueprint-driven gameplay and C++ implementation.',
        mechanics: [
          'Narrative-driven horror progression and atmospheric scene presentation.',
          'Gameplay interactions built with Unreal Engine Blueprints and supporting C++.'
        ],
        contributions: [
          'Game design.',
          'Narrative design.',
          'Gameplay development.',
          'Working with Unreal Engine Blueprints.',
          'Some C++ implementation.'
        ],
        highlights: [
          'Combines creative game and narrative design with Unreal Engine Blueprints and C++ implementation.'
        ],
        skillsUsed: [
          'Unreal Engine',
          'C++',
          'Gameplay Programming',
          'Game Design',
          'Level Design',
          'Unreal Engine Blueprints',
          'Visual Studio',
          'Git / GitHub'
        ],
        media: ASSETS.projects.marbles,
        links: {
          playable: null,
          repo: null
        }
      },
      {
        id: 'memories',
        featured: false,
        badge: '2D MYSTERY · TEAM OF 3',
        title: 'MEMORIES',
        genre: '2D Detective / Mystery',
        engine: 'Unity',
        technologies: ['Unity', 'C#', '2D Systems'],
        teamType: 'Team',
        teamSize: '3 members',
        role: 'Team Member / Unity Developer',
        shortDescription:
          'A 2D detective mystery game involving rituals and investigation.',
        overview:
          'Memories is a 2D detective mystery game involving rituals and investigation, developed in Unity by a 3-member team.',
        mechanics: [
          'Investigation-focused 2D mystery gameplay centered around rituals.'
        ],
        contributions: [
          'Developed in Unity as part of a 3-member team.',
          'Investigation & ritual-mystery project showcase (placeholders ready for final media and notes).'
        ],
        highlights: [
          'Built collaboratively in Unity with a 3-member team.'
        ],
        skillsUsed: [
          'Unity',
          'C#',
          'Unity Development',
          'Game Design',
          'Game Prototyping',
          'Git / GitHub'
        ],
        media: ASSETS.projects.memories,
        links: {
          playable: null,
          repo: null
        }
      },
      {
        id: 'egg-rise',
        featured: false,
        badge: 'SOLO PROJECT · 3D PLATFORMER',
        title: 'EGG RISE',
        genre: '3D Platformer',
        engine: 'Unity',
        technologies: ['Unity', 'C#', 'Ability System', 'Banner & Rewarded Ads'],
        teamType: 'Solo',
        teamSize: 'Solo project',
        role: 'Solo Developer',
        shortDescription: 'A recreation of an older-style 3D game.',
        overview:
          'Egg Rise is a solo-developed 3D platformer recreating an older-style 3D game, complete with character skins, an ability system, and banner + rewarded advertisement integration.',
        mechanics: [
          'Classic-inspired 3D platforming gameplay built from start to finish.',
          'Selectable character skins and an integrated player ability system.',
          'Banner advertisements and rewarded advertisements (uses banner and rewarded ads, not interstitial ads).'
        ],
        contributions: [
          'Developed the game independently.',
          'Implemented different character skins.',
          'Implemented an ability system.',
          'Integrated banner advertisements.',
          'Integrated rewarded advertisements (no interstitial ads).'
        ],
        highlights: [
          'End-to-end solo execution covering core 3D platforming, abilities, skins, and non-interstitial ad integration.'
        ],
        skillsUsed: [
          'Unity',
          'C#',
          'Gameplay Programming',
          'Game Mechanics',
          'Game Systems Development',
          'Unity Development',
          'Visual Studio',
          'Visual Studio Code'
        ],
        media: ASSETS.projects['egg-rise'],
        links: {
          playable: null,
          repo: null
        }
      },
      {
        id: 'kinda-hard',
        featured: false,
        badge: 'SOLO PROJECT · 3 LEVELS',
        title: 'KINDA HARD',
        genre: 'Rage Platformer / Ninja Platformer',
        engine: 'Unity',
        technologies: ['Unity', 'C#', 'Level Design'],
        teamType: 'Solo',
        teamSize: 'Solo project',
        role: 'Solo Developer & Level Designer',
        shortDescription:
          'A challenging ninja-themed platformer consisting of three levels.',
        overview:
          'Kinda Hard is a solo-developed ninja-themed rage platformer spanning three levels focused on platforming precision, level-based game design, and challenge pacing.',
        mechanics: [
          'Challenging ninja-themed platforming across three distinct levels.',
          'Level-based progression designed around player experience and challenge.'
        ],
        contributions: [
          'Solo development from concept to playable build.',
          'Platforming gameplay implementation.',
          'Level-based game design across three levels.',
          'Player experience and challenge design.'
        ],
        highlights: [
          'Demonstrates solo ownership of platforming feel, level structure, and challenge tuning.'
        ],
        skillsUsed: [
          'Unity',
          'C#',
          'Gameplay Programming',
          'Game Mechanics',
          'Game Design',
          'Level Design',
          'Game Prototyping',
          'Unity Development'
        ],
        media: ASSETS.projects['kinda-hard'],
        links: {
          playable: null,
          repo: null
        }
      },
      {
        id: 'minecraft-mods',
        featured: false,
        badge: 'JAVA · FORGE · GECKOLIB',
        title: 'MINECRAFT MOD DEVELOPMENT',
        genre: 'Java Modding / Custom Gameplay Systems',
        engine: 'Minecraft Forge (Java)',
        technologies: ['Java', 'Minecraft Forge', 'GeckoLib', 'Blockbench'],
        teamType: 'Professional / Custom',
        teamSize: 'Craftify Productions & Independent Mods',
        role: 'Mod Developer (Head Mod Dev Intern at Craftify Productions)',
        shortDescription:
          'Creating custom Minecraft mods from scratch using Java, Minecraft Forge, and GeckoLib — including custom mobs, items, blocks, crafting, and gameplay mechanics.',
        overview:
          'Alongside Unity and Unreal Engine projects, I build Java-based Minecraft mods from scratch using Minecraft Forge and GeckoLib, including professional mod development work at Craftify Productions.',
        mechanics: [
          'Custom items, blocks, entities, and mobs integrated with GeckoLib.',
          'Custom gameplay mechanics, crafting systems, and Java-driven game logic.',
          'Mod integration, debugging, and troubleshooting across project builds.'
        ],
        contributions: [
          'Java-based mod development from scratch with Minecraft Forge.',
          'Custom items, custom blocks, and custom entities/mobs.',
          'Custom gameplay mechanics, crafting systems, and game logic.',
          'Working with GeckoLib for animated entities and custom experiences.',
          'Mod integration, debugging, and troubleshooting.'
        ],
        highlights: [
          'Current professional experience as Head Mod Dev (Internship) at Craftify Productions (April 2026 – Present).'
        ],
        skillsUsed: [
          'Java',
          'Gameplay Programming',
          'Game Mechanics',
          'Game Systems Development',
          'Minecraft Forge Mod Development',
          'Blockbench',
          'IntelliJ IDEA',
          'Git / GitHub'
        ],
        media: ASSETS.projects['minecraft-mods'],
        links: {
          playable: null,
          repo: null
        }
      }
    ],

    /**
     * Modular Minecraft Mod Entries
     * Add individual mod projects here anytime without rebuilding the UI.
     */
    minecraftMods: [
      {
        id: 'mod-slot-1',
        title: 'Custom Entities & Mobs Showcase',
        status: 'Placeholder Slot — Ready to Customize',
        tech: ['Java', 'Minecraft Forge', 'GeckoLib', 'Blockbench'],
        summary:
          'Dedicated slot for custom mob AI, GeckoLib animations, and entity behaviors built from scratch.',
        media: ASSETS.projects['minecraft-mods'].screenshots[0]
      },
      {
        id: 'mod-slot-2',
        title: 'Custom Items, Blocks & Crafting Systems',
        status: 'Placeholder Slot — Ready to Customize',
        tech: ['Java', 'Minecraft Forge', 'Blockbench'],
        summary:
          'Dedicated slot for custom items, blocks, and custom crafting mechanics.',
        media: ASSETS.projects['minecraft-mods'].screenshots[1]
      },
      {
        id: 'mod-slot-3',
        title: 'Custom Gameplay Mechanics & Game Logic',
        status: 'Placeholder Slot — Ready to Customize',
        tech: ['Java', 'Minecraft Forge', 'Mod Integration'],
        summary:
          'Dedicated slot for custom gameplay systems, mod integration, and technical debugging.',
        media: ASSETS.projects['minecraft-mods'].screenshots[2]
      }
    ],

    /**
     * Professional Experience
     * Dynamic duration is computed from `startYear` and `startMonth` (1-indexed) to today.
     */
    experience: [
      {
        id: 'craftify-productions',
        company: 'Craftify Productions',
        position: 'Head Mod Dev (Internship)',
        startLabel: 'April 2026',
        startYear: 2026,
        startMonth: 4,
        isCurrent: true,
        statusLabel: 'Present',
        responsibilities: [
          'Minecraft mod development from scratch.',
          'Java development.',
          'Developing custom game mechanics.',
          'Implementing mod features.',
          'Working on Minecraft development projects.',
          'Handling development tasks and technical implementation.'
        ]
      }
    ],

    optionalFreelance: {
      enabled: true,
      title: 'Freelance Video Editing Experience',
      badge: 'Optional / Editable Section',
      datesPlaceholder: '[Editable Employment Dates — e.g. Month YYYY – Month YYYY]',
      summaryPlaceholder:
        '[Editable Details: Add project types, editing tools, and responsibilities here if you wish to include video editing work.]'
    },

    /**
     * Developer Timeline (Animated Timeline combining Education, Experience & Milestones)
     */
    timeline: [
      {
        id: 'tl-edu',
        category: 'Education',
        date: 'Graduated 2026',
        title: 'BCA in Game Development — Ajeenkya DY Patil University',
        description:
          'Completed Bachelor of Computer Applications (BCA) in Game Development, focusing on both technical programming and creative game design.'
      },
      {
        id: 'tl-projects',
        category: 'Projects',
        date: 'Unity & Unreal Projects',
        title: 'Tatya (IGDC), Marbles, Memories, Egg Rise & Kinda Hard',
        description:
          'Built solo and team-based games across Unity and Unreal Engine, spanning horror, narrative, 2D detective mystery, and 3D/ninja platformers.'
      },
      {
        id: 'tl-craftify',
        category: 'Experience',
        date: 'April 2026 — Present',
        title: 'Head Mod Dev (Internship) — Craftify Productions',
        description:
          'Developing Java-based Minecraft Forge mods from scratch, implementing custom mechanics, mod features, and technical systems.'
      }
    ],

    /**
     * Interactive Skills Matrix
     * Note: No invented years, ratings, or percentages.
     */
    skillCategories: [
      {
        id: 'engines',
        name: 'Game Engines',
        skills: [
          {
            name: 'Unity',
            description:
              'Primary engine used across team and solo projects for 2D/3D gameplay systems, interactions, and mechanics.',
            projects: ['tatya', 'memories', 'egg-rise', 'kinda-hard']
          },
          {
            name: 'Unreal Engine',
            description:
              'Used for narrative horror development combining Unreal Engine Blueprints with C++ implementation.',
            projects: ['marbles']
          }
        ]
      },
      {
        id: 'languages',
        name: 'Programming Languages',
        skills: [
          {
            name: 'C#',
            description:
              'Used in Unity for player controllers, interaction pipelines, crafting systems, abilities, and gameplay logic.',
            projects: ['tatya', 'memories', 'egg-rise', 'kinda-hard']
          },
          {
            name: 'C++',
            description:
              'Used in Unreal Engine alongside Blueprints for gameplay implementation in Marbles.',
            projects: ['marbles']
          },
          {
            name: 'Java',
            description:
              'Used from scratch for Minecraft Forge mod development, custom entities, mechanics, and Craftify Productions work.',
            projects: ['minecraft-mods']
          }
        ]
      },
      {
        id: 'gamedev',
        name: 'Game Development',
        skills: [
          {
            name: 'Gameplay Programming',
            description: 'Building responsive core loops, player controls, and moment-to-moment mechanics.',
            projects: ['tatya', 'marbles', 'egg-rise', 'kinda-hard', 'minecraft-mods']
          },
          {
            name: 'Game Mechanics',
            description: 'Designing and implementing interactive mechanics from crafting tables to platforming abilities.',
            projects: ['tatya', 'egg-rise', 'kinda-hard', 'minecraft-mods']
          },
          {
            name: 'Player Interaction Systems',
            description: 'Interaction pipelines, item pickups, crafting tables, and environmental triggers.',
            projects: ['tatya']
          },
          {
            name: 'Game Systems Development',
            description: 'Modular systems such as crafting recipes, ability systems, and custom mod logic.',
            projects: ['tatya', 'egg-rise', 'minecraft-mods']
          },
          {
            name: 'Game Design',
            description: 'Shaping game feel, narrative direction, challenge tuning, and player experience.',
            projects: ['marbles', 'memories', 'kinda-hard']
          },
          {
            name: 'Level Design',
            description: 'Crafting horror spaces and multi-level platforming challenges.',
            projects: ['marbles', 'kinda-hard']
          },
          {
            name: 'Game Prototyping',
            description: 'Rapidly turning game concepts into playable mechanics and vertical slices.',
            projects: ['memories', 'kinda-hard']
          },
          {
            name: 'Unity Development',
            description: 'End-to-end game development workflows in Unity across horror, mystery, and platformers.',
            projects: ['tatya', 'memories', 'egg-rise', 'kinda-hard']
          },
          {
            name: 'Unreal Engine Blueprints',
            description: 'Visual scripting gameplay and narrative sequences in Unreal Engine.',
            projects: ['marbles']
          },
          {
            name: 'Minecraft Forge Mod Development',
            description: 'Custom items, blocks, entities/mobs with GeckoLib, crafting systems, and debugging.',
            projects: ['minecraft-mods']
          }
        ]
      },
      {
        id: 'tools',
        name: 'Tools',
        skills: [
          {
            name: 'Blockbench',
            description: 'Modeling and preparing custom blocks, items, and GeckoLib entities for Minecraft mods.',
            projects: ['minecraft-mods']
          },
          {
            name: 'Visual Studio',
            description: 'IDE for C# Unity debugging and C++ Unreal Engine development.',
            projects: ['tatya', 'marbles', 'egg-rise']
          },
          {
            name: 'Visual Studio Code',
            description: 'Lightweight editor for scripts, web tooling, and configuration.',
            projects: ['egg-rise']
          },
          {
            name: 'IntelliJ IDEA',
            description: 'Primary Java IDE for Minecraft Forge mod development and troubleshooting.',
            projects: ['minecraft-mods']
          },
          {
            name: 'Git / GitHub',
            description: 'Version control and team collaboration across multi-developer projects.',
            projects: ['tatya', 'marbles', 'memories', 'minecraft-mods']
          }
        ]
      },
      {
        id: 'additional',
        name: 'Additional Knowledge',
        skills: [
          {
            name: 'Shader Graph (Basic Knowledge)',
            description: 'Basic foundational understanding of node-based shader workflows in engine.',
            projects: []
          },
          {
            name: 'VFX Concepts (Basic Knowledge)',
            description: 'Basic foundational understanding of visual effects concepts for gameplay feedback.',
            projects: []
          }
        ]
      }
    ],

    /**
     * Education & Certifications
     * Strictly no invented dates or credential IDs.
     */
    certifications: [
      {
        id: 'unity-2d',
        title: 'Unity 2D Development',
        provider: 'Udemy',
        media: ASSETS.certificates['unity-2d']
      },
      {
        id: 'unity-3d',
        title: 'Unity 3D Development',
        provider: 'Udemy',
        media: ASSETS.certificates['unity-3d']
      },
      {
        id: 'unreal-engine',
        title: 'Unreal Engine Development',
        provider: 'Udemy',
        media: ASSETS.certificates['unreal-engine']
      }
    ],

    /**
     * Editable Contact Placeholders (No invented URLs or email addresses)
     */
    contact: {
      emailPlaceholder: '[EDITABLE EMAIL PLACEHOLDER — e.g. your.name@domain.com]',
      linkedinPlaceholder: '[EDITABLE LINKEDIN URL PLACEHOLDER]',
      githubPlaceholder: '[EDITABLE GITHUB URL PLACEHOLDER]',
      resumePlaceholder: '[EDITABLE RESUME PDF PLACEHOLDER]',
      emailHref: null,
      linkedinUrl: null,
      githubUrl: null,
      resumeUrl: ASSETS.profile.resumeUrl
    }
  };
})(window);

