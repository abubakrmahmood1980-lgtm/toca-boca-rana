export type Language = 'ku' | 'en';

export type Expression =
  | 'happy'
  | 'laugh'
  | 'surprised'
  | 'sleepy'
  | 'silly'
  | 'love'
  | 'cool'
  | 'grumpy';

export type CharacterAction = 'idle' | 'dance' | 'jump' | 'wave' | 'spin' | 'sit';

export type FaceMode = 'photo' | 'cartoon';

export interface CharacterProfile {
  id: string;
  name: string;
  nameKu: string;
  isMain?: boolean;
  isPet?: boolean;
  isCrumpet?: boolean;
  petEmoji?: string;
  petColor?: string;
  faceMode: FaceMode;
  photoFace?: string; // e.g. './photos/faces/rana_face_01.png'
  skinColor: string;
  hairStyle: string;
  hairColor: string;
  outfit: string;
  outfitColor: string;
  glasses: string;
  hat: string;
  bag: string;
  size: 'toddler' | 'kid' | 'teen' | 'adult';
  defaultExpression: Expression;
}

export interface SceneCharacter {
  instanceId: string;
  profileId: string;
  x: number;
  y: number;
  expression: Expression;
  action: CharacterAction;
  leftHandItemId?: string | null;
  rightHandItemId?: string | null;
  facingLeft?: boolean;
  eating?: boolean;
}

export type ItemCategory =
  | 'food'
  | 'drink'
  | 'toy'
  | 'outfit'
  | 'hat'
  | 'glasses'
  | 'tool'
  | 'instrument'
  | 'pet'
  | 'crumpet'
  | 'decor'
  | 'gift';

export interface GameItem {
  id: string;
  name: string;
  nameKu: string;
  emoji: string;
  category: ItemCategory;
  x: number;
  y: number;
  color?: string;
  image?: string;
  outfitId?: string;
  outfitColor?: string;
  hatId?: string;
  glassesId?: string;
  sound?: string;
  recipeTag?: string;
  crumpetId?: string;
  heldBy?: string | null;
}

export interface PlacedFurniture {
  uid: string;
  catalogId: string;
  x: number;
  y: number;
  flipped?: boolean;
  photoSrc?: string;
  isOn?: boolean;
}

export interface RoomDecoration {
  wallpaperId: string;
  floorId: string;
  furniture: PlacedFurniture[];
}

export interface DistrictDef {
  id: string;
  name: string;
  nameKu: string;
  subtitle: string;
  subtitleKu: string;
  color: string;
  accentColor: string;
  musicTrack: MusicTrack;
  cost: number;
  requiredLevel: number;
  x: number; // map position %
  y: number;
  icon: string;
  locations: LocationDef[];
}

export interface LocationDef {
  id: string;
  districtId: string;
  name: string;
  nameKu: string;
  icon: string;
  customizable?: boolean;
  theme: string;
  wallColor: string;
  wallAccent: string;
  floorColor: string;
  floorPattern: 'wood' | 'tile' | 'grass' | 'carpet' | 'neon' | 'space' | 'sand';
  rooms: RoomZone[];
  initialItems: Omit<GameItem, 'id'>[];
  secret?: {
    id: string;
    x: number;
    y: number;
    label: string;
    labelKu: string;
    triggerIcon: string;
    crumpetId: string;
  };
  interactiveSpots: InteractiveSpot[];
}

export interface RoomZone {
  title: string;
  titleKu: string;
  startX: number;
  width: number;
  wallBg: string;
  accentBg: string;
}

export interface InteractiveSpot {
  id: string;
  type:
    | 'lamp'
    | 'faucet'
    | 'tv'
    | 'cooker'
    | 'gift_machine'
    | 'bed'
    | 'sofa'
    | 'instrument'
    | 'claw_machine'
    | 'chalkboard'
    | 'photo_wall'
    | 'cauldron'
    | 'carousel'
    | 'fountain'
    | 'hair_chair'
    | 'fridge'
    | 'makeup_station'
    | 'cake_station'
    | 'xray_machine'
    | 'cockpit';
  x: number;
  y: number;
  width: number;
  height: number;
  label: string;
  labelKu: string;
  emoji: string;
  color: string;
  note?: number;
}

export interface CrumpetDef {
  id: string;
  name: string;
  nameKu: string;
  emoji: string;
  color: string;
  accent: string;
  hint: string;
  hintKu: string;
  method: 'hidden' | 'recipe';
  locationId?: string;
  recipeTags?: [string, string];
}

export interface QuestDef {
  id: string;
  title: string;
  titleKu: string;
  icon: string;
  rewardCredits: number;
  rewardXp: number;
  goalType:
    | 'eat'
    | 'cook'
    | 'gift'
    | 'crumpet'
    | 'decorate'
    | 'character'
    | 'dress'
    | 'music'
    | 'photo'
    | 'visit'
    | 'claw';
  target: number;
}

export interface ShopPack {
  id: string;
  category: 'district' | 'furniture' | 'outfit' | 'pet';
  name: string;
  nameKu: string;
  description: string;
  descriptionKu: string;
  icon: string;
  color: string;
  cost: number;
  districtId?: string;
}

export type MusicTrack =
  | 'title'
  | 'bop_city'
  | 'ok_street'
  | 'voxella'
  | 'morning_meadows'
  | 'villa'
  | 'space';

export interface SaveState {
  version: number;
  language: Language;
  credits: number;
  xp: number;
  level: number;
  parentPassword: string;
  musicEnabled: boolean;
  sfxEnabled: boolean;
  dayTime: 'day' | 'sunset' | 'night';
  unlockedDistricts: string[];
  unlockedPacks: string[];
  discoveredCrumpets: string[];
  claimedGiftsCount: number;
  characters: CharacterProfile[];
  roomDecorations: Record<string, RoomDecoration>;
  questProgress: Record<string, number>;
  claimedQuests: string[];
  visitedLocations: string[];
  snapshots: { id: string; locationName: string; timestamp: number; caption: string; photo?: string }[];
  favoriteRanaFace: string;
}
