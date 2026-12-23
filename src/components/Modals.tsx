import React, { useState } from 'react';
import { X, Sparkles, Check, Award, Star } from 'lucide-react';
import { SaveState } from '../types';
import { CRUMPETS, QUESTS, RANA_PHOTOS } from '../data/catalog';
import { t } from '../i18n';
import { soundEngine } from '../audio/soundEngine';

/* ==================== 1. RANA'S PHOTO ALBUM ==================== */
interface PhotoAlbumModalProps {
  save: SaveState;
  onSelectRanaFace: (faceSrc: string) => void;
  onClose: () => void;
}

export const PhotoAlbumModal: React.FC<PhotoAlbumModalProps> = ({
  save,
  onSelectRanaFace,
  onClose,
}) => {
  const lang = save.language;
  const [zoomPhoto, setZoomPhoto] = useState<(typeof RANA_PHOTOS)[0] | null>(null);

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 68,
        background: 'rgba(30, 27, 75, 0.65)',
        backdropFilter: 'blur(5px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 14,
      }}
    >
      <div
        className="toca-card anim-pop-in"
        onClick={(e) => e.stopPropagation()}
        style={{
          width: 'min(860px, 96vw)',
          maxHeight: '90vh',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            padding: '14px 18px',
            background: '#FBCFE8',
            borderBottom: '4px solid #3D2314',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <h2 style={{ margin: 0, fontSize: 20 }}>📸 {t(lang, 'album')} (18 ⭐)</h2>
          <button className="toca-btn" onClick={onClose} style={{ width: 38, height: 38, background: '#FECACA' }}>
            <X size={20} />
          </button>
        </div>

        <div style={{ flex: 1, overflowY: 'auto', padding: 18 }}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))',
              gap: 14,
            }}
          >
            {RANA_PHOTOS.map((ph) => {
              const isCurrent = save.favoriteRanaFace === ph.faceSrc;
              return (
                <div
                  key={ph.id}
                  style={{
                    background: '#FFFFFF',
                    border: isCurrent ? '4px solid #EC4899' : '3px solid #3D2314',
                    borderRadius: 18,
                    padding: 8,
                    boxShadow: '0 4px 0 #3D2314',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 6,
                  }}
                >
                  <img
                    src={ph.gallerySrc}
                    alt={ph.caption}
                    onClick={() => setZoomPhoto(ph)}
                    style={{
                      width: '100%',
                      height: 155,
                      objectFit: 'cover',
                      objectPosition: 'top center',
                      borderRadius: 12,
                      cursor: 'pointer',
                    }}
                  />
                  <div style={{ fontSize: 11, fontWeight: 900, textAlign: 'center' }}>
                    {lang === 'ku' ? ph.captionKu : ph.caption}
                  </div>
                  <button
                    className="toca-btn"
                    onClick={() => {
                      soundEngine.sfx('magic');
                      onSelectRanaFace(ph.faceSrc);
                    }}
                    style={{
                      padding: '5px 8px',
                      fontSize: 11,
                      background: isCurrent ? '#4ADE80' : '#FEF08A',
                    }}
                  >
                    {isCurrent ? '✅ ' : '⭐ '}
                    {t(lang, 'setAsRanaFace')}
                  </button>
                </div>
              );
            })}
          </div>

          {save.snapshots.length > 0 && (
            <div style={{ marginTop: 22 }}>
              <h3 style={{ margin: '0 0 10px' }}>
                🎞️ {lang === 'ku' ? 'یادگارییەکانی ناو یارییەکە' : 'In-Game Snapshots'}
              </h3>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                {save.snapshots.map((sn) => (
                  <div
                    key={sn.id}
                    className="toca-badge"
                    style={{ padding: '8px 14px', background: '#E0F2FE', fontSize: 12 }}
                  >
                    📸 {sn.locationName} • {new Date(sn.timestamp).toLocaleTimeString()}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Lightbox Zoom */}
      {zoomPhoto && (
        <div
          onClick={() => setZoomPhoto(null)}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.8)',
            zIndex: 80,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 20,
          }}
        >
          <img
            src={zoomPhoto.gallerySrc}
            alt={zoomPhoto.caption}
            style={{
              maxWidth: '90vw',
              maxHeight: '75vh',
              borderRadius: 24,
              border: '5px solid #FFFDF5',
            }}
          />
          <div style={{ color: '#FFF', fontWeight: 900, fontSize: 18, marginTop: 12 }}>
            {lang === 'ku' ? zoomPhoto.captionKu : zoomPhoto.caption}
          </div>
        </div>
      )}
    </div>
  );
};

