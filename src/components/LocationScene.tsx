import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  Hammer,
  Camera,
  Users,
  Sparkles,
  Trash2,
  RotateCcw,
  FlipHorizontal,
  Check,
  Smile,
  X,
} from 'lucide-react';
import {
  CharacterAction,
  CharacterProfile,
  Expression,
  GameItem,
  InteractiveSpot,
  LocationDef,
  PlacedFurniture,
  RoomDecoration,
  SaveState,
  SceneCharacter,
} from '../types';
import {
  COOKING_RECIPES,
  CRUMPETS,
  DEFAULT_LOFT_DECORATION,
  FLOORS,
  FURNITURE_CATALOG,
  HAIR_COLORS,
  HAIR_STYLES,
  POST_OFFICE_GIFTS,
  RANA_PHOTOS,
  WALLPAPERS,
} from '../data/catalog';
import { t } from '../i18n';
import { soundEngine } from '../audio/soundEngine';
import { TocaCharacter } from './TocaCharacter';
import { TocaFurnitureArt, TocaSpotArt } from './TocaFurnitureArt';
import { TocaItemArt } from './TocaItemArt';
import { CakeBakeryModal, MakeupStudioModal } from './MiniGames';

interface LocationSceneProps {
  location: LocationDef;
  save: SaveState;
  onExit: () => void;
  onUpdateCharacter: (char: CharacterProfile) => void;
  onUpdateDecoration: (locId: string, dec: RoomDecoration) => void;
  onDiscoverCrumpet: (crumpetId: string) => void;
  onReward: (xp: number, credits: number, questGoal?: string, toastText?: string) => void;
  onOpenAlbum: () => void;
  onOpenClawMachine: () => void;
  onSaveSnapshot: (locationName: string) => void;
}

interface FloatingFx {
  id: string;
  x: number;
  y: number;
  text: string;
}

const WORLD_WIDTH = 2120;
const SCENE_HEIGHT = 480;

