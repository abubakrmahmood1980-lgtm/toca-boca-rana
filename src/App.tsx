import React, { useEffect, useState } from 'react';
import {
  CharacterProfile,
  DistrictDef,
  LocationDef,
  RoomDecoration,
  SaveState,
  ShopPack,
} from './types';
import { DISTRICTS, QUESTS, SHOP_PACKS } from './data/catalog';
import {
  applyXpAndLevel,
  createInitialSave,
  loadSave,
  persistSave,
} from './state/gameStore';
import { t } from './i18n';
import { soundEngine } from './audio/soundEngine';
import { SplashScreen } from './components/SplashScreen';
import { WorldMap } from './components/WorldMap';
import { LocationScene } from './components/LocationScene';
import { CharacterCreator } from './components/CharacterCreator';
import { ShopAndParentVault } from './components/ShopAndParentVault';
import {
  ClawMachineModal,
  CrumpetsModal,
  PhotoAlbumModal,
  QuestsModal,
} from './components/Modals';

export const App: React.FC = () => {
  const [save, setSave] = useState<SaveState>(() => loadSave());
  const [screen, setScreen] = useState<'splash' | 'map' | 'location'>('splash');
  const [activeLocation, setActiveLocation] = useState<LocationDef | null>(null);

  // Overlays
  const [showShop, setShowShop] = useState(false);
  const [shopStartParent, setShopStartParent] = useState(false);
  const [showCreator, setShowCreator] = useState(false);
  const [showAlbum, setShowAlbum] = useState(false);
  const [showCrumpets, setShowCrumpets] = useState(false);
  const [showQuests, setShowQuests] = useState(false);
  const [showClaw, setShowClaw] = useState(false);

  // Toast & Level-up banner
  const [toast, setToast] = useState<string | null>(null);
  const [levelBanner, setLevelBanner] = useState<{ level: number; bonus: number } | null>(null);

  useEffect(() => {
    soundEngine.loadCustomVoice();
  }, []);

  useEffect(() => {
    persistSave(save);
    soundEngine.setSettings(save.musicEnabled, save.sfxEnabled);
  }, [save]);

  const triggerToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast((cur) => (cur === msg ? null : cur)), 2800);
  };

  const handleReward = (xpGain: number, creditGain: number, questGoal?: string, toastMsg?: string) => {
    setSave((prev) => {
      const res = applyXpAndLevel(prev.xp, prev.level, xpGain);
      const nextProgress = { ...prev.questProgress };
      if (questGoal) {
        nextProgress[questGoal] = (nextProgress[questGoal] || 0) + 1;
      }
      if (res.leveledUp) {
        soundEngine.sfx('levelup');
        setLevelBanner({ level: res.level, bonus: res.bonusCredits });
        window.setTimeout(() => setLevelBanner(null), 3500);
      }
      return {
        ...prev,
        xp: res.xp,
        level: res.level,
        credits: prev.credits + creditGain + res.bonusCredits,
        questProgress: nextProgress,
      };
    });
    if (toastMsg) triggerToast(toastMsg);
  };

  const handleEnterLocation = (loc: LocationDef) => {
    setActiveLocation(loc);
    setScreen('location');
    setSave((prev) => {
      const visited = prev.visitedLocations.includes(loc.id)
        ? prev.visitedLocations
        : [...prev.visitedLocations, loc.id];
      return {
        ...prev,
        visitedLocations: visited,
        questProgress: { ...prev.questProgress, visit: visited.length },
      };
    });
  };

  const handleUnlockDistrict = (dist: DistrictDef) => {
    if (save.unlockedDistricts.includes(dist.id)) return;
    if (save.credits < dist.cost) {
      soundEngine.sfx('error');
      triggerToast(t(save.language, 'notEnoughCredits'));
      return;
    }
    soundEngine.sfx('levelup');
    setSave((prev) => ({
      ...prev,
      credits: prev.credits - dist.cost,
      unlockedDistricts: [...prev.unlockedDistricts, dist.id],
    }));
    triggerToast(`🎉 ${save.language === 'ku' ? dist.nameKu : dist.name}!`);
  };

  const handleBuyPack = (pack: ShopPack) => {
    if (save.credits < pack.cost) {
      soundEngine.sfx('error');
      triggerToast(t(save.language, 'notEnoughCredits'));
      return;
    }
    soundEngine.sfx('levelup');
    setSave((prev) => {
      const nextDistricts =
        pack.districtId && !prev.unlockedDistricts.includes(pack.districtId)
          ? [...prev.unlockedDistricts, pack.districtId]
          : prev.unlockedDistricts;
      const nextPacks = prev.unlockedPacks.includes(pack.id)
        ? prev.unlockedPacks
        : [...prev.unlockedPacks, pack.id];

      let nextChars = prev.characters;
      if (pack.id === 'pack_super_pets' && !prev.characters.some((c) => c.id === 'pet_unicorn')) {
        nextChars = [
          ...prev.characters,
          {
            id: 'pet_unicorn',
            name: 'Baby Unicorn',
            nameKu: 'یۆنیکۆرن',
            isPet: true,
            petEmoji: '🦄',
            petColor: '#F5D0FE',
            faceMode: 'cartoon',
            skinColor: '#F5D0FE',
            hairStyle: 'short',
            hairColor: '#EC4899',
            outfit: 'casual',
            outfitColor: '#F5D0FE',
            glasses: 'none',
            hat: 'none',
            bag: 'none',
            size: 'toddler',
            defaultExpression: 'love',
          },
          {
            id: 'pet_panda',
            name: 'Star Panda',
            nameKu: 'پاندای ئەستێرە',
            isPet: true,
            petEmoji: '🐼',
            petColor: '#E0F2FE',
            faceMode: 'cartoon',
            skinColor: '#E0F2FE',
            hairStyle: 'short',
            hairColor: '#1E293B',
            outfit: 'casual',
            outfitColor: '#E0F2FE',
            glasses: 'none',
            hat: 'none',
            bag: 'none',
            size: 'toddler',
            defaultExpression: 'happy',
          },
        ];
      }

      return {
        ...prev,
        credits: prev.credits - pack.cost,
        unlockedDistricts: nextDistricts,
        unlockedPacks: nextPacks,
        characters: nextChars,
      };
    });
    triggerToast(`🎉 ${save.language === 'ku' ? pack.nameKu : pack.name}!`);
  };

  const handleParentUnlockAll = () => {
    setSave((prev) => {
      let nextChars = prev.characters;
      if (!prev.characters.some((c) => c.id === 'pet_unicorn')) {
        nextChars = [
          ...prev.characters,
          {
            id: 'pet_unicorn',
            name: 'Baby Unicorn',
            nameKu: 'یۆنیکۆرن',
            isPet: true,
            petEmoji: '🦄',
            petColor: '#F5D0FE',
            faceMode: 'cartoon',
            skinColor: '#F5D0FE',
            hairStyle: 'short',
            hairColor: '#EC4899',
            outfit: 'casual',
            outfitColor: '#F5D0FE',
            glasses: 'none',
            hat: 'none',
            bag: 'none',
            size: 'toddler',
            defaultExpression: 'love',
          },
          {
            id: 'pet_panda',
            name: 'Star Panda',
            nameKu: 'پاندای ئەستێرە',
            isPet: true,
            petEmoji: '🐼',
            petColor: '#E0F2FE',
            faceMode: 'cartoon',
            skinColor: '#E0F2FE',
            hairStyle: 'short',
            hairColor: '#1E293B',
            outfit: 'casual',
            outfitColor: '#E0F2FE',
            glasses: 'none',
            hat: 'none',
            bag: 'none',
            size: 'toddler',
            defaultExpression: 'happy',
          },
        ];
      }
      return {
        ...prev,
        unlockedDistricts: DISTRICTS.map((d) => d.id),
        unlockedPacks: SHOP_PACKS.map((p) => p.id),
        characters: nextChars,
      };
    });
  };

  const handleUpdateCharacter = (updated: CharacterProfile) => {
    setSave((prev) => ({
      ...prev,
      characters: prev.characters.map((c) => (c.id === updated.id ? updated : c)),
      favoriteRanaFace:
        updated.id === 'rana_main' && updated.photoFace ? updated.photoFace : prev.favoriteRanaFace,
    }));
  };

  const handleSaveCharacterFromCreator = (char: CharacterProfile, isNew: boolean) => {
    setSave((prev) => {
      const exists = prev.characters.some((c) => c.id === char.id);
      const nextChars = exists
        ? prev.characters.map((c) => (c.id === char.id ? char : c))
        : [...prev.characters, char];
      return {
        ...prev,
        characters: nextChars,
        favoriteRanaFace:
          char.id === 'rana_main' && char.photoFace ? char.photoFace : prev.favoriteRanaFace,
      };
    });
    if (isNew) {
      handleReward(40, 35, 'character', `🎨 ${save.language === 'ku' ? char.nameKu : char.name}!`);
    } else {
      triggerToast(`✅ ${save.language === 'ku' ? char.nameKu : char.name}`);
    }
  };

  const handleSelectRanaFace = (faceSrc: string) => {
    setSave((prev) => ({
      ...prev,
      favoriteRanaFace: faceSrc,
      characters: prev.characters.map((c) =>
        c.id === 'rana_main' ? { ...c, faceMode: 'photo', photoFace: faceSrc } : c
      ),
    }));
    triggerToast(save.language === 'ku' ? '⭐ ڕووخساری ڕانا نوێکرایەوە!' : "⭐ Rana's face updated!");
  };

  const handleUpdateDecoration = (locId: string, dec: RoomDecoration) => {
    setSave((prev) => ({
      ...prev,
      roomDecorations: { ...prev.roomDecorations, [locId]: dec },
    }));
  };

  const handleDiscoverCrumpet = (crumpetId: string) => {
    setSave((prev) => {
      if (prev.discoveredCrumpets.includes(crumpetId)) return prev;
      return { ...prev, discoveredCrumpets: [...prev.discoveredCrumpets, crumpetId] };
    });
  };

  const handleClaimQuest = (questId: string) => {
    const q = QUESTS.find((item) => item.id === questId);
    if (!q || save.claimedQuests.includes(questId)) return;
    setSave((prev) => ({ ...prev, claimedQuests: [...prev.claimedQuests, questId] }));
    handleReward(q.rewardXp, q.rewardCredits, undefined, `🏆 +${q.rewardCredits} ⭐ +${q.rewardXp} XP!`);
  };

  return (
    <div style={{ width: '100%', height: '100%', position: 'relative', overflow: 'hidden' }}>
      {screen === 'splash' && (
        <SplashScreen
          lang={save.language}
          musicEnabled={save.musicEnabled}
          onStart={() => setScreen('map')}
          onToggleLang={() =>
            setSave((prev) => ({ ...prev, language: prev.language === 'ku' ? 'en' : 'ku' }))
          }
          onToggleMusic={() => setSave((prev) => ({ ...prev, musicEnabled: !prev.musicEnabled }))}
        />
      )}

      {screen === 'map' && (
        <WorldMap
          save={save}
          onEnterLocation={handleEnterLocation}
          onOpenShop={(parent) => {
            setShopStartParent(Boolean(parent));
            setShowShop(true);
          }}
          onOpenCreator={() => setShowCreator(true)}
          onOpenAlbum={() => setShowAlbum(true)}
          onOpenCrumpets={() => setShowCrumpets(true)}
          onOpenQuests={() => setShowQuests(true)}
          onToggleMusic={() => setSave((prev) => ({ ...prev, musicEnabled: !prev.musicEnabled }))}
          onCycleDayTime={() =>
            setSave((prev) => ({
              ...prev,
              dayTime:
                prev.dayTime === 'day' ? 'sunset' : prev.dayTime === 'sunset' ? 'night' : 'day',
            }))
          }
          onToggleLang={() =>
            setSave((prev) => ({ ...prev, language: prev.language === 'ku' ? 'en' : 'ku' }))
          }
          onUnlockDistrict={handleUnlockDistrict}
        />
      )}

      {screen === 'location' && activeLocation && (
        <LocationScene
          location={activeLocation}
          save={save}
          onExit={() => {
            soundEngine.playMusic('bop_city');
            setScreen('map');
          }}
          onUpdateCharacter={handleUpdateCharacter}
          onUpdateDecoration={handleUpdateDecoration}
          onDiscoverCrumpet={handleDiscoverCrumpet}
          onReward={handleReward}
          onOpenAlbum={() => setShowAlbum(true)}
          onOpenClawMachine={() => setShowClaw(true)}
          onSaveSnapshot={(locName) =>
            setSave((prev) => ({
              ...prev,
              snapshots: [
                { id: `snap_${Date.now()}`, locationName: locName, timestamp: Date.now(), caption: locName },
                ...prev.snapshots.slice(0, 19),
              ],
            }))
          }
        />
      )}

      {/* Character Creator Overlay */}
      {showCreator && (
        <CharacterCreator
          characters={save.characters}
          lang={save.language}
          onSaveCharacter={handleSaveCharacterFromCreator}
          onClose={() => setShowCreator(false)}
        />
      )}

      {/* Shop & Parent Password Vault */}
      {showShop && (
        <ShopAndParentVault
          save={save}
          initialParentMode={shopStartParent}
          onBuyPack={handleBuyPack}
          onParentAddCredits={(amt) =>
            setSave((prev) => ({ ...prev, credits: prev.credits + amt }))
          }
          onParentUnlockAll={handleParentUnlockAll}
          onParentChangePassword={(pwd) =>
            setSave((prev) => ({ ...prev, parentPassword: pwd }))
          }
          onResetSave={() => setSave(createInitialSave())}
          onClose={() => setShowShop(false)}
        />
      )}

      {/* Rana's Photo Album */}
      {showAlbum && (
        <PhotoAlbumModal
          save={save}
          onSelectRanaFace={handleSelectRanaFace}
          onClose={() => setShowAlbum(false)}
        />
      )}

      {/* Crumpets Collection Book */}
      {showCrumpets && <CrumpetsModal save={save} onClose={() => setShowCrumpets(false)} />}

      {/* Quests & Level Rewards */}
      {showQuests && (
        <QuestsModal
          save={save}
          onClaimQuest={handleClaimQuest}
          onClose={() => setShowQuests(false)}
        />
      )}

      {/* Playable Claw Machine Mini-Game */}
      {showClaw && (
        <ClawMachineModal
          save={save}
          onSpend={(cost) => {
            if (save.credits < cost) return false;
            setSave((prev) => ({ ...prev, credits: prev.credits - cost }));
            return true;
          }}
          onWin={(creditsWon, label) => handleReward(20, creditsWon, 'claw', label)}
          onClose={() => setShowClaw(false)}
        />
      )}

      {/* Toast Notification */}
      {toast && (
        <div
          className="toca-badge anim-pop-in"
          style={{
            position: 'fixed',
            top: 74,
            left: '50%',
            transform: 'translateX(-50%)',
            background: '#FEF08A',
            padding: '10px 22px',
            fontSize: 15,
            zIndex: 95,
            boxShadow: '0 6px 0 #3D2314, 0 12px 24px rgba(0,0,0,0.22)',
          }}
        >
          {toast}
        </div>
      )}

      {/* Celebratory Level-Up Banner */}
      {levelBanner && (
        <div
          className="toca-card anim-pop-in"
          style={{
            position: 'fixed',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            padding: '24px 36px',
            background: 'linear-gradient(180deg, #FEF08A 0%, #FDBA74 100%)',
            textAlign: 'center',
            zIndex: 100,
          }}
        >
          <div style={{ fontSize: 52 }}>🎉🏆🎉</div>
          <div style={{ fontSize: 28, fontWeight: 900 }}>{t(save.language, 'levelUp')}</div>
          <div style={{ fontSize: 22, fontWeight: 900, marginTop: 4 }}>
            {t(save.language, 'level')} {levelBanner.level}
          </div>
          <div style={{ fontSize: 16, fontWeight: 800, marginTop: 6 }}>
            ⭐ +{levelBanner.bonus} {t(save.language, 'credits')}!
          </div>
        </div>
      )}
    </div>
  );
};
export default App;
