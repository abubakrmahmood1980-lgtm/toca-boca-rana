import React, { useState } from 'react';
import {
  ShoppingBag,
  Sparkles,
  UserPlus,
  Image as ImageIcon,
  Award,
  Volume2,
  VolumeX,
  Sun,
  Moon,
  Sunset,
  Lock,
  ShieldCheck,
  Globe,
  X,
} from 'lucide-react';
import { DistrictDef, LocationDef, SaveState } from '../types';
import { DISTRICTS, QUESTS, xpForLevel } from '../data/catalog';
import { t } from '../i18n';
import { soundEngine } from '../audio/soundEngine';

interface WorldMapProps {
  save: SaveState;
  onEnterLocation: (loc: LocationDef) => void;
  onOpenShop: (openParentVault?: boolean) => void;
  onOpenCreator: () => void;
  onOpenAlbum: () => void;
  onOpenCrumpets: () => void;
  onOpenQuests: () => void;
  onToggleMusic: () => void;
  onCycleDayTime: () => void;
  onToggleLang: () => void;
  onUnlockDistrict: (district: DistrictDef) => void;
}

export const WorldMap: React.FC<WorldMapProps> = ({
  save,
  onEnterLocation,
  onOpenShop,
  onOpenCreator,
  onOpenAlbum,
  onOpenCrumpets,
  onOpenQuests,
  onToggleMusic,
  onCycleDayTime,
  onToggleLang,
  onUnlockDistrict,
}) => {
  const [selectedDistrict, setSelectedDistrict] = useState<DistrictDef | null>(null);
  const lang = save.language;
  const needXp = xpForLevel(save.level);
  const xpPercent = Math.min(100, Math.round((save.xp / needXp) * 100));

  const claimableQuests = QUESTS.filter(
    (q) => !save.claimedQuests.includes(q.id) && (save.questProgress[q.goalType] || 0) >= q.target
  ).length;

  const skyGradient =
    save.dayTime === 'night'
      ? 'linear-gradient(180deg, #1E1B4B 0%, #312E81 55%, #1E3A8A 100%)'
      : save.dayTime === 'sunset'
        ? 'linear-gradient(180deg, #FB7185 0%, #FDBA74 52%, #38BDF8 100%)'
        : 'linear-gradient(180deg, #5CC8FA 0%, #8EE5FF 48%, #38BDF8 100%)';

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        overflow: 'hidden',
        background: skyGradient,
        transition: 'background 0.6s ease',
      }}
    >
      {/* Top HUD Bar */}
      <div
        style={{
          position: 'absolute',
          top: 12,
          left: 14,
          right: 14,
          zIndex: 30,
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 10,
          pointerEvents: 'none',
        }}
      >
        {/* Left: Rana Profile + Level + XP + Credits */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, pointerEvents: 'auto', flexWrap: 'wrap' }}>
          {/* Rana Level Pill */}
          <button
            className="toca-btn"
            onClick={() => {
              soundEngine.sfx('boop');
              onOpenAlbum();
            }}
            style={{ padding: '4px 14px 4px 5px', background: '#FFFDF5' }}
          >
            <img
              src={save.favoriteRanaFace}
              alt="Rana"
              style={{
                width: 40,
                height: 40,
                borderRadius: '50%',
                border: '2.5px solid #3D2314',
                objectFit: 'cover',
              }}
            />
            <div style={{ textAlign: 'left', lineHeight: 1.1 }}>
              <div style={{ fontSize: 13, fontWeight: 900 }}>
                {lang === 'ku' ? `ڕانا • ئاست ${save.level}` : `Rana • Lv.${save.level}`}
              </div>
              <div
                style={{
                  width: 82,
                  height: 8,
                  background: '#E5E7EB',
                  borderRadius: 999,
                  border: '1.5px solid #3D2314',
                  overflow: 'hidden',
                  marginTop: 3,
                }}
              >
                <div style={{ width: `${xpPercent}%`, height: '100%', background: '#4ADE80' }} />
              </div>
            </div>
          </button>

          {/* Star Credits Pill + Parent Add Credits Shortcut */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <button
              className="toca-btn"
              onClick={() => {
                soundEngine.sfx('coin');
                onOpenShop(false);
              }}
              style={{ padding: '8px 14px', background: '#FEF08A', fontSize: 16 }}
            >
              <span>⭐</span>
              <span>{save.credits.toLocaleString()}</span>
            </button>
            <button
              className="toca-btn"
              onClick={() => {
                soundEngine.sfx('boop');
                onOpenShop(true);
              }}
              style={{ padding: '8px 13px', background: '#FBCFE8', fontSize: 13 }}
              title={t(lang, 'parentVault')}
            >
              <ShieldCheck size={17} />
              <span>{t(lang, 'parentVault')}</span>
            </button>
          </div>
        </div>

        {/* Right: Classic Toca Action Icons */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, pointerEvents: 'auto', flexWrap: 'wrap' }}>
          <button
            className="toca-btn"
            onClick={() => {
              soundEngine.sfx('pop');
              onOpenCreator();
            }}
            style={{ padding: '8px 14px', background: '#C084FC', color: '#FFFFFF', fontSize: 13 }}
          >
            <UserPlus size={18} />
            <span>{t(lang, 'creator')}</span>
          </button>

          <button
            className="toca-btn"
            onClick={() => {
              soundEngine.sfx('pop');
              onOpenShop(false);
            }}
            style={{ padding: '8px 14px', background: '#FB923C', color: '#FFFFFF', fontSize: 13 }}
          >
            <ShoppingBag size={18} />
            <span>{t(lang, 'shop')}</span>
          </button>

          <button
            className="toca-btn"
            onClick={() => {
              soundEngine.sfx('pop');
              onOpenQuests();
            }}
            style={{ padding: '8px 13px', background: '#4ADE80', fontSize: 13, position: 'relative' }}
          >
            <Award size={18} />
            <span>{t(lang, 'quests')}</span>
            {claimableQuests > 0 && (
              <span
                style={{
                  position: 'absolute',
                  top: -7,
                  right: -5,
                  background: '#EF4444',
                  color: '#FFF',
                  border: '2px solid #3D2314',
                  borderRadius: '50%',
                  width: 22,
                  height: 22,
                  fontSize: 12,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {claimableQuests}
              </span>
            )}
          </button>

          <button
            className="toca-btn"
            onClick={() => {
              soundEngine.sfx('pop');
              onOpenCrumpets();
            }}
            style={{ padding: '8px 13px', background: '#F9A8D4', fontSize: 13 }}
          >
            <Sparkles size={18} />
            <span>{save.discoveredCrumpets.length}/14</span>
          </button>

          <button
            className="toca-btn"
            onClick={() => {
              soundEngine.sfx('pop');
              onOpenAlbum();
            }}
            style={{ padding: '8px 13px', background: '#BAE6FD', fontSize: 13 }}
          >
            <ImageIcon size={18} />
            <span>{t(lang, 'album')}</span>
          </button>

          <button
            className="toca-btn"
            onClick={() => {
              soundEngine.sfx('switch');
              onCycleDayTime();
            }}
            style={{ width: 42, height: 42, background: '#FEF9C3' }}
            title={t(lang, 'dayNight')}
          >
            {save.dayTime === 'day' ? <Sun size={19} /> : save.dayTime === 'sunset' ? <Sunset size={19} /> : <Moon size={19} />}
          </button>

          <button
            className="toca-btn"
            onClick={onToggleMusic}
            style={{ width: 42, height: 42, background: save.musicEnabled ? '#A7F3D0' : '#FECACA' }}
            title={t(lang, 'music')}
          >
            {save.musicEnabled ? <Volume2 size={18} /> : <VolumeX size={18} />}
          </button>
        </div>
      </div>

      {/* Decorative Animated Ocean + Bridges + Islands Map */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          overflow: 'auto',
        }}
        className="no-scrollbar"
      >
        <div
          style={{
            position: 'relative',
            width: '100%',
            minWidth: 940,
            height: '100%',
            minHeight: 560,
          }}
        >
          {/* Floating Sun / Moon */}
          <div
            className="anim-float-slow"
            style={{
              position: 'absolute',
              top: 76,
              left: '48%',
              fontSize: 52,
              pointerEvents: 'none',
            }}
          >
            {save.dayTime === 'night' ? '🌙' : '🌞'}
          </div>

          {/* Connecting Bridges SVG */}
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }}
          >
            <line x1="24" y1="52" x2="52" y2="34" stroke="#D97706" strokeWidth="1.2" strokeDasharray="2 1.2" />
            <line x1="52" y1="34" x2="78" y2="44" stroke="#D97706" strokeWidth="1.2" strokeDasharray="2 1.2" />
            <line x1="24" y1="52" x2="20" y2="26" stroke="#D97706" strokeWidth="1.2" strokeDasharray="2 1.2" />
            <line x1="24" y1="52" x2="50" y2="72" stroke="#D97706" strokeWidth="1.2" strokeDasharray="2 1.2" />
            <line x1="78" y1="44" x2="80" y2="22" stroke="#A855F7" strokeWidth="1.1" strokeDasharray="2 1.5" />
          </svg>

          {/* Animated Ocean Waves, Airplane Banner & Sea Friends */}
          <div
            style={{
              position: 'absolute',
              top: 72,
              left: 0,
              animation: 'cloudDrift 26s linear infinite',
              pointerEvents: 'none',
              zIndex: 8,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
              <div
                style={{
                  background: '#FF85B3',
                  border: '3px solid #3D2314',
                  borderRadius: 10,
                  padding: '3px 12px',
                  fontWeight: 900,
                  fontSize: 13,
                  color: '#FFFDF5',
                  boxShadow: '0 3px 0 #3D2314',
                }}
              >
                ⭐ TOCA BOCA RANA ⭐
              </div>
              <span style={{ fontSize: 28 }}>✈️</span>
            </div>
          </div>
          <div style={{ position: 'absolute', left: '10%', bottom: '10%', fontSize: 36, animation: 'waveWater 5s ease-in-out infinite' }}>⛵</div>
          <div style={{ position: 'absolute', left: '68%', bottom: '12%', fontSize: 32, animation: 'waveWater 6s ease-in-out infinite' }}>🐳</div>
          <div style={{ position: 'absolute', left: '37%', top: '53%', fontSize: 26, animation: 'waveWater 4.5s ease-in-out infinite' }}>🦆</div>

          {/* 6 Studio-Grade Illustrated Toca Boca District Islands */}
          {DISTRICTS.map((dist) => {
            const isUnlocked = save.unlockedDistricts.includes(dist.id);
            const islandFill =
              dist.id === 'space_kingdom'
                ? '#EDE9FE'
                : dist.id === 'voxella'
                  ? '#FDE68A'
                  : dist.id === 'morning_meadows'
                    ? '#FED7AA'
                    : '#86EFAC';
            const cliffFill =
              dist.id === 'space_kingdom'
                ? '#C4B5FD'
                : dist.id === 'voxella'
                  ? '#F59E0B'
                  : '#D99B66';

            return (
              <div
                key={dist.id}
                onClick={() => {
                  soundEngine.sfx(isUnlocked ? 'pop' : 'boop');
                  setSelectedDistrict(dist);
                }}
                style={{
                  position: 'absolute',
                  left: `${dist.x}%`,
                  top: `${dist.y}%`,
                  transform: 'translate(-50%, -50%)',
                  cursor: 'pointer',
                  zIndex: 10,
                  textAlign: 'center',
                  filter: isUnlocked
                    ? 'drop-shadow(0 10px 10px rgba(30,58,138,0.22))'
                    : 'grayscale(0.45) drop-shadow(0 8px 8px rgba(30,58,138,0.18))',
                }}
              >
                {/* Sculpted Illustrated SVG Island with Miniature Toca Buildings */}
                <svg
                  viewBox="0 0 220 145"
                  width="215"
                  height="142"
                  className={isUnlocked ? 'anim-float-gentle' : ''}
                  style={{ overflow: 'visible', display: 'block', margin: '0 auto' }}
                >
                  {/* Water Ripple Ring */}
                  <ellipse cx="110" cy="126" rx="102" ry="18" fill="rgba(255,255,255,0.42)" />
                  {/* Island Cliff Base */}
                  <path d="M22 104 Q110 146 198 104 L190 120 Q110 148 30 120 Z" fill={cliffFill} stroke="#3D2314" strokeWidth="4" />
                  {/* Lush Island Top */}
                  <ellipse cx="110" cy="102" rx="92" ry="26" fill={islandFill} stroke="#3D2314" strokeWidth="4.2" />

                  {/* District-specific Miniature Illustrated Toca Buildings! */}
                  {dist.id === 'bop_city' && (
                    <g>
                      {/* Pink Loft Building */}
                      <rect x="42" y="42" width="48" height="58" rx="10" fill="#FBCFE8" stroke="#3D2314" strokeWidth="3.8" />
                      <path d="M36 46 L66 22 L96 46 Z" fill="#FF6B8B" stroke="#3D2314" strokeWidth="3.8" strokeLinejoin="round" />
                      <rect x="52" y="54" width="12" height="12" rx="3" fill="#BAE6FD" stroke="#3D2314" strokeWidth="2.4" />
                      <rect x="70" y="54" width="12" height="12" rx="3" fill="#BAE6FD" stroke="#3D2314" strokeWidth="2.4" />
                      <rect x="60" y="76" width="14" height="24" rx="5" fill="#FDE047" stroke="#3D2314" strokeWidth="2.5" />
                      {/* Iconic Toca Tailor Tower */}
                      <rect x="102" y="34" width="38" height="68" rx="10" fill="#93C5FD" stroke="#3D2314" strokeWidth="3.8" />
                      <circle cx="121" cy="24" r="16" fill="#FDE047" stroke="#3D2314" strokeWidth="3.5" />
                      <rect x="110" y="50" width="22" height="12" rx="4" fill="#FFFDF5" stroke="#3D2314" strokeWidth="2.4" />
                      {/* Post Office Box */}
                      <rect x="148" y="60" width="34" height="40" rx="8" fill="#FB923C" stroke="#3D2314" strokeWidth="3.5" />
                      <text x="155" y="86" fontSize="18">🎁</text>
                      {/* Cute Trees */}
                      <circle cx="28" cy="84" r="13" fill="#4ADE80" stroke="#3D2314" strokeWidth="3" />
                      <circle cx="188" cy="84" r="12" fill="#4ADE80" stroke="#3D2314" strokeWidth="3" />
                    </g>
                  )}

                  {dist.id === 'ok_street' && (
                    <g>
                      {/* Sarbasti School House */}
                      <rect x="44" y="42" width="76" height="58" rx="10" fill="#FEF08A" stroke="#3D2314" strokeWidth="3.8" />
                      <path d="M36 46 L82 18 L128 46 Z" fill="#60A5FA" stroke="#3D2314" strokeWidth="3.8" strokeLinejoin="round" />
                      <circle cx="82" cy="34" r="8" fill="#FFFDF5" stroke="#3D2314" strokeWidth="2.4" />
                      <rect x="72" y="74" width="20" height="26" rx="5" fill="#F472B6" stroke="#3D2314" strokeWidth="2.6" />
                      {/* Arcade Cabinet Building */}
                      <rect x="128" y="50" width="48" height="52" rx="10" fill="#818CF8" stroke="#3D2314" strokeWidth="3.8" />
                      <rect x="138" y="60" width="28" height="20" rx="4" fill="#E0F2FE" stroke="#3D2314" strokeWidth="2.4" />
                      <text x="144" y="77" fontSize="16">🕹️</text>
                    </g>
                  )}

                  {dist.id === 'voxella' && (
                    <g>
                      {/* Concert Stage Arch */}
                      <path d="M46 100 L46 46 A42 36 0 0 1 130 46 L130 100 Z" fill="#C084FC" stroke="#3D2314" strokeWidth="3.8" />
                      <path d="M58 100 L58 54 A30 24 0 0 1 118 54 L118 100 Z" fill="#3B0764" stroke="#3D2314" strokeWidth="3" />
                      <text x="74" y="84" fontSize="26">🎸</text>
                      {/* Palm Tree & Beach Umbrella */}
                      <path d="M158 102 Q166 72 156 50" stroke="#C68658" strokeWidth="7" fill="none" strokeLinecap="round" />
                      <ellipse cx="144" cy="48" rx="16" ry="7" fill="#4ADE80" stroke="#3D2314" strokeWidth="2.8" transform="rotate(-20 144 48)" />
                      <ellipse cx="168" cy="48" rx="16" ry="7" fill="#22C55E" stroke="#3D2314" strokeWidth="2.8" transform="rotate(20 168 48)" />
                    </g>
                  )}

                  {dist.id === 'morning_meadows' && (
                    <g>
                      {/* Carnival Ferris Wheel */}
                      <circle cx="80" cy="54" r="30" fill="none" stroke="#F472B6" strokeWidth="5" />
                      <circle cx="80" cy="54" r="24" fill="none" stroke="#3D2314" strokeWidth="2.5" strokeDasharray="5 5" />
                      <line x1="80" y1="54" x2="62" y2="100" stroke="#3D2314" strokeWidth="4" />
                      <line x1="80" y1="54" x2="98" y2="100" stroke="#3D2314" strokeWidth="4" />
                      <circle cx="80" cy="24" r="6" fill="#FDE047" stroke="#3D2314" strokeWidth="2.2" />
                      <circle cx="110" cy="54" r="6" fill="#38BDF8" stroke="#3D2314" strokeWidth="2.2" />
                      <circle cx="50" cy="54" r="6" fill="#4ADE80" stroke="#3D2314" strokeWidth="2.2" />
                      {/* Giant Pumpkin & Cozy Barn */}
                      <rect x="128" y="54" width="48" height="46" rx="8" fill="#FB923C" stroke="#3D2314" strokeWidth="3.8" />
                      <path d="M122 58 L152 34 L182 58 Z" fill="#EF4444" stroke="#3D2314" strokeWidth="3.6" />
                      <text x="140" y="92" fontSize="22">🎃</text>
                    </g>
                  )}

                  {dist.id === 'rana_villa' && (
                    <g>
                      {/* Pink Royal Castle Towers */}
                      <rect x="52" y="34" width="26" height="66" rx="6" fill="#FBCFE8" stroke="#3D2314" strokeWidth="3.6" />
                      <polygon points="48,36 65,10 82,36" fill="#FF85B3" stroke="#3D2314" strokeWidth="3.6" strokeLinejoin="round" />
                      <rect x="142" y="34" width="26" height="66" rx="6" fill="#FBCFE8" stroke="#3D2314" strokeWidth="3.6" />
                      <polygon points="138,36 155,10 172,36" fill="#FF85B3" stroke="#3D2314" strokeWidth="3.6" strokeLinejoin="round" />
                      <rect x="74" y="48" width="72" height="54" rx="8" fill="#FFFDF5" stroke="#3D2314" strokeWidth="3.8" />
                      <path d="M98 102 L98 76 A12 12 0 0 1 122 76 L122 102 Z" fill="#FDE047" stroke="#3D2314" strokeWidth="3" />
                      {/* Sparkling Turquoise Pool */}
                      <ellipse cx="110" cy="112" rx="34" ry="8" fill="#38BDF8" stroke="#3D2314" strokeWidth="2.8" />
                    </g>
                  )}

                  {dist.id === 'space_kingdom' && (
                    <g>
                      {/* Rainbow Arc & Star Palace */}
                      <path d="M44 96 A66 54 0 0 1 176 96" fill="none" stroke="#FF85B3" strokeWidth="7" />
                      <path d="M52 96 A58 46 0 0 1 168 96" fill="none" stroke="#FDE047" strokeWidth="7" />
                      <path d="M60 96 A50 38 0 0 1 160 96" fill="none" stroke="#38BDF8" strokeWidth="7" />
                      <circle cx="110" cy="64" r="24" fill="#A78BFA" stroke="#3D2314" strokeWidth="3.8" />
                      <text x="95" y="75" fontSize="28">🚀</text>
                    </g>
                  )}
                </svg>

                {/* Crisp Toca Pill Banner Under Island */}
                <div
                  className="toca-badge"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 6,
                    background: isUnlocked ? '#FFFDF5' : '#E2E8F0',
                    padding: '5px 14px',
                    marginTop: -12,
                    fontSize: 13,
                    position: 'relative',
                    zIndex: 2,
                  }}
                >
                  <span>{dist.icon}</span>
                  <span>{lang === 'ku' ? dist.nameKu : dist.name}</span>
                  {isUnlocked ? (
                    <span
                      style={{
                        background: dist.color,
                        padding: '1px 7px',
                        borderRadius: 999,
                        border: '2px solid #3D2314',
                        fontSize: 11,
                      }}
                    >
                      {dist.locations.length} ▶
                    </span>
                  ) : (
                    <span
                      style={{
                        background: '#FEF08A',
                        padding: '1px 7px',
                        borderRadius: 999,
                        border: '2px solid #3D2314',
                        fontSize: 11,
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 3,
                      }}
                    >
                      <Lock size={11} /> ⭐{dist.cost}
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* District Building Picker Modal */}
      {selectedDistrict && (
        <div
          onClick={() => setSelectedDistrict(null)}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(30, 27, 75, 0.55)',
            backdropFilter: 'blur(4px)',
            zIndex: 60,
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
              width: 'min(680px, 95vw)',
              maxHeight: '85vh',
              overflowY: 'auto',
              padding: 22,
              background: '#FFFDF5',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: '50%',
                    background: selectedDistrict.color,
                    border: '3px solid #3D2314',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 26,
                  }}
                >
                  {selectedDistrict.icon}
                </span>
                <div>
                  <h2 style={{ margin: 0, fontSize: 22 }}>
                    {lang === 'ku' ? selectedDistrict.nameKu : selectedDistrict.name}
                  </h2>
                  <div style={{ fontSize: 13, opacity: 0.78 }}>
                    {lang === 'ku' ? selectedDistrict.subtitleKu : selectedDistrict.subtitle}
                  </div>
                </div>
              </div>
              <button
                className="toca-btn"
                onClick={() => setSelectedDistrict(null)}
                style={{ width: 40, height: 40, background: '#FECACA' }}
              >
                <X size={20} />
              </button>
            </div>

            {save.unlockedDistricts.includes(selectedDistrict.id) ? (
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(185px, 1fr))',
                  gap: 14,
                }}
              >
                {selectedDistrict.locations.map((loc) => (
                  <button
                    key={loc.id}
                    className="toca-btn"
                    onClick={() => {
                      soundEngine.sfx('door');
                      soundEngine.playMusic(selectedDistrict.musicTrack);
                      setSelectedDistrict(null);
                      onEnterLocation(loc);
                    }}
                    style={{
                      flexDirection: 'column',
                      borderRadius: 22,
                      padding: 16,
                      background: `linear-gradient(180deg, #FFFFFF 0%, ${loc.wallAccent}66 100%)`,
                      textAlign: 'center',
                    }}
                  >
                    <div style={{ fontSize: 42 }}>{loc.icon}</div>
                    <div style={{ fontSize: 15, fontWeight: 900 }}>
                      {lang === 'ku' ? loc.nameKu : loc.name}
                    </div>
                    {loc.customizable && (
                      <span
                        style={{
                          fontSize: 11,
                          background: '#60A5FA',
                          color: '#FFF',
                          padding: '2px 9px',
                          borderRadius: 999,
                          border: '2px solid #3D2314',
                        }}
                      >
                        🔨 {t(lang, 'buildMode')}
                      </span>
                    )}
                  </button>
                ))}
              </div>
            ) : (
              <div style={{ textAlign: 'center', padding: '18px 10px' }}>
                <div style={{ fontSize: 56, marginBottom: 8 }}>🔒</div>
                <p style={{ fontSize: 16, fontWeight: 700, margin: '0 0 16px' }}>
                  {lang === 'ku'
                    ? `ئەم جیهانە بە ${selectedDistrict.cost} کرێدت دەکرێتەوە!`
                    : `Unlock this entire world for ⭐ ${selectedDistrict.cost} Credits!`}
                </p>
                <div style={{ display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap' }}>
                  <button
                    className="toca-btn"
                    onClick={() => {
                      onUnlockDistrict(selectedDistrict);
                      if (save.credits >= selectedDistrict.cost) {
                        setSelectedDistrict(null);
                      }
                    }}
                    style={{
                      padding: '12px 28px',
                      background: save.credits >= selectedDistrict.cost ? '#4ADE80' : '#E5E7EB',
                      fontSize: 16,
                    }}
                  >
                    ⭐ {t(lang, 'unlock')} ({selectedDistrict.cost})
                  </button>
                  <button
                    className="toca-btn"
                    onClick={() => {
                      setSelectedDistrict(null);
                      onOpenShop(true);
                    }}
                    style={{ padding: '12px 22px', background: '#FBCFE8', fontSize: 15 }}
                  >
                    <ShieldCheck size={18} />
                    {t(lang, 'addCredits')}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