/* ==================== 2. CRUMPET BOOK ==================== */
export const CrumpetsModal: React.FC<{ save: SaveState; onClose: () => void }> = ({
  save,
  onClose,
}) => {
  const lang = save.language;
  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 68,
        background: 'rgba(30, 27, 75, 0.65)',
        backdropFilter: 'blur(5px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 14,
      }}
    >
      <div
        className="toca-card anim-pop-in"
        onClick={(e) => e.stopPropagation()}
        style={{
          width: 'min(780px, 95vw)',
          maxHeight: '88vh',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            padding: '14px 18px',
            background: '#DDD6FE',
            borderBottom: '4px solid #3D2314',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <h2 style={{ margin: 0, fontSize: 20, display: 'flex', alignItems: 'center', gap: 8 }}>
            <Sparkles size={22} /> {t(lang, 'crumpets')} ({save.discoveredCrumpets.length}/14)
          </h2>
          <button className="toca-btn" onClick={onClose} style={{ width: 38, height: 38, background: '#FECACA' }}>
            <X size={20} />
          </button>
        </div>

        <div
          style={{
            flex: 1,
            overflowY: 'auto',
            padding: 18,
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(210px, 1fr))',
            gap: 12,
          }}
        >
          {CRUMPETS.map((cr) => {
            const found = save.discoveredCrumpets.includes(cr.id);
            return (
              <div
                key={cr.id}
                style={{
                  borderRadius: 20,
                  border: '3px solid #3D2314',
                  background: found ? `${cr.color}55` : '#F1F5F9',
                  padding: 14,
                  textAlign: 'center',
                  boxShadow: '0 4px 0 #3D2314',
                }}
              >
                <div style={{ fontSize: 42, filter: found ? 'none' : 'grayscale(1) opacity(0.35)' }}>
                  {cr.emoji}
                </div>
                <div style={{ fontWeight: 900, fontSize: 15, marginTop: 4 }}>
                  {found ? (lang === 'ku' ? cr.nameKu : cr.name) : '???'}
                </div>
                <div style={{ fontSize: 11, opacity: 0.82, marginTop: 5, lineHeight: 1.4 }}>
                  {lang === 'ku' ? cr.hintKu : cr.hint}
                </div>
                {found && (
                  <div style={{ marginTop: 6, fontSize: 11, fontWeight: 900, color: '#15803D' }}>
                    ✅ {lang === 'ku' ? 'دۆزرایەوە!' : 'Discovered!'}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

/* ==================== 3. QUESTS & REWARDS ==================== */
export const QuestsModal: React.FC<{
  save: SaveState;
  onClaimQuest: (questId: string) => void;
  onClose: () => void;
}> = ({ save, onClaimQuest, onClose }) => {
  const lang = save.language;
  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 68,
        background: 'rgba(30, 27, 75, 0.65)',
        backdropFilter: 'blur(5px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 14,
      }}
    >
      <div
        className="toca-card anim-pop-in"
        onClick={(e) => e.stopPropagation()}
        style={{
          width: 'min(680px, 95vw)',
          maxHeight: '88vh',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            padding: '14px 18px',
            background: '#A7F3D0',
            borderBottom: '4px solid #3D2314',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <h2 style={{ margin: 0, fontSize: 20, display: 'flex', alignItems: 'center', gap: 8 }}>
            <Award size={22} /> {t(lang, 'quests')}
          </h2>
          <button className="toca-btn" onClick={onClose} style={{ width: 38, height: 38, background: '#FECACA' }}>
            <X size={20} />
          </button>
        </div>

        <div style={{ flex: 1, overflowY: 'auto', padding: 16, display: 'flex', flexDirection: 'column', gap: 10 }}>
          {QUESTS.map((q) => {
            const prog = Math.min(q.target, save.questProgress[q.goalType] || 0);
            const claimed = save.claimedQuests.includes(q.id);
            const ready = prog >= q.target && !claimed;
            return (
              <div
                key={q.id}
                style={{
                  borderRadius: 18,
                  border: '3px solid #3D2314',
                  background: claimed ? '#F1F5F9' : ready ? '#FEF9C3' : '#FFFFFF',
                  padding: '12px 14px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 12,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{ fontSize: 32 }}>{q.icon}</div>
                  <div>
                    <div style={{ fontWeight: 900, fontSize: 14 }}>
                      {lang === 'ku' ? q.titleKu : q.title}
                    </div>
                    <div style={{ fontSize: 12, opacity: 0.8, marginTop: 2 }}>
                      {prog}/{q.target} • ⭐ +{q.rewardCredits} • ✨ +{q.rewardXp} XP
                    </div>
                  </div>
                </div>

                {claimed ? (
                  <span style={{ fontWeight: 900, fontSize: 13, color: '#16A34A', display: 'flex', alignItems: 'center', gap: 4 }}>
                    <Check size={16} /> {t(lang, 'claimed')}
                  </span>
                ) : ready ? (
                  <button
                    className="toca-btn"
                    onClick={() => {
                      soundEngine.sfx('levelup');
                      onClaimQuest(q.id);
                    }}
                    style={{ padding: '7px 16px', background: '#4ADE80', fontSize: 13 }}
                  >
                    <Star size={15} /> {t(lang, 'claim')}
                  </button>
                ) : (
                  <div
                    style={{
                      width: 72,
                      height: 12,
                      borderRadius: 999,
                      border: '2px solid #3D2314',
                      background: '#E5E7EB',
                      overflow: 'hidden',
                    }}
                  >
                    <div
                      style={{
                        width: `${(prog / q.target) * 100}%`,
                        height: '100%',
                        background: '#60A5FA',
                      }}
                    />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

/* ==================== 4. CLAW MACHINE MINI-GAME ==================== */
export const ClawMachineModal: React.FC<{
  save: SaveState;
  onWin: (creditsWon: number, prizeName: string) => void;
  onSpend: (cost: number) => boolean;
  onClose: () => void;
}> = ({ save, onWin, onSpend, onClose }) => {
  const lang = save.language;
  const [clawX, setClawX] = useState(50);
  const [dropping, setDropping] = useState(false);
  const [prizeMsg, setPrizeMsg] = useState('');

  const prizes = [
    { x: 18, emoji: '⚡', name: 'Pikachu Plush', nameKu: 'پیکاچۆ', reward: 55 },
    { x: 38, emoji: '🦄', name: 'Unicorn Plush', nameKu: 'یۆنیکۆرن', reward: 70 },
    { x: 58, emoji: '🧸', name: 'Teddy Bear', nameKu: 'ورچە بوکەڵە', reward: 45 },
    { x: 78, emoji: '👑', name: 'Golden Star Prize', nameKu: 'خەڵاتی زێڕین', reward: 95 },
  ];

  const handleDrop = () => {
    if (dropping) return;
    if (!onSpend(20)) {
      soundEngine.sfx('error');
      setPrizeMsg(t(lang, 'notEnoughCredits'));
      return;
    }
    soundEngine.sfx('claw');
    setDropping(true);
    setPrizeMsg('');
    window.setTimeout(() => {
      const hit = prizes.find((p) => Math.abs(p.x - clawX) < 13);
      setDropping(false);
      if (hit) {
        soundEngine.sfx('gift');
        const label = `${hit.emoji} ${lang === 'ku' ? hit.nameKu : hit.name} (+${hit.reward} ⭐)`;
        setPrizeMsg(label);
        onWin(hit.reward, label);
      } else {
        soundEngine.sfx('drop');
        setPrizeMsg(lang === 'ku' ? 'کەمێک لای دا! دووبارە هەوڵبدە!' : 'So close! Try again!');
      }
    }, 950);
  };

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 70,
        background: 'rgba(15, 23, 42, 0.72)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 16,
      }}
    >
      <div
        className="toca-card anim-pop-in"
        onClick={(e) => e.stopPropagation()}
        style={{ width: 'min(460px, 95vw)', padding: 20, background: '#FDF2F8', textAlign: 'center' }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <h3 style={{ margin: 0 }}>🕹️ {lang === 'ku' ? 'ئامێری چنگی بوکەڵە' : 'Claw Machine'}</h3>
          <button className="toca-btn" onClick={onClose} style={{ width: 34, height: 34, background: '#FECACA' }}>
            <X size={18} />
          </button>
        </div>

        {/* Glass Box */}
        <div
          style={{
            position: 'relative',
            height: 210,
            borderRadius: 20,
            border: '4px solid #3D2314',
            background: 'linear-gradient(180deg, #E0F2FE 0%, #FCE7F3 100%)',
            overflow: 'hidden',
            marginBottom: 14,
          }}
        >
          {/* Claw Rod */}
          <div
            style={{
              position: 'absolute',
              left: `${clawX}%`,
              top: 0,
              transform: 'translateX(-50%)',
              transition: 'left 0.15s ease',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
            }}
          >
            <div
              style={{
                width: 6,
                height: dropping ? 135 : 32,
                background: '#3D2314',
                transition: 'height 0.45s ease',
              }}
            />
            <div style={{ fontSize: 28, marginTop: -6 }}>🪝</div>
          </div>

          {/* Prizes at Bottom */}
          {prizes.map((p, idx) => (
            <div
              key={idx}
              style={{
                position: 'absolute',
                left: `${p.x}%`,
                bottom: 10,
                transform: 'translateX(-50%)',
                fontSize: 42,
              }}
            >
              {p.emoji}
            </div>
          ))}
        </div>

        {/* Controls */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: 12, marginBottom: 12 }}>
          <button
            className="toca-btn"
            onClick={() => setClawX((x) => Math.max(12, x - 10))}
            style={{ padding: '10px 18px', background: '#BAE6FD', fontSize: 18 }}
          >
            ◀
          </button>
          <button
            className="toca-btn"
            onClick={handleDrop}
            style={{ padding: '10px 22px', background: '#4ADE80', fontSize: 15 }}
          >
            🎯 {t(lang, 'clawPlay')}
          </button>
          <button
            className="toca-btn"
            onClick={() => setClawX((x) => Math.min(88, x + 10))}
            style={{ padding: '10px 18px', background: '#BAE6FD', fontSize: 18 }}
          >
            ▶
          </button>
        </div>

        {prizeMsg && (
          <div
            className="toca-badge"
            style={{ display: 'inline-block', padding: '6px 14px', background: '#FEF08A', fontSize: 14 }}
          >
            {prizeMsg}
          </div>
        )}
      </div>
    </div>
  );
};
