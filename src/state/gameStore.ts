import { SaveState } from '../types';
import { DEFAULT_CHARACTERS, DEFAULT_LOFT_DECORATION, xpForLevel } from '../data/catalog';

const STORAGE_KEY = 'toca_boca_rana_save_v4';

export const DEFAULT_PARENT_PASSWORD = 'RANA2026';

export function createInitialSave(): SaveState {
  return {
    version: 1,
    language: 'en',
    credits: 300,
    xp: 0,
    level: 1,
    parentPassword: DEFAULT_PARENT_PASSWORD,
    musicEnabled: true,
    sfxEnabled: true,
    dayTime: 'day',
    unlockedDistricts: ['bop_city'],
    unlockedPacks: [],
    discoveredCrumpets: [],
    claimedGiftsCount: 0,
    characters: DEFAULT_CHARACTERS,
    roomDecorations: {
      rana_loft: DEFAULT_LOFT_DECORATION,
      royal_mansion: {
        wallpaperId: 'lavender_clouds',
        floorId: 'pink_carpet',
        furniture: [
          { uid: 'v1', catalogId: 'bed_pink', x: 160, y: 310 },
          { uid: 'v2', catalogId: 'rana_photo', x: 220, y: 110, photoSrc: './photos/gallery/rana_15.jpg' },
          { uid: 'v3', catalogId: 'rana_photo', x: 760, y: 110, photoSrc: './photos/gallery/rana_14.jpg' },
          { uid: 'v4', catalogId: 'tv_smart', x: 750, y: 265, isOn: true },
          { uid: 'v5', catalogId: 'sofa_mint', x: 640, y: 315 },
          { uid: 'v6', catalogId: 'table_wood', x: 1260, y: 320 },
        ],
      },
    },
    questProgress: {},
    claimedQuests: [],
    visitedLocations: ['rana_loft'],
    snapshots: [],
    favoriteRanaFace: './photos/faces/rana_animated_face.webp',
  };
}

export function loadSave(): SaveState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialSave();
    const parsed = JSON.parse(raw) as Partial<SaveState>;
    const base = createInitialSave();
    return {
      ...base,
      ...parsed,
      language: 'en',
      characters: parsed.characters && parsed.characters.length > 0 ? parsed.characters : base.characters,
      roomDecorations: { ...base.roomDecorations, ...(parsed.roomDecorations || {}) },
    };
  } catch {
    return createInitialSave();
  }
}

export function persistSave(state: SaveState) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore storage quota errors gracefully
  }
}

export function applyXpAndLevel(
  currentXp: number,
  currentLevel: number,
  gainXp: number
): { xp: number; level: number; leveledUp: boolean; bonusCredits: number } {
  let xp = currentXp + gainXp;
  let level = currentLevel;
  let leveledUp = false;
  let bonusCredits = 0;

  while (level < 30 && xp >= xpForLevel(level)) {
    xp -= xpForLevel(level);
    level += 1;
    leveledUp = true;
    bonusCredits += 100 + level * 15;
  }

  return { xp, level, leveledUp, bonusCredits };
}
