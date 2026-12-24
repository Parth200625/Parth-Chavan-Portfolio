/**
 * Centralized Asset Configuration
 * -------------------------------
 * Update file paths here whenever you drop real screenshots, cover art,
 * gameplay videos, trailers, portrait artwork, or certificates into /assets/.
 *
 * For video slots:
 *   Set `videoSrc` to a local .mp4/.webm path (e.g. "assets/tatya/gameplay.mp4")
 *   or an embed URL when ready. Leave `videoSrc: null` to display the labeled
 *   [GAMEPLAY VIDEO] placeholder cleanly.
 */
(function (global) {
  'use strict';

  global.PORTFOLIO_ASSETS = {
    profile: {
      portrait: {
        src: 'assets/profile/portrait-placeholder.svg',
        alt: 'Placeholder portrait or character artwork for Parth Ajaykumar Chavan',
        label: '[PROFILE PORTRAIT / CHARACTER ARTWORK]'
      },
      resumeUrl: null // Replace with e.g. 'assets/profile/Parth-Chavan-Resume.pdf'
    },

    projects: {
      tatya: {
        cover: {
          src: 'assets/tatya/cover.svg',
          alt: 'Tatya project cover image placeholder',
          label: '[PROJECT COVER IMAGE]'
        },
        screenshots: [
          {
            src: 'assets/tatya/screenshot-1.svg',
            alt: 'Tatya interaction pipeline and crafting table placeholder',
            label: '[GAMEPLAY SCREENSHOT]',
            caption: 'Interaction pipeline & crafting table system placeholder'
          },
          {
            src: 'assets/tatya/screenshot-2.svg',
            alt: 'Tatya camera system and jumpscare placeholder',
            label: '[GAMEPLAY SCREENSHOT]',
            caption: 'Player movement, camera & jumpscare showcase placeholder'
          }
        ],
        video: {
          poster: 'assets/tatya/video-poster.svg',
          videoSrc: null,
          trailerSrc: null,
          label: '[GAMEPLAY VIDEO]',
          caption: 'Tatya gameplay footage & IGDC showcase clip placeholder'
        }
      },

      marbles: {
        cover: {
          src: 'assets/marbles/cover.svg',
          alt: 'Marbles project cover placeholder',
          label: '[PROJECT COVER IMAGE]'
        },
        screenshots: [
          {
            src: 'assets/marbles/screenshot-1.svg',
            alt: 'Marbles environment screenshot placeholder',
            label: '[ENVIRONMENT SCREENSHOTS]',
            caption: 'Unreal Engine horror environment screenshot placeholder'
          },
          {
            src: 'assets/marbles/screenshot-2.svg',
            alt: 'Marbles narrative presentation placeholder',
            label: '[NARRATIVE PRESENTATION]',
            caption: 'Narrative design & Blueprints/C++ gameplay placeholder'
          }
        ],
        video: {
          poster: 'assets/marbles/video-poster.svg',
          videoSrc: null,
          trailerSrc: null,
          label: '[GAMEPLAY FOOTAGE]',
          caption: 'Marbles gameplay footage placeholder'
        }
      },

      memories: {
        cover: {
          src: 'assets/memories/cover.svg',
          alt: 'Memories main game artwork placeholder',
          label: '[MAIN GAME ARTWORK]'
        },
        screenshots: [
          {
            src: 'assets/memories/screenshot-1.svg',
            alt: 'Memories investigation mechanics placeholder',
            label: '[INVESTIGATION MECHANICS]',
            caption: '2D detective investigation & ritual mystery placeholder'
          },
          {
            src: 'assets/memories/screenshot-2.svg',
            alt: 'Memories gameplay screenshot placeholder',
            label: '[GAMEPLAY SCREENSHOTS]',
            caption: 'Case scene & gameplay screenshot placeholder'
          }
        ],
        video: {
          poster: 'assets/memories/video-poster.svg',
          videoSrc: null,
          trailerSrc: null,
          label: '[GAMEPLAY VIDEO]',
          caption: 'Memories gameplay video placeholder'
        }
      },

      'egg-rise': {
        cover: {
          src: 'assets/egg-rise/cover.svg',
          alt: 'Egg Rise cover image placeholder',
          label: '[PROJECT COVER IMAGE]'
        },
        screenshots: [
          {
            src: 'assets/egg-rise/screenshot-1.svg',
            alt: 'Egg Rise character skins and ability system placeholder',
            label: '[GAMEPLAY SCREENSHOT]',
            caption: 'Character skins & ability system placeholder'
          },
          {
            src: 'assets/egg-rise/screenshot-2.svg',
            alt: 'Egg Rise 3D platformer and ad integration placeholder',
            label: '[PROJECT GALLERY]',
            caption: '3D platforming & banner/rewarded ad flow placeholder'
          }
        ],
        video: {
          poster: 'assets/egg-rise/video-poster.svg',
          videoSrc: null,
          trailerSrc: null,
          label: '[GAMEPLAY VIDEO]',
          caption: 'Egg Rise gameplay video placeholder'
        }
      },

      'kinda-hard': {
        cover: {
          src: 'assets/kinda-hard/cover.svg',
          alt: 'Kinda Hard cover image placeholder',
          label: '[PROJECT COVER IMAGE]'
        },
        screenshots: [
          {
            src: 'assets/kinda-hard/screenshot-1.svg',
            alt: 'Kinda Hard ninja level challenge placeholder',
            label: '[GAMEPLAY SCREENSHOT]',
            caption: 'Three-level ninja platforming challenge placeholder'
          },
          {
            src: 'assets/kinda-hard/screenshot-2.svg',
            alt: 'Kinda Hard precision platforming gallery placeholder',
            label: '[PROJECT GALLERY]',
            caption: 'Level-based game & challenge design placeholder'
          }
        ],
        video: {
          poster: 'assets/kinda-hard/video-poster.svg',
          videoSrc: null,
          trailerSrc: null,
          label: '[GAMEPLAY VIDEO]',
          caption: 'Kinda Hard gameplay video placeholder'
        }
      },

      'minecraft-mods': {
        cover: {
          src: 'assets/minecraft-mods/cover.svg',
          alt: 'Minecraft Forge Mod Development cover placeholder',
          label: '[PROJECT COVER IMAGE]'
        },
        screenshots: [
          {
            src: 'assets/minecraft-mods/mobs.svg',
            alt: 'Custom mobs placeholder',
            label: '[CUSTOM MOBS]',
            caption: 'Custom entities & mobs with GeckoLib placeholder'
          },
          {
            src: 'assets/minecraft-mods/items.svg',
            alt: 'Custom items and blocks placeholder',
            label: '[CUSTOM ITEMS]',
            caption: 'Custom items, blocks & crafting systems placeholder'
          },
          {
            src: 'assets/minecraft-mods/mechanics.svg',
            alt: 'Custom gameplay mechanics placeholder',
            label: '[CUSTOM MECHANICS]',
            caption: 'Custom Forge gameplay mechanics & game logic placeholder'
          },
          {
            src: 'assets/minecraft-mods/screenshot-1.svg',
            alt: 'In-game Minecraft mod screenshot placeholder',
            label: '[IN-GAME SCREENSHOTS]',
            caption: 'In-game mod test & debugging screenshot placeholder'
          }
        ],
        video: {
          poster: 'assets/minecraft-mods/video-poster.svg',
          videoSrc: null,
          trailerSrc: null,
          label: '[GAMEPLAY DEMONSTRATIONS]',
          caption: 'Minecraft mod gameplay demonstration placeholder'
        }
      }
    },

    certificates: {
      'unity-2d': {
        src: 'assets/certificates/unity-2d.svg',
        alt: 'Unity 2D Development Udemy certificate placeholder',
        label: '[CERTIFICATE PLACEHOLDER]'
      },
      'unity-3d': {
        src: 'assets/certificates/unity-3d.svg',
        alt: 'Unity 3D Development Udemy certificate placeholder',
        label: '[CERTIFICATE PLACEHOLDER]'
      },
      'unreal-engine': {
        src: 'assets/certificates/unreal-engine.svg',
        alt: 'Unreal Engine Development Udemy certificate placeholder',
        label: '[CERTIFICATE PLACEHOLDER]'
      }
    }
  };
})(window);