export const LocationScene: React.FC<LocationSceneProps> = ({
  location,
  save,
  onExit,
  onUpdateCharacter,
  onUpdateDecoration,
  onDiscoverCrumpet,
  onReward,
  onOpenAlbum,
  onOpenClawMachine,
  onSaveSnapshot,
}) => {
  const lang = save.language;
  const scrollRef = useRef<HTMLDivElement>(null);
  const [stageScale, setStageScale] = useState(1);

  useEffect(() => {
    const updateScale = () => {
      if (scrollRef.current) {
        const h = scrollRef.current.clientHeight;
        if (h > 100) setStageScale(h / SCENE_HEIGHT);
      }
    };
    updateScale();
    const ro = new ResizeObserver(updateScale);
    if (scrollRef.current) ro.observe(scrollRef.current);
    return () => ro.disconnect();
  }, []);

  // Scene state
  const [sceneChars, setSceneChars] = useState<SceneCharacter[]>(() => [
    {
      instanceId: 'inst_rana_start',
      profileId: 'rana_main',
      x: 340,
      y: 300,
      expression: 'happy',
      action: 'idle',
      leftHandItemId: null,
      rightHandItemId: null,
    },
    {
      instanceId: 'inst_pet_start',
      profileId: 'pet_fluffy',
      x: 435,
      y: 358,
      expression: 'happy',
      action: 'idle',
    },
  ]);

  const [items, setItems] = useState<GameItem[]>(() =>
    location.initialItems.map((it, idx) => ({ ...it, id: `${location.id}_item_${idx}` }))
  );

  const [selectedCharId, setSelectedCharId] = useState<string | null>(null);
  const [selectedFurnitureUid, setSelectedFurnitureUid] = useState<string | null>(null);
  const [trayOpen, setTrayOpen] = useState(false);
  const [buildMode, setBuildMode] = useState(false);
  const [buildTab, setBuildTab] = useState<'furniture' | 'wall' | 'floor' | 'photos'>('furniture');
  const [lightsDim, setLightsDim] = useState(false);
  const [waterActive, setWaterActive] = useState<Record<string, boolean>>({});
  const [carouselSpinning, setCarouselSpinning] = useState(false);
  const [discoFlash, setDiscoFlash] = useState(false);
  const [secretOpened, setSecretOpened] = useState(false);
  const [cookerBuffer, setCookerBuffer] = useState<Record<string, GameItem | null>>({});
  const [floatingFx, setFloatingFx] = useState<FloatingFx[]>([]);
  const [cameraFlash, setCameraFlash] = useState(false);
  const [weatherMode, setWeatherMode] = useState<'sunny' | 'rainbow' | 'rain' | 'night'>('sunny');
  const [mathQuiz, setMathQuiz] = useState<{ q: string; ans: number; choices: number[] } | null>(null);
  const [showMakeup, setShowMakeup] = useState(false);
  const [showBakery, setShowBakery] = useState(false);

  // Dragging state
  const [dragState, setDragState] = useState<{
    kind: 'char' | 'item' | 'furniture';
    id: string;
    offsetX: number;
    offsetY: number;
    startX: number;
    startY: number;
    moved: boolean;
  } | null>(null);

  // Room decoration for customizable houses
  const decoration: RoomDecoration = save.roomDecorations[location.id] || {
    wallpaperId: 'sky_pastel',
    floorId: 'warm_oak',
    furniture: [],
  };

  // Reset scene items when location changes
  useEffect(() => {
    setItems(location.initialItems.map((it, idx) => ({ ...it, id: `${location.id}_item_${idx}` })));
    setSecretOpened(false);
    setCookerBuffer({});
    setBuildMode(false);
    setSelectedCharId(null);
    setSelectedFurnitureUid(null);
  }, [location.id]);

  const spawnFx = (x: number, y: number, text: string) => {
    const id = `fx_${Date.now()}_${Math.random()}`;
    setFloatingFx((prev) => [...prev, { id, x, y, text }]);
    window.setTimeout(() => {
      setFloatingFx((prev) => prev.filter((f) => f.id !== id));
    }, 1150);
  };

  // All available characters including discovered Crumpets as summonable buddies!
  const allProfiles: CharacterProfile[] = [
    ...save.characters,
    ...save.discoveredCrumpets
      .map((cid) => CRUMPETS.find((c) => c.id === cid))
      .filter((c): c is NonNullable<typeof c> => Boolean(c))
      .map((c) => ({
        id: c.id,
        name: c.name,
        nameKu: c.nameKu,
        isCrumpet: true,
        petEmoji: c.emoji,
        petColor: c.color,
        faceMode: 'cartoon' as const,
        skinColor: c.color,
        hairStyle: 'short',
        hairColor: c.accent,
        outfit: 'casual',
        outfitColor: c.color,
        glasses: 'none',
        hat: 'none',
        bag: 'none',
        size: 'toddler' as const,
        defaultExpression: 'happy' as const,
      })),
  ];

  const getProfile = (profileId: string) => allProfiles.find((p) => p.id === profileId);

  // Coordinate helper relative to the 2120x480 stage
  const getStageCoords = (clientX: number, clientY: number) => {
    const el = scrollRef.current;
    if (!el) return { x: 0, y: 0 };
    const rect = el.getBoundingClientRect();
    const s = Math.max(0.5, stageScale);
    const x = (clientX - rect.left + el.scrollLeft) / s;
    const y = (clientY - rect.top) / s;
    return { x, y };
  };

  const handleStagePointerMove = (e: React.PointerEvent) => {
    if (!dragState) return;
    const pt = getStageCoords(e.clientX, e.clientY);
    const nx = Math.max(25, Math.min(WORLD_WIDTH - 45, pt.x - dragState.offsetX));
    const ny = Math.max(55, Math.min(SCENE_HEIGHT - 45, pt.y - dragState.offsetY));
    const moved = dragState.moved || Math.hypot(pt.x - dragState.startX, pt.y - dragState.startY) > 6;

    if (moved !== dragState.moved) {
      setDragState({ ...dragState, moved });
    }

    if (dragState.kind === 'char') {
      setSceneChars((prev) =>
        prev.map((c) => (c.instanceId === dragState.id ? { ...c, x: nx, y: ny } : c))
      );
    } else if (dragState.kind === 'item') {
      setItems((prev) =>
        prev.map((it) => (it.id === dragState.id ? { ...it, x: nx, y: ny, heldBy: null } : it))
      );
    } else if (dragState.kind === 'furniture' && location.customizable) {
      onUpdateDecoration(location.id, {
        ...decoration,
        furniture: decoration.furniture.map((f) =>
          f.uid === dragState.id ? { ...f, x: nx, y: ny } : f
        ),
      });
    }
  };

  const checkCrumpetRecipe = (char: SceneCharacter, currentItems: GameItem[]) => {
    if (!char.leftHandItemId || !char.rightHandItemId) return;
    const leftIt = currentItems.find((i) => i.id === char.leftHandItemId);
    const rightIt = currentItems.find((i) => i.id === char.rightHandItemId);
    if (!leftIt?.recipeTag || !rightIt?.recipeTag) return;

    const tags = [leftIt.recipeTag, rightIt.recipeTag];
    const matched = CRUMPETS.find(
      (c) =>
        c.method === 'recipe' &&
        c.recipeTags &&
        ((c.recipeTags[0] === tags[0] && c.recipeTags[1] === tags[1]) ||
          (c.recipeTags[0] === tags[1] && c.recipeTags[1] === tags[0]))
    );

    if (matched) {
      soundEngine.sfx('crumpet');
      onDiscoverCrumpet(matched.id);
      spawnFx(char.x, char.y - 30, `✨ ${matched.emoji} ${lang === 'ku' ? matched.nameKu : matched.name}! ✨`);
      onReward(45, 50, 'crumpet', `${t(lang, 'secretFound')} ${matched.emoji}`);
      // Spawn the crumpet right next to the character!
      setSceneChars((prev) => [
        ...prev.map((sc) =>
          sc.instanceId === char.instanceId
            ? { ...sc, leftHandItemId: null, rightHandItemId: null, action: 'jump' as const }
            : sc
        ),
        {
          instanceId: `crump_${Date.now()}`,
          profileId: matched.id,
          x: char.x + 78,
          y: char.y + 45,
          expression: 'love',
          action: 'jump',
        },
      ]);
      // Clear consumed items
      setItems((prev) => prev.filter((i) => i.id !== leftIt.id && i.id !== rightIt.id));
    }
  };

  const handleStagePointerUp = () => {
    if (!dragState) return;
    const current = dragState;
    setDragState(null);

    if (!current.moved) {
      // Treated as a tap!
      if (current.kind === 'char') {
        const tappedChar = sceneChars.find((c) => c.instanceId === current.id);
        const tappedProf = tappedChar ? getProfile(tappedChar.profileId) : null;
        if (tappedChar && (tappedProf?.isPet || tappedProf?.isCrumpet)) {
          soundEngine.sfx('crumpet');
          spawnFx(tappedChar.x, tappedChar.y - 18, '💖🐾✨');
          setSceneChars((prev) =>
            prev.map((c) =>
              c.instanceId === tappedChar.instanceId
                ? { ...c, expression: 'love', action: 'jump' }
                : c
            )
          );
          window.setTimeout(() => {
            setSceneChars((prev) =>
              prev.map((c) =>
                c.instanceId === tappedChar.instanceId ? { ...c, action: 'idle' } : c
              )
            );
          }, 900);
        } else {
          if (tappedChar && tappedProf?.isMain) {
            soundEngine.voice(Math.random() > 0.5 ? 'giggle' : 'hi');
            spawnFx(tappedChar.x, tappedChar.y - 24, Math.random() > 0.5 ? '😄 Hi!' : '😆 Hehe!');
          } else {
            soundEngine.sfx('boop');
          }
        }
        setSelectedCharId((prev) => (prev === current.id ? null : current.id));
      } else if (current.kind === 'furniture' && buildMode) {
        soundEngine.sfx('boop');
        setSelectedFurnitureUid(current.id);
      } else if (current.kind === 'item') {
        const it = items.find((i) => i.id === current.id);
        if (it?.category === 'gift') {
          unwrapGiftBox(it);
        } else if (it?.category === 'instrument') {
          soundEngine.sfx((it.sound as 'guitar' | 'synth') || 'guitar', 330 + Math.random() * 240);
          spawnFx(it.x, it.y - 25, '🎵🎶');
          onReward(8, 5, 'music');
        }
      }
      return;
    }

    soundEngine.sfx('drop');

    // If dropped an ITEM, check interactions with Characters or Cookers!
    if (current.kind === 'item') {
      const droppedItem = items.find((i) => i.id === current.id);
      if (!droppedItem) return;

      // 1. Check Cooker / Blender / Cauldron drop
      const cookerSpot = location.interactiveSpots.find(
        (s) =>
          (s.type === 'cooker' || s.type === 'cauldron') &&
          droppedItem.x >= s.x - 30 &&
          droppedItem.x <= s.x + s.width + 30 &&
          droppedItem.y >= s.y - 30 &&
          droppedItem.y <= s.y + s.height + 30
      );

      if (cookerSpot && (droppedItem.category === 'food' || droppedItem.category === 'drink' || droppedItem.recipeTag)) {
        const prevBuffered = cookerBuffer[cookerSpot.id];
        if (!prevBuffered || prevBuffered.id === droppedItem.id) {
          setCookerBuffer((prev) => ({ ...prev, [cookerSpot.id]: droppedItem }));
          soundEngine.sfx('pop');
          spawnFx(cookerSpot.x + 50, cookerSpot.y - 10, `${droppedItem.emoji} + ?`);
        } else {
          // Combine 2 ingredients!
          const t1 = prevBuffered.recipeTag || '';
          const t2 = droppedItem.recipeTag || '';
          const recipe = COOKING_RECIPES.find(
            (r) =>
              (r.ingredients[0] === t1 && r.ingredients[1] === t2) ||
              (r.ingredients[0] === t2 && r.ingredients[1] === t1)
          );
          const resultSpec = recipe
            ? recipe.result
            : {
                name: 'Rana Special Dish',
                nameKu: 'خواردنی تایبەتی ڕانا',
                emoji: cookerSpot.type === 'cauldron' ? '🧪' : '🍱',
                category: 'food' as const,
                recipeTag: cookerSpot.type === 'cauldron' ? 'potion' : 'special',
              };
          soundEngine.sfx('magic');
          setCookerBuffer((prev) => ({ ...prev, [cookerSpot.id]: null }));
          setItems((prev) => [
            ...prev.filter((i) => i.id !== prevBuffered.id && i.id !== droppedItem.id),
            {
              ...resultSpec,
              id: `cooked_${Date.now()}`,
              x: cookerSpot.x + 55,
              y: cookerSpot.y + 30,
            },
          ]);
          spawnFx(
            cookerSpot.x + 55,
            cookerSpot.y - 25,
            `✨ ${resultSpec.emoji} ${lang === 'ku' ? resultSpec.nameKu : resultSpec.name}!`
          );
          onReward(20, 15, 'cook');
        }
        return;
      }

      // 2. Check drop onto a Character!
      const targetChar = sceneChars.find(
        (c) => Math.abs(c.x - droppedItem.x) < 62 && Math.abs(c.y + 55 - droppedItem.y) < 80
      );
      if (targetChar) {
        const prof = getProfile(targetChar.profileId);

        // Wear outfit / hat / glasses!
        if (prof && !prof.isPet && !prof.isCrumpet) {
          if (droppedItem.category === 'outfit' && droppedItem.outfitId) {
            soundEngine.sfx('dress');
            onUpdateCharacter({
              ...prof,
              outfit: droppedItem.outfitId,
              outfitColor: droppedItem.outfitColor || prof.outfitColor,
            });
            spawnFx(targetChar.x, targetChar.y - 20, '✨👗✨');
            onReward(12, 8, 'dress');
            return;
          }
          if (droppedItem.category === 'hat' && droppedItem.hatId) {
            soundEngine.sfx('dress');
            onUpdateCharacter({ ...prof, hat: droppedItem.hatId });
            spawnFx(targetChar.x, targetChar.y - 20, `✨${droppedItem.emoji}✨`);
            onReward(12, 8, 'dress');
            return;
          }
          if (droppedItem.category === 'glasses' && droppedItem.glassesId) {
            soundEngine.sfx('dress');
            onUpdateCharacter({ ...prof, glasses: droppedItem.glassesId });
            spawnFx(targetChar.x, targetChar.y - 20, `✨${droppedItem.emoji}✨`);
            onReward(12, 8, 'dress');
            return;
          }
        }

        // Eat food / Drink!
        if (
          (droppedItem.category === 'food' || droppedItem.category === 'drink') &&
          droppedItem.y < targetChar.y + 62
        ) {
          soundEngine.sfx(droppedItem.category === 'drink' ? 'drink' : 'eat');
          if (prof?.isMain) soundEngine.voice('yummy');
          setSceneChars((prev) =>
            prev.map((c) =>
              c.instanceId === targetChar.instanceId
                ? { ...c, eating: true, expression: 'laugh' }
                : c
            )
          );
          window.setTimeout(() => {
            setSceneChars((prev) =>
              prev.map((c) => (c.instanceId === targetChar.instanceId ? { ...c, eating: false } : c))
            );
          }, 750);
          spawnFx(targetChar.x, targetChar.y - 18, `😋 ${droppedItem.emoji} +12 XP`);
          setItems((prev) => prev.filter((i) => i.id !== droppedItem.id));
          onReward(12, 6, 'eat');
          return;
        }

        // Hold in left or right hand!
        if (prof && !prof.isPet && !prof.isCrumpet) {
          const putLeft = droppedItem.x < targetChar.x || !targetChar.leftHandItemId;
          const updatedChar: SceneCharacter = putLeft
            ? { ...targetChar, leftHandItemId: droppedItem.id }
            : { ...targetChar, rightHandItemId: droppedItem.id };

          setSceneChars((prev) =>
            prev.map((c) => (c.instanceId === targetChar.instanceId ? updatedChar : c))
          );
          setItems((prev) =>
            prev.map((i) => (i.id === droppedItem.id ? { ...i, heldBy: targetChar.instanceId } : i))
          );
          soundEngine.sfx('pop');
          spawnFx(targetChar.x, targetChar.y - 10, `✋ ${droppedItem.emoji}`);
          // Check if the two held items summon a Secret Crumpet!
          checkCrumpetRecipe(updatedChar, items);
        }
      }
    }

    // If dropped a CHARACTER onto a bed/sofa/hair chair!
    if (current.kind === 'char') {
      const movedChar = sceneChars.find((c) => c.instanceId === current.id);
      if (!movedChar) return;
      const onBed = decoration.furniture.find(
        (f) =>
          (f.catalogId === 'bed_pink' || f.catalogId === 'bed_cloud') &&
          Math.abs(f.x + 80 - movedChar.x) < 90 &&
          Math.abs(f.y - movedChar.y) < 90
      );
      if (onBed) {
        setSceneChars((prev) =>
          prev.map((c) =>
            c.instanceId === movedChar.instanceId
              ? { ...c, expression: 'sleepy', action: 'sit' }
              : c
          )
        );
        spawnFx(movedChar.x, movedChar.y - 20, '💤 Zzz...');
      }
      const onSofa = decoration.furniture.find(
        (f) =>
          (f.catalogId === 'sofa_mint' || f.catalogId === 'chair_bean') &&
          Math.abs(f.x + 70 - movedChar.x) < 95 &&
          Math.abs(f.y - movedChar.y) < 90
      );
      if (onSofa) {
        setSceneChars((prev) =>
          prev.map((c) =>
            c.instanceId === movedChar.instanceId ? { ...c, action: 'sit', expression: 'happy' } : c
          )
        );
      }
    }
  };

  const unwrapGiftBox = (giftItem: GameItem) => {
    const prize = POST_OFFICE_GIFTS[Math.floor(Math.random() * POST_OFFICE_GIFTS.length)];
    soundEngine.sfx('gift');
    setItems((prev) => [
      ...prev.filter((i) => i.id !== giftItem.id),
      {
        ...prize,
        id: `prize_${Date.now()}`,
        x: giftItem.x,
        y: giftItem.y - 14,
      },
    ]);
    spawnFx(
      giftItem.x,
      giftItem.y - 30,
      `🎉 ${prize.emoji} ${lang === 'ku' ? prize.nameKu : prize.name}!`
    );
    onReward(25, 20, 'gift');
  };

  const handleSpotTap = (spot: InteractiveSpot) => {
    switch (spot.type) {
      case 'lamp':
        soundEngine.sfx('switch');
        setLightsDim((v) => !v);
        break;
      case 'faucet':
      case 'fountain':
        soundEngine.sfx('water');
        setWaterActive((prev) => ({ ...prev, [spot.id]: !prev[spot.id] }));
        spawnFx(spot.x + spot.width / 2, spot.y, '🫧💧🫧');
        break;
      case 'gift_machine':
        soundEngine.sfx('pop');
        setItems((prev) => [
          ...prev,
          {
            id: `giftbox_${Date.now()}`,
            name: 'Surprise Gift!',
            nameKu: 'دیاری سەرسوڕهێنەر!',
            emoji: '🎁',
            category: 'gift',
            x: spot.x + spot.width / 2 + (Math.random() * 100 - 50),
            y: spot.y + spot.height + 12,
          },
        ]);
        spawnFx(spot.x + spot.width / 2, spot.y - 12, t(lang, 'unwrapGift'));
        break;
      case 'instrument':
        soundEngine.sfx(
          spot.id.includes('drum') ? 'drum' : spot.id.includes('guitar') ? 'guitar' : 'synth',
          (spot.note || 440) + (Math.random() * 80 - 40)
        );
        setDiscoFlash(true);
        window.setTimeout(() => setDiscoFlash(false), 380);
        spawnFx(spot.x + spot.width / 2, spot.y - 10, '🎵🎶✨');
        onReward(8, 5, 'music');
        break;
      case 'hair_chair': {
        soundEngine.sfx('magic');
        const target =
          sceneChars.find((c) => c.instanceId === selectedCharId) ||
          sceneChars.find((c) => !getProfile(c.profileId)?.isPet);
        if (target) {
          const prof = getProfile(target.profileId);
          if (prof && !prof.isPet && !prof.isCrumpet) {
            const nextHair = HAIR_STYLES[Math.floor(Math.random() * HAIR_STYLES.length)].id;
            const nextColor = HAIR_COLORS[Math.floor(Math.random() * HAIR_COLORS.length)];
            onUpdateCharacter({ ...prof, hairStyle: nextHair, hairColor: nextColor });
            spawnFx(spot.x + 60, spot.y - 15, '💇‍♀️✨');
            onReward(10, 6, 'dress');
          }
        }
        break;
      }
      case 'fridge': {
        soundEngine.sfx('door');
        const snacks: Omit<GameItem, 'id'>[] = [
          { name: 'Cake Slice', nameKu: 'کێک', emoji: '🍰', category: 'food', x: spot.x + 40, y: spot.y + 130, recipeTag: 'cake' },
          { name: 'Boba Tea', nameKu: 'چای بۆبا', emoji: '🧋', category: 'drink', x: spot.x + 70, y: spot.y + 135, recipeTag: 'boba' },
          { name: 'Ice Cream', nameKu: 'دۆندرمە', emoji: '🍦', category: 'food', x: spot.x + 20, y: spot.y + 135, recipeTag: 'icecream' },
          { name: 'Strawberry', nameKu: 'شلیک', emoji: '🍓', category: 'food', x: spot.x + 55, y: spot.y + 125, recipeTag: 'strawberry' },
        ];
        const pick = snacks[Math.floor(Math.random() * snacks.length)];
        setItems((prev) => [...prev, { ...pick, id: `fridge_${Date.now()}` }]);
        spawnFx(spot.x + 55, spot.y, pick.emoji);
        break;
      }
      case 'photo_wall':
        soundEngine.sfx('boop');
        onOpenAlbum();
        break;
      case 'claw_machine':
        soundEngine.sfx('claw');
        onOpenClawMachine();
        break;
      case 'carousel':
        soundEngine.sfx('magic');
        setCarouselSpinning((v) => !v);
        spawnFx(spot.x + 110, spot.y, '🎠✨🎡');
        break;
      case 'chalkboard': {
        soundEngine.sfx('boop');
        const a = 10 + Math.floor(Math.random() * 15);
        const b = 2 + Math.floor(Math.random() * 9);
        const ans = a + b;
        const choices = [ans, ans + 2, ans - 1].sort(() => Math.random() - 0.5);
        setMathQuiz({ q: `${a} + ${b} = ?`, ans, choices });
        break;
      }
      case 'makeup_station':
        soundEngine.sfx('magic');
        soundEngine.voice('ooh');
        setShowMakeup(true);
        break;
      case 'cake_station':
        soundEngine.sfx('pop');
        soundEngine.voice('yay');
        setShowBakery(true);
        break;
      case 'xray_machine':
        soundEngine.sfx('magic');
        soundEngine.voice('giggle');
        setWaterActive((prev) => ({ ...prev, [spot.id]: !prev[spot.id] }));
        spawnFx(spot.x + 85, spot.y - 10, '💖 100% Super Healthy! ✨');
        onReward(15, 12);
        break;
      case 'cockpit':
        soundEngine.sfx('gift');
        soundEngine.voice('yay');
        spawnFx(spot.x + 100, spot.y - 16, '✈️ Flying to the Clouds! ☁️⭐');
        onReward(20, 15);
        break;
      default:
        soundEngine.sfx('boop');
        spawnFx(spot.x + spot.width / 2, spot.y - 10, t(lang, 'cookHint'));
    }
  };

  const handleOpenSecret = () => {
    if (!location.secret || secretOpened) return;
    setSecretOpened(true);
    const crumpet = CRUMPETS.find((c) => c.id === location.secret!.crumpetId);
    if (!crumpet) return;
    soundEngine.sfx('crumpet');
    onDiscoverCrumpet(crumpet.id);
    spawnFx(location.secret.x, location.secret.y - 24, `✨ ${crumpet.emoji} ${lang === 'ku' ? crumpet.nameKu : crumpet.name}!`);
    onReward(40, 45, 'crumpet', `${t(lang, 'secretFound')} ${crumpet.emoji}`);
    setSceneChars((prev) => [
      ...prev,
      {
        instanceId: `sec_crump_${Date.now()}`,
        profileId: crumpet.id,
        x: location.secret!.x,
        y: location.secret!.y + 30,
        expression: 'love',
        action: 'jump',
      },
    ]);
  };

  const toggleSpawnCharacter = (profileId: string) => {
    const exists = sceneChars.find((c) => c.profileId === profileId);
    if (exists) {
      soundEngine.sfx('drop');
      setSceneChars((prev) => prev.filter((c) => c.profileId !== profileId));
      if (selectedCharId === exists.instanceId) setSelectedCharId(null);
    } else {
      soundEngine.sfx('pop');
      const scrollX = scrollRef.current?.scrollLeft || 0;
      setSceneChars((prev) => [
        ...prev,
        {
          instanceId: `inst_${profileId}_${Date.now()}`,
          profileId,
          x: Math.min(WORLD_WIDTH - 120, Math.max(120, scrollX + 340 + (Math.random() * 140 - 70))),
          y: 265,
          expression: 'happy',
          action: 'idle',
        },
      ]);
    }
  };

  const addFurnitureToRoom = (catalogId: string, photoSrc?: string) => {
    soundEngine.sfx('pop');
    const scrollX = scrollRef.current?.scrollLeft || 0;
    const newF: PlacedFurniture = {
      uid: `furn_${Date.now()}_${Math.random()}`,
      catalogId,
      x: Math.min(WORLD_WIDTH - 180, Math.max(80, scrollX + 280)),
      y: catalogId === 'rana_photo' ? 115 : 300,
      photoSrc,
      isOn: true,
    };
    onUpdateDecoration(location.id, {
      ...decoration,
      furniture: [...decoration.furniture, newF],
    });
    setSelectedFurnitureUid(newF.uid);
    onReward(10, 8, 'decorate');
  };

  const handleSnapshot = () => {
    soundEngine.sfx('camera');
    setCameraFlash(true);
    window.setTimeout(() => setCameraFlash(false), 320);
    onSaveSnapshot(lang === 'ku' ? location.nameKu : location.name);
    onReward(15, 10, 'photo', t(lang, 'snapshotSaved'));
  };

  const selectedSceneChar = sceneChars.find((c) => c.instanceId === selectedCharId);
  const selectedProfile = selectedSceneChar ? getProfile(selectedSceneChar.profileId) : null;

  const activeWallpaper = WALLPAPERS.find((w) => w.id === decoration.wallpaperId);
  const activeFloor = FLOORS.find((f) => f.id === decoration.floorId);

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        overflow: 'hidden',
        background: '#3D2314',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Top Floating Room Bar */}
      <div
        style={{
          position: 'absolute',
          top: 10,
          left: 12,
          right: 12,
          zIndex: 40,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 8,
          pointerEvents: 'none',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, pointerEvents: 'auto' }}>
          <button
            className="toca-btn"
            onClick={() => {
              soundEngine.sfx('door');
              onExit();
            }}
            style={{ padding: '8px 14px', background: '#FEF08A', fontSize: 14 }}
          >
            <ArrowLeft size={18} />
            <span>{t(lang, 'worldMap')}</span>
          </button>

          <div
            className="toca-badge"
            style={{
              background: '#FFFDF5',
              padding: '7px 14px',
              fontSize: 14,
              display: 'flex',
              alignItems: 'center',
              gap: 6,
            }}
          >
            <span>{location.icon}</span>
            <span>{lang === 'ku' ? location.nameKu : location.name}</span>
          </div>
        </div>

        {/* Quick Room Jump Tabs */}
        <div
          className="no-scrollbar"
          style={{
            display: 'flex',
            gap: 6,
            pointerEvents: 'auto',
            overflowX: 'auto',
            maxWidth: '42vw',
          }}
        >
          {location.rooms.map((rm, idx) => (
            <button
              key={idx}
              className="toca-btn"
              onClick={() => {
                soundEngine.sfx('boop');
                scrollRef.current?.scrollTo({ left: rm.startX * stageScale, behavior: 'smooth' });
              }}
              style={{
                padding: '6px 12px',
                fontSize: 12,
                background: rm.accentBg,
                whiteSpace: 'nowrap',
              }}
            >
              {lang === 'ku' ? rm.titleKu : rm.title}
            </button>
          ))}
        </div>

        {/* Right Controls: Snapshot, Home Designer Hammer, Character Tray */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, pointerEvents: 'auto' }}>
          <button
            className="toca-btn"
            onClick={handleSnapshot}
            style={{ width: 44, height: 44, background: '#BAE6FD' }}
            title={t(lang, 'snapshot')}
          >
            <Camera size={20} />
          </button>

          {location.customizable && (
            <button
              className="toca-btn"
              onClick={() => {
                soundEngine.sfx('pop');
                setBuildMode((b) => !b);
                setTrayOpen(false);
                setSelectedCharId(null);
              }}
              style={{
                padding: '8px 14px',
                background: buildMode ? '#4ADE80' : '#60A5FA',
                color: '#FFFFFF',
                fontSize: 13,
              }}
            >
              {buildMode ? <Check size={18} /> : <Hammer size={18} />}
              <span>{buildMode ? t(lang, 'exitBuild') : t(lang, 'buildMode')}</span>
            </button>
          )}

          <button
            className="toca-btn"
            onClick={() => {
              soundEngine.sfx('pop');
              setTrayOpen((v) => !v);
              setBuildMode(false);
            }}
            style={{
              padding: '8px 14px',
              background: trayOpen ? '#F472B6' : '#FDE047',
              fontSize: 13,
            }}
          >
            <Users size={18} />
            <span>{t(lang, 'characters')}</span>
          </button>
        </div>
      </div>

      {/* Main Horizontally Pannable Interactive Playroom */}
      <div
        ref={scrollRef}
        onPointerMove={handleStagePointerMove}
        onPointerUp={handleStagePointerUp}
        onPointerCancel={handleStagePointerUp}
        style={{
          flex: 1,
          width: '100%',
          overflowX: 'auto',
          overflowY: 'hidden',
          position: 'relative',
          touchAction: dragState ? 'none' : 'pan-x',
        }}
        className="no-scrollbar"
      >
        <div
          style={{
            width: WORLD_WIDTH * stageScale,
            height: SCENE_HEIGHT * stageScale,
            position: 'relative',
          }}
        >
        <div
          style={{
            position: 'relative',
            width: WORLD_WIDTH,
            height: SCENE_HEIGHT,
            transform: `scale(${stageScale})`,
            transformOrigin: 'top left',
          }}
        >
          {/* Lush Architectural Room Walls, Wainscoting, Ceiling Bunting & Interactive Curtained Windows */}
          {location.rooms.map((rm, idx) => (
            <div
              key={idx}
              style={{
                position: 'absolute',
                left: rm.startX,
                top: 0,
                width: rm.width,
                height: '69%',
                background:
                  location.customizable && activeWallpaper
                    ? activeWallpaper.bg
                    : `linear-gradient(180deg, ${rm.wallBg} 0%, ${rm.accentBg}66 100%)`,
                backgroundSize: location.customizable ? activeWallpaper?.bgSize : undefined,
                borderRight: idx < location.rooms.length - 1 ? '7px solid #3D2314' : undefined,
                boxSizing: 'border-box',
                overflow: 'hidden',
              }}
            >
              {/* Soft Top Ceiling Trim + Hanging Fairy Lights / Pendant */}
              <div
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  height: 16,
                  background: 'rgba(255,253,245,0.65)',
                  borderBottom: '3px solid rgba(61,35,20,0.18)',
                }}
              />
              {/* Decorative Wall Baseboard & Wainscoting Strip */}
              <div
                style={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  right: 0,
                  height: 22,
                  background: '#FFFDF5',
                  borderTop: '3.5px solid #3D2314',
                }}
              />
              {/* Subtle vertical wall stripes texture */}
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  backgroundImage: 'repeating-linear-gradient(90deg, rgba(255,255,255,0.16), rgba(255,255,255,0.16) 24px, transparent 24px, transparent 48px)',
                  pointerEvents: 'none',
                }}
              />

              {/* Cute Illustrated Hanging Ceiling Lamp */}
              <svg
                viewBox="0 0 80 65"
                width="64"
                height="52"
                onClick={() => {
                  soundEngine.sfx('switch');
                  setLightsDim((v) => !v);
                }}
                style={{
                  position: 'absolute',
                  top: 12,
                  left: '48%',
                  cursor: 'pointer',
                  zIndex: 4,
                  overflow: 'visible',
                }}
              >
                <line x1="40" y1="0" x2="40" y2="28" stroke="#3D2314" strokeWidth="3.5" />
                {!lightsDim && <circle cx="40" cy="48" r="26" fill="#FEF08A" opacity="0.38" />}
                <path d="M16 44 Q40 16 64 44 Z" fill={idx % 2 === 0 ? '#FF85B3' : '#60A5FA'} stroke="#3D2314" strokeWidth="3.5" />
                <circle cx="40" cy="46" r="6" fill={lightsDim ? '#94A3B8' : '#FEF08A'} stroke="#3D2314" strokeWidth="2.5" />
              </svg>

              {/* Illustrated Interactive Window with Curtains (Tap to cycle weather!) */}
              <div
                onClick={() => {
                  soundEngine.sfx('boop');
                  setWeatherMode((w) =>
                    w === 'sunny' ? 'rainbow' : w === 'rainbow' ? 'rain' : w === 'rain' ? 'night' : 'sunny'
                  );
                }}
                style={{
                  position: 'absolute',
                  top: 72,
                  left: 26,
                  width: 106,
                  height: 92,
                  cursor: 'pointer',
                  zIndex: 5,
                }}
                title={lang === 'ku' ? 'کلیک بکە بۆ گۆڕینی کەشوهەوا!' : 'Tap to change weather!'}
              >
                <svg viewBox="0 0 116 102" width="106" height="92" style={{ overflow: 'visible' }}>
                  {/* Sky Pane */}
                  <rect
                    x="10"
                    y="10"
                    width="96"
                    height="78"
                    rx="14"
                    fill={
                      weatherMode === 'night' || save.dayTime === 'night'
                        ? '#1E1B4B'
                        : weatherMode === 'rain'
                          ? '#94A3B8'
                          : '#7DD3FC'
                    }
                    stroke="#3D2314"
                    strokeWidth="4.2"
                  />
                  {/* Weather inside window */}
                  {weatherMode === 'night' || save.dayTime === 'night' ? (
                    <g>
                      <circle cx="72" cy="34" r="10" fill="#FEF08A" />
                      <circle cx="77" cy="31" r="8" fill="#1E1B4B" />
                      <circle cx="34" cy="30" r="2.5" fill="#FEF08A" />
                      <circle cx="48" cy="48" r="2" fill="#FFFFFF" />
                    </g>
                  ) : weatherMode === 'rainbow' ? (
                    <g>
                      <path d="M22 76 A36 36 0 0 1 94 76" fill="none" stroke="#FF85B3" strokeWidth="6" />
                      <path d="M28 76 A30 30 0 0 1 88 76" fill="none" stroke="#FDE047" strokeWidth="6" />
                      <path d="M34 76 A24 24 0 0 1 82 76" fill="none" stroke="#4ADE80" strokeWidth="6" />
                    </g>
                  ) : weatherMode === 'rain' ? (
                    <g>
                      <ellipse cx="58" cy="36" rx="22" ry="12" fill="#E2E8F0" />
                      <line x1="42" y1="54" x2="38" y2="68" stroke="#BAE6FD" strokeWidth="3.5" strokeLinecap="round" />
                      <line x1="58" y1="54" x2="54" y2="68" stroke="#BAE6FD" strokeWidth="3.5" strokeLinecap="round" />
                      <line x1="74" y1="54" x2="70" y2="68" stroke="#BAE6FD" strokeWidth="3.5" strokeLinecap="round" />
                    </g>
                  ) : (
                    <g>
                      <circle cx="78" cy="32" r="11" fill="#FDE047" />
                      <ellipse cx="42" cy="48" rx="18" ry="10" fill="#FFFFFF" />
                      <circle cx="34" cy="42" r="9" fill="#FFFFFF" />
                    </g>
                  )}
                  {/* Window Crossbars */}
                  <line x1="58" y1="10" x2="58" y2="88" stroke="#FFFDF5" strokeWidth="4" />
                  <line x1="10" y1="49" x2="106" y2="49" stroke="#FFFDF5" strokeWidth="4" />
                  {/* Pastel Curtains */}
                  <path d="M8 8 L32 8 Q26 48 16 86 L8 86 Z" fill="#FBCFE8" stroke="#3D2314" strokeWidth="3.2" />
                  <path d="M108 8 L84 8 Q90 48 100 86 L108 86 Z" fill="#FBCFE8" stroke="#3D2314" strokeWidth="3.2" />
                  {/* Wooden Sill */}
                  <rect x="4" y="84" width="108" height="12" rx="6" fill="#FFFDF5" stroke="#3D2314" strokeWidth="3.8" />
                </svg>
              </div>

              {/* Room Title Banner */}
              <div
                style={{
                  position: 'absolute',
                  top: 66,
                  right: 18,
                  background: 'rgba(255,253,245,0.92)',
                  border: '2.5px solid #3D2314',
                  borderRadius: 999,
                  padding: '2px 12px',
                  fontSize: 12,
                  fontWeight: 900,
                  boxShadow: '0 3px 0 rgba(61,35,20,0.18)',
                }}
              >
                {lang === 'ku' ? rm.titleKu : rm.title}
              </div>
            </div>
          ))}

          {/* Illustrated Floor Strip with Subtle Perspective Shadow */}
          <div
            style={{
              position: 'absolute',
              left: 0,
              bottom: 0,
              width: WORLD_WIDTH,
              height: '31%',
              background:
                location.customizable && activeFloor ? activeFloor.bg : location.floorColor,
              borderTop: '6px solid #3D2314',
              backgroundImage:
                location.floorPattern === 'tile'
                  ? 'linear-gradient(90deg, rgba(61,35,20,0.09) 2px, transparent 2px), linear-gradient(0deg, rgba(61,35,20,0.09) 2px, transparent 2px)'
                  : location.floorPattern === 'wood'
                    ? 'repeating-linear-gradient(0deg, rgba(61,35,20,0.08), rgba(61,35,20,0.08) 2px, transparent 2px, transparent 24px), repeating-linear-gradient(90deg, rgba(255,255,255,0.08), rgba(255,255,255,0.08) 120px, transparent 120px, transparent 240px)'
                    : undefined,
              backgroundSize: location.floorPattern === 'tile' ? '56px 56px' : undefined,
              boxShadow: 'inset 0 12px 18px rgba(61,35,20,0.12)',
            }}
          />

          {/* Placed Home Designer Furniture (Studio-Grade Illustrated SVG Art!) */}
          {location.customizable &&
            decoration.furniture.map((f) => {
              const isSelected = buildMode && selectedFurnitureUid === f.uid;
              if (f.catalogId === 'rana_photo' && f.photoSrc) {
                return (
                  <div
                    key={f.uid}
                    onPointerDown={(e) => {
                      if (!buildMode) {
                        onOpenAlbum();
                        return;
                      }
                      e.stopPropagation();
                      const pt = getStageCoords(e.clientX, e.clientY);
                      setDragState({
                        kind: 'furniture',
                        id: f.uid,
                        offsetX: pt.x - f.x,
                        offsetY: pt.y - f.y,
                        startX: pt.x,
                        startY: pt.y,
                        moved: false,
                      });
                      setSelectedFurnitureUid(f.uid);
                    }}
                    style={{
                      position: 'absolute',
                      left: f.x,
                      top: f.y,
                      cursor: buildMode ? 'grab' : 'pointer',
                      zIndex: 8,
                      outline: isSelected ? '4px dashed #2563EB' : undefined,
                      borderRadius: 20,
                    }}
                  >
                    <TocaFurnitureArt catalogId="rana_photo" width={112} height={134} photoSrc={f.photoSrc} />
                  </div>
                );
              }

              const spec = FURNITURE_CATALOG.find((c) => c.id === f.catalogId);
              if (!spec) return null;
              return (
                <div
                  key={f.uid}
                  onPointerDown={(e) => {
                    if (!buildMode) {
                      if (spec.category === 'lamp') {
                        soundEngine.sfx('switch');
                        setLightsDim((v) => !v);
                      } else if (spec.id === 'piano_cute') {
                        soundEngine.sfx('synth', 440 + Math.random() * 260);
                        spawnFx(f.x + 60, f.y - 10, '🎵🎶');
                        onReward(6, 4, 'music');
                      } else {
                        soundEngine.sfx('boop');
                      }
                      return;
                    }
                    e.stopPropagation();
                    const pt = getStageCoords(e.clientX, e.clientY);
                    setDragState({
                      kind: 'furniture',
                      id: f.uid,
                      offsetX: pt.x - f.x,
                      offsetY: pt.y - f.y,
                      startX: pt.x,
                      startY: pt.y,
                      moved: false,
                    });
                    setSelectedFurnitureUid(f.uid);
                  }}
                  style={{
                    position: 'absolute',
                    left: f.x,
                    top: f.y,
                    width: spec.width,
                    height: spec.height,
                    transform: f.flipped ? 'scaleX(-1)' : undefined,
                    cursor: buildMode ? 'grab' : 'pointer',
                    zIndex: 9,
                    outline: isSelected ? '4px dashed #2563EB' : undefined,
                    borderRadius: 18,
                  }}
                  title={lang === 'ku' ? spec.nameKu : spec.name}
                >
                  <TocaFurnitureArt
                    catalogId={f.catalogId}
                    width={spec.width}
                    height={spec.height}
                    isOn={!lightsDim}
                  />
                </div>
              );
            })}

          {/* Interactive Location Spots (Studio-Grade Illustrated SVG Appliances & Stations!) */}
          {location.interactiveSpots.map((spot) => {
            const isActiveWater = waterActive[spot.id];
            const buffered = cookerBuffer[spot.id];
            return (
              <div
                key={spot.id}
                onClick={() => handleSpotTap(spot)}
                className={spot.type === 'carousel' && carouselSpinning ? 'anim-char-dance' : ''}
                style={{
                  position: 'absolute',
                  left: spot.x,
                  top: spot.y,
                  width: spot.width,
                  height: spot.height,
                  cursor: 'pointer',
                  zIndex: 11,
                }}
              >
                <TocaSpotArt spot={spot} active={isActiveWater} lang={lang} />

                {spot.type === 'gift_machine' && (
                  <div
                    className="anim-pulse-soft"
                    style={{
                      position: 'absolute',
                      top: -22,
                      left: '50%',
                      transform: 'translateX(-50%)',
                      background: '#EF4444',
                      color: '#FFF',
                      border: '3px solid #3D2314',
                      borderRadius: 999,
                      padding: '3px 14px',
                      fontSize: 12,
                      fontWeight: 900,
                      whiteSpace: 'nowrap',
                      boxShadow: '0 3px 0 #3D2314',
                    }}
                  >
                    🔴 {t(lang, 'giftPress')}
                  </div>
                )}

                {buffered && (
                  <div
                    style={{
                      position: 'absolute',
                      top: -22,
                      right: -8,
                      background: '#FEF08A',
                      border: '3px solid #3D2314',
                      borderRadius: 999,
                      padding: '2px 8px',
                      fontSize: 14,
                      fontWeight: 900,
                    }}
                  >
                    {buffered.emoji} + ?
                  </div>
                )}

                {isActiveWater && (
                  <div
                    className="anim-float-slow"
                    style={{
                      position: 'absolute',
                      bottom: -24,
                      left: '50%',
                      transform: 'translateX(-50%)',
                      fontSize: 26,
                      pointerEvents: 'none',
                    }}
                  >
                    💧🫧💧
                  </div>
                )}
              </div>
            );
          })}

          {/* Secret Hidden Crumpet Trigger */}
          {location.secret && (
            <button
              onClick={handleOpenSecret}
              className={!secretOpened ? 'anim-pulse-soft' : ''}
              style={{
                position: 'absolute',
                left: location.secret.x,
                top: location.secret.y,
                width: 78,
                height: 78,
                borderRadius: 20,
                background: secretOpened ? '#DCFCE7' : '#FEF08A',
                border: '3.5px dashed #3D2314',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                zIndex: 12,
                boxShadow: '0 4px 0 #3D2314',
              }}
              title={lang === 'ku' ? location.secret.labelKu : location.secret.label}
            >
              <span style={{ fontSize: 32 }}>{secretOpened ? '✨' : location.secret.triggerIcon}</span>
              <span style={{ fontSize: 10, fontWeight: 900 }}>
                {secretOpened ? '✓' : '???'}
              </span>
            </button>
          )}

          {/* Draggable Playable Characters */}
          {sceneChars.map((sc) => {
            const prof = getProfile(sc.profileId);
            if (!prof) return null;
            const leftItem = items.find((i) => i.id === sc.leftHandItemId) || null;
            const rightItem = items.find((i) => i.id === sc.rightHandItemId) || null;
            const isDragging = dragState?.kind === 'char' && dragState.id === sc.instanceId;

            return (
              <div
                key={sc.instanceId}
                onPointerDown={(e) => {
                  if (buildMode) return;
                  e.stopPropagation();
                  const pt = getStageCoords(e.clientX, e.clientY);
                  soundEngine.sfx('pop');
                  setDragState({
                    kind: 'char',
                    id: sc.instanceId,
                    offsetX: pt.x - sc.x,
                    offsetY: pt.y - sc.y,
                    startX: pt.x,
                    startY: pt.y,
                    moved: false,
                  });
                }}
                style={{
                  position: 'absolute',
                  left: sc.x - 50,
                  top: sc.y - 40,
                  zIndex: isDragging ? 35 : selectedCharId === sc.instanceId ? 28 : 22,
                  cursor: buildMode ? 'default' : isDragging ? 'grabbing' : 'grab',
                  touchAction: 'none',
                  transform: isDragging ? 'scale(1.08)' : undefined,
                  transition: isDragging ? undefined : 'transform 0.12s ease',
                }}
              >
                <TocaCharacter
                  profile={prof}
                  expression={sc.expression}
                  action={sc.action}
                  leftItem={leftItem}
                  rightItem={rightItem}
                  eating={sc.eating}
                  facingLeft={sc.facingLeft}
                  selected={selectedCharId === sc.instanceId}
                  showName
                  lang={lang}
                />
              </div>
            );
          })}

          {/* Draggable Interactive Cutout Vector Items (Authentic Toca Boca silhouette feel!) */}
          {items
            .filter((it) => !it.heldBy)
            .map((it) => {
              const isDragging = dragState?.kind === 'item' && dragState.id === it.id;
              return (
                <div
                  key={it.id}
                  onPointerDown={(e) => {
                    if (buildMode) return;
                    e.stopPropagation();
                    const pt = getStageCoords(e.clientX, e.clientY);
                    soundEngine.sfx('pop');
                    setDragState({
                      kind: 'item',
                      id: it.id,
                      offsetX: pt.x - it.x,
                      offsetY: pt.y - it.y,
                      startX: pt.x,
                      startY: pt.y,
                      moved: false,
                    });
                  }}
                  className={it.category === 'gift' ? 'anim-pulse-soft' : ''}
                  style={{
                    position: 'absolute',
                    left: it.x - 28,
                    top: it.y - 28,
                    cursor: buildMode ? 'default' : isDragging ? 'grabbing' : 'grab',
                    zIndex: isDragging ? 38 : 25,
                    touchAction: 'none',
                    transform: isDragging ? 'scale(1.22) rotate(-6deg)' : undefined,
                    transition: isDragging ? undefined : 'transform 0.14s cubic-bezier(0.34, 1.56, 0.64, 1)',
                  }}
                  title={lang === 'ku' ? it.nameKu : it.name}
                >
                  <TocaItemArt item={it} lang={lang} />
                </div>
              );
            })}

          {/* Floating Celebration Text / Sparkles */}
          {floatingFx.map((fx) => (
            <div
              key={fx.id}
              className="anim-float-up"
              style={{
                position: 'absolute',
                left: fx.x,
                top: fx.y,
                transform: 'translateX(-50%)',
                background: '#FEF08A',
                border: '3px solid #3D2314',
                borderRadius: 999,
                padding: '4px 14px',
                fontWeight: 900,
                fontSize: 15,
                whiteSpace: 'nowrap',
                zIndex: 50,
                pointerEvents: 'none',
              }}
            >
              {fx.text}
            </div>
          ))}

          {/* Room Dim / Disco Light Overlay */}
          {(lightsDim || discoFlash) && (
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: discoFlash
                  ? 'radial-gradient(circle at 30% 40%, rgba(236,72,153,0.35), rgba(56,189,248,0.28))'
                  : 'rgba(15, 23, 42, 0.42)',
                pointerEvents: 'none',
                zIndex: 32,
                transition: 'background 0.25s ease',
              }}
            />
          )}
        </div>
        </div>
      </div>

      {/* Camera Flash Effect */}
      {cameraFlash && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: '#FFFFFF',
            opacity: 0.85,
            zIndex: 99,
            pointerEvents: 'none',
          }}
        />
      )}

      {/* Selected Character Expression & Movement Bar (Bottom-Left Toca Boca Control!) */}
      {selectedSceneChar && selectedProfile && !buildMode && (
        <div
          className="toca-card anim-pop-in"
          style={{
            position: 'absolute',
            bottom: trayOpen ? 138 : 14,
            left: 14,
            zIndex: 45,
            padding: '10px 14px',
            display: 'flex',
            flexDirection: 'column',
            gap: 8,
            maxWidth: 'calc(100vw - 28px)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
            <div style={{ fontWeight: 900, fontSize: 14, display: 'flex', alignItems: 'center', gap: 6 }}>
              <Smile size={16} />
              <span>{lang === 'ku' ? selectedProfile.nameKu : selectedProfile.name}</span>
            </div>
            <div style={{ display: 'flex', gap: 6 }}>
              {/* Toggle Photo vs Cartoon Face */}
              {selectedProfile.photoFace && (
                <button
                  className="toca-btn"
                  onClick={() => {
                    soundEngine.sfx('magic');
                    onUpdateCharacter({
                      ...selectedProfile,
                      faceMode: selectedProfile.faceMode === 'photo' ? 'cartoon' : 'photo',
                    });
                  }}
                  style={{ padding: '4px 10px', fontSize: 11, background: '#BAE6FD' }}
                >
                  {selectedProfile.faceMode === 'photo' ? '🎨 Cartoon' : '📷 Photo'}
                </button>
              )}
              {/* Cycle Rana's 17 Cropped Faces! */}
              {selectedProfile.isMain && (
                <button
                  className="toca-btn"
                  onClick={() => {
                    soundEngine.sfx('pop');
                    const idx = RANA_PHOTOS.findIndex((p) => p.faceSrc === selectedProfile.photoFace);
                    const next = RANA_PHOTOS[(idx + 1) % RANA_PHOTOS.length];
                    onUpdateCharacter({ ...selectedProfile, faceMode: 'photo', photoFace: next.faceSrc });
                  }}
                  style={{ padding: '4px 10px', fontSize: 11, background: '#FBCFE8' }}
                >
                  ✨ {lang === 'ku' ? 'گۆڕینی وێنە' : 'Swap Photo'}
                </button>
              )}
              <button
                className="toca-btn"
                onClick={() => {
                  setSceneChars((prev) =>
                    prev.map((c) =>
                      c.instanceId === selectedSceneChar.instanceId
                        ? { ...c, facingLeft: !c.facingLeft }
                        : c
                    )
                  );
                }}
                style={{ width: 30, height: 30, background: '#FEF08A' }}
              >
                <FlipHorizontal size={14} />
              </button>
              <button
                className="toca-btn"
                onClick={() => setSelectedCharId(null)}
                style={{ width: 30, height: 30, background: '#FECACA' }}
              >
                <X size={14} />
              </button>
            </div>
          </div>

          {/* 8 Expressions */}
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {(
              [
                ['happy', '😊'],
                ['laugh', '😆'],
                ['surprised', '😮'],
                ['sleepy', '😴'],
                ['silly', '😜'],
                ['love', '😍'],
                ['cool', '😎'],
                ['grumpy', '😠'],
              ] as [Expression, string][]
            ).map(([expr, emoji]) => (
              <button
                key={expr}
                className="toca-btn"
                onClick={() => {
                  soundEngine.sfx('boop');
                  setSceneChars((prev) =>
                    prev.map((c) =>
                      c.instanceId === selectedSceneChar.instanceId ? { ...c, expression: expr } : c
                    )
                  );
                }}
                style={{
                  width: 36,
                  height: 36,
                  fontSize: 18,
                  background: selectedSceneChar.expression === expr ? '#FDE047' : '#FFFFFF',
                }}
              >
                {emoji}
              </button>
            ))}
          </div>

          {/* 6 Animated Movements */}
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {(
              [
                ['idle', '🧍'],
                ['dance', '💃'],
                ['jump', '🦘'],
                ['wave', '👋'],
                ['spin', '🌀'],
                ['sit', '🪑'],
              ] as [CharacterAction, string][]
            ).map(([act, emoji]) => (
              <button
                key={act}
                className="toca-btn"
                onClick={() => {
                  soundEngine.sfx('pop');
                  setSceneChars((prev) =>
                    prev.map((c) =>
                      c.instanceId === selectedSceneChar.instanceId ? { ...c, action: act } : c
                    )
                  );
                }}
                style={{
                  padding: '4px 10px',
                  fontSize: 15,
                  background: selectedSceneChar.action === act ? '#A7F3D0' : '#FFFFFF',
                }}
              >
                {emoji}
              </button>
            ))}

            {/* Drop Held Items */}
            {(selectedSceneChar.leftHandItemId || selectedSceneChar.rightHandItemId) && (
              <button
                className="toca-btn"
                onClick={() => {
                  const dropIds = [selectedSceneChar.leftHandItemId, selectedSceneChar.rightHandItemId];
                  setItems((prev) =>
                    prev.map((i) =>
                      dropIds.includes(i.id)
                        ? { ...i, heldBy: null, x: selectedSceneChar.x + 48, y: selectedSceneChar.y + 65 }
                        : i
                    )
                  );
                  setSceneChars((prev) =>
                    prev.map((c) =>
                      c.instanceId === selectedSceneChar.instanceId
                        ? { ...c, leftHandItemId: null, rightHandItemId: null }
                        : c
                    )
                  );
                }}
                style={{ padding: '4px 10px', fontSize: 12, background: '#FED7AA' }}
              >
                🤲 {lang === 'ku' ? 'دەستبەردان' : 'Drop'}
              </button>
            )}
          </div>
        </div>
      )}

      {/* Selected Furniture Controls in Home Designer */}
      {buildMode && selectedFurnitureUid && (
        <div
          className="toca-card"
          style={{
            position: 'absolute',
            bottom: 168,
            right: 16,
            zIndex: 48,
            padding: '8px 12px',
            display: 'flex',
            gap: 8,
          }}
        >
          <button
            className="toca-btn"
            onClick={() => {
              soundEngine.sfx('boop');
              onUpdateDecoration(location.id, {
                ...decoration,
                furniture: decoration.furniture.map((f) =>
                  f.uid === selectedFurnitureUid ? { ...f, flipped: !f.flipped } : f
                ),
              });
            }}
            style={{ padding: '6px 12px', background: '#BAE6FD', fontSize: 12 }}
          >
            <FlipHorizontal size={15} />
            {t(lang, 'flip')}
          </button>
          <button
            className="toca-btn"
            onClick={() => {
              soundEngine.sfx('drop');
              onUpdateDecoration(location.id, {
                ...decoration,
                furniture: decoration.furniture.filter((f) => f.uid !== selectedFurnitureUid),
              });
              setSelectedFurnitureUid(null);
            }}
            style={{ padding: '6px 12px', background: '#FECACA', fontSize: 12 }}
          >
            <Trash2 size={15} />
            {t(lang, 'remove')}
          </button>
        </div>
      )}

      {/* Classic Toca Boca Bottom Character Tray */}
      {trayOpen && !buildMode && (
        <div
          style={{
            height: 126,
            background: '#FFFDF5',
            borderTop: '5px solid #3D2314',
            padding: '8px 14px',
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            overflowX: 'auto',
            zIndex: 42,
          }}
          className="no-scrollbar"
        >
          {allProfiles.map((p) => {
            const inRoom = sceneChars.some((c) => c.profileId === p.id);
            return (
              <button
                key={p.id}
                onClick={() => toggleSpawnCharacter(p.id)}
                style={{
                  minWidth: 84,
                  height: 102,
                  borderRadius: 20,
                  border: inRoom ? '4px solid #22C55E' : '3px solid #3D2314',
                  background: inRoom ? '#DCFCE7' : '#F8FAFC',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  padding: 4,
                  position: 'relative',
                }}
              >
                {p.faceMode === 'photo' && p.photoFace ? (
                  <img
                    src={p.photoFace}
                    alt={p.name}
                    style={{
                      width: 56,
                      height: 56,
                      borderRadius: '50%',
                      border: '2.5px solid #3D2314',
                      objectFit: 'cover',
                    }}
                  />
                ) : (
                  <div style={{ height: 60, display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
                    <TocaCharacter profile={p} scale={p.isPet || p.isCrumpet ? 0.68 : 0.42} lang={lang} />
                  </div>
                )}
                <div style={{ fontSize: 11, fontWeight: 900, marginTop: 4, whiteSpace: 'nowrap' }}>
                  {lang === 'ku' ? p.nameKu : p.name}
                </div>
                {inRoom && (
                  <span
                    style={{
                      position: 'absolute',
                      top: -6,
                      right: -6,
                      background: '#22C55E',
                      color: '#FFF',
                      borderRadius: '50%',
                      width: 22,
                      height: 22,
                      border: '2px solid #3D2314',
                      fontSize: 12,
                      fontWeight: 900,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    ✓
                  </span>
                )}
              </button>
            );
          })}
        </div>
      )}

      {/* Home Designer Build Catalog Drawer */}
      {buildMode && location.customizable && (
        <div
          style={{
            height: 158,
            background: '#FFFDF5',
            borderTop: '5px solid #3D2314',
            padding: '8px 14px',
            display: 'flex',
            flexDirection: 'column',
            gap: 8,
            zIndex: 46,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 6 }}>
            <div style={{ display: 'flex', gap: 6 }}>
              {(
                [
                  ['furniture', '🛋️', t(lang, 'furniture')],
                  ['wall', '🎨', t(lang, 'wallpapers')],
                  ['floor', '🪵', t(lang, 'floors')],
                  ['photos', '🖼️', t(lang, 'ranaFrames')],
                ] as const
              ).map(([tabKey, icon, label]) => (
                <button
                  key={tabKey}
                  className="toca-btn"
                  onClick={() => {
                    soundEngine.sfx('boop');
                    setBuildTab(tabKey);
                  }}
                  style={{
                    padding: '5px 12px',
                    fontSize: 12,
                    background: buildTab === tabKey ? '#60A5FA' : '#FFFFFF',
                    color: buildTab === tabKey ? '#FFFFFF' : '#3D2314',
                  }}
                >
                  <span>{icon}</span>
                  <span>{label}</span>
                </button>
              ))}
            </div>

            <div style={{ display: 'flex', gap: 6 }}>
              <button
                className="toca-btn"
                onClick={() => {
                  soundEngine.sfx('magic');
                  onUpdateDecoration(location.id, DEFAULT_LOFT_DECORATION);
                }}
                style={{ padding: '5px 11px', fontSize: 11, background: '#A7F3D0' }}
              >
                <Sparkles size={13} />
                {t(lang, 'readyToPlay')}
              </button>
              <button
                className="toca-btn"
                onClick={() => {
                  soundEngine.sfx('drop');
                  onUpdateDecoration(location.id, { ...decoration, furniture: [] });
                }}
                style={{ padding: '5px 11px', fontSize: 11, background: '#FECACA' }}
              >
                <RotateCcw size={13} />
                {t(lang, 'emptyRoom')}
              </button>
            </div>
          </div>

          <div style={{ display: 'flex', gap: 10, overflowX: 'auto', paddingBottom: 4 }} className="no-scrollbar">
            {buildTab === 'furniture' &&
              FURNITURE_CATALOG.filter(
                (item) => !item.packId || save.unlockedPacks.includes(item.packId)
              ).map((item) => (
                <button
                  key={item.id}
                  onClick={() => addFurnitureToRoom(item.id)}
                  style={{
                    minWidth: 96,
                    height: 86,
                    borderRadius: 16,
                    border: '3px solid #3D2314',
                    background: '#FFFDF5',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    padding: 4,
                    gap: 2,
                  }}
                >
                  <TocaFurnitureArt catalogId={item.id} width={68} height={48} />
                  <span style={{ fontSize: 10, fontWeight: 900 }}>
                    {lang === 'ku' ? item.nameKu : item.name}
                  </span>
                </button>
              ))}

            {buildTab === 'wall' &&
              WALLPAPERS.map((wp) => (
                <button
                  key={wp.id}
                  onClick={() => {
                    soundEngine.sfx('dress');
                    onUpdateDecoration(location.id, { ...decoration, wallpaperId: wp.id });
                  }}
                  style={{
                    minWidth: 96,
                    height: 82,
                    borderRadius: 16,
                    border: decoration.wallpaperId === wp.id ? '4px solid #2563EB' : '3px solid #3D2314',
                    background: wp.bg,
                    cursor: 'pointer',
                    fontWeight: 900,
                    fontSize: 11,
                  }}
                >
                  <span style={{ background: 'rgba(255,255,255,0.85)', padding: '2px 6px', borderRadius: 8 }}>
                    {lang === 'ku' ? wp.nameKu : wp.name}
                  </span>
                </button>
              ))}

            {buildTab === 'floor' &&
              FLOORS.map((fl) => (
                <button
                  key={fl.id}
                  onClick={() => {
                    soundEngine.sfx('dress');
                    onUpdateDecoration(location.id, { ...decoration, floorId: fl.id });
                  }}
                  style={{
                    minWidth: 96,
                    height: 82,
                    borderRadius: 16,
                    border: decoration.floorId === fl.id ? '4px solid #2563EB' : '3px solid #3D2314',
                    background: fl.bg,
                    cursor: 'pointer',
                    fontWeight: 900,
                    fontSize: 11,
                  }}
                >
                  <span style={{ background: 'rgba(255,255,255,0.85)', padding: '2px 6px', borderRadius: 8 }}>
                    {lang === 'ku' ? fl.nameKu : fl.name}
                  </span>
                </button>
              ))}

            {buildTab === 'photos' &&
              RANA_PHOTOS.map((ph) => (
                <button
                  key={ph.id}
                  onClick={() => addFurnitureToRoom('rana_photo', ph.gallerySrc)}
                  style={{
                    minWidth: 74,
                    height: 82,
                    borderRadius: 14,
                    border: '3px solid #3D2314',
                    padding: 3,
                    background: '#FFFDF5',
                    cursor: 'pointer',
                    overflow: 'hidden',
                  }}
                >
                  <img
                    src={ph.gallerySrc}
                    alt={ph.caption}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: 9 }}
                  />
                </button>
              ))}
          </div>
        </div>
      )}

      {/* Sarbasti School Interactive Math Board Quiz Modal */}
      {mathQuiz && (
        <div
          onClick={() => setMathQuiz(null)}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(15, 23, 42, 0.55)',
            zIndex: 70,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 16,
          }}
        >
          <div
            className="toca-card anim-pop-in"
            onClick={(e) => e.stopPropagation()}
            style={{
              width: 360,
              padding: 24,
              background: '#14532D',
              color: '#FEF08A',
              textAlign: 'center',
            }}
          >
            <div style={{ fontSize: 14, fontWeight: 800, marginBottom: 8 }}>
              🏫 {lang === 'ku' ? 'پرسیاری بیرکاری ڕانا!' : "Rana's Math Challenge!"}
            </div>
            <div style={{ fontSize: 38, fontWeight: 900, marginBottom: 18 }}>{mathQuiz.q}</div>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 12 }}>
              {mathQuiz.choices.map((ch) => (
                <button
                  key={ch}
                  className="toca-btn"
                  onClick={() => {
                    if (ch === mathQuiz.ans) {
                      soundEngine.sfx('levelup');
                      onReward(25, 30, undefined, '⭐ +30 Credits! Correct!');
                      setMathQuiz(null);
                    } else {
                      soundEngine.sfx('error');
                    }
                  }}
                  style={{ padding: '12px 22px', fontSize: 22, background: '#FEF08A' }}
                >
                  {ch}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
      {/* Rana's Makeup & Glam Studio Mini-Game */}
      {showMakeup && (
        <MakeupStudioModal
          ranaFaceSrc={save.favoriteRanaFace}
          onFinish={(cr, xp, msg) => onReward(xp, cr, 'dress', msg)}
          onClose={() => setShowMakeup(false)}
        />
      )}

      {/* Rana's Cake Decorating Bakery Mini-Game */}
      {showBakery && (
        <CakeBakeryModal
          onServeCake={(cakeName, cakeEmoji) => {
            const scrollX = scrollRef.current?.scrollLeft || 0;
            setItems((prev) => [
              ...prev,
              {
                id: `cake_${Date.now()}`,
                name: cakeName,
                nameKu: cakeName,
                emoji: cakeEmoji,
                category: 'food',
                x: Math.min(WORLD_WIDTH - 140, Math.max(180, scrollX / Math.max(0.5, stageScale) + 280)),
                y: 355,
                recipeTag: 'cake',
              },
            ]);
            onReward(35, 40, 'cook', '🎂 Custom Cake Served! +40 ⭐');
          }}
          onClose={() => setShowBakery(false)}
        />
      )}
    </div>
  );
};
