import React, { useState } from 'react';
import { ArrowLeft, Plus, Save, Sparkles } from 'lucide-react';
import { CharacterProfile, Language } from '../types';
import {
  BAG_OPTIONS,
  GLASSES_OPTIONS,
  HAIR_COLORS,
  HAIR_STYLES,
  HAT_OPTIONS,
  OUTFITS,
  RANA_PHOTOS,
  SKIN_TONES,
} from '../data/catalog';
import { t } from '../i18n';
import { soundEngine } from '../audio/soundEngine';
import { TocaCharacter } from './TocaCharacter';

interface CharacterCreatorProps {
  characters: CharacterProfile[];
  lang: Language;
  onSaveCharacter: (char: CharacterProfile, isNew: boolean) => void;
  onClose: () => void;
}

export const CharacterCreator: React.FC<CharacterCreatorProps> = ({
  characters,
  lang,
  onSaveCharacter,
  onClose,
}) => {
  const editableChars = characters.filter((c) => !c.isPet && !c.isCrumpet);
  const [editing, setEditing] = useState<CharacterProfile>({ ...editableChars[0] });
  const [isNew, setIsNew] = useState(false);
  const [tab, setTab] = useState<'face' | 'hair' | 'outfit' | 'extras'>('face');

  const startNewCharacter = () => {
    soundEngine.sfx('pop');
    setIsNew(true);
    setEditing({
      id: `custom_${Date.now()}`,
      name: 'New Friend',
      nameKu: 'هاوڕێی نوێ',
      faceMode: 'cartoon',
      photoFace: './photos/faces/rana_face_03.png',
      skinColor: '#F6C6A4',
      hairStyle: 'pigtails',
      hairColor: '#FF6B9D',
      outfit: 'rainbow',
      outfitColor: '#FF85B3',
      glasses: 'pink',
      hat: 'bow',
      bag: 'kuromi',
      size: 'kid',
      defaultExpression: 'happy',
    });
  };

  const handleSave = () => {
    soundEngine.sfx('gift');
    onSaveCharacter(editing, isNew);
    setIsNew(false);
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 55,
        background: 'linear-gradient(135deg, #FCE7F3 0%, #E0F2FE 50%, #FEF9C3 100%)',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Top Bar */}
      <div
        style={{
          padding: '12px 16px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderBottom: '4px solid #3D2314',
          background: '#FFFDF5',
          gap: 10,
          flexWrap: 'wrap',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <button
            className="toca-btn"
            onClick={() => {
              soundEngine.sfx('door');
              onClose();
            }}
            style={{ padding: '8px 14px', background: '#FEF08A', fontSize: 14 }}
          >
            <ArrowLeft size={18} />
            <span>{t(lang, 'back')}</span>
          </button>
          <h2 style={{ margin: 0, fontSize: 20 }}>🎨 {t(lang, 'creator')}</h2>
        </div>

        <div style={{ display: 'flex', gap: 8 }}>
          <button
            className="toca-btn"
            onClick={startNewCharacter}
            style={{ padding: '8px 14px', background: '#BAE6FD', fontSize: 13 }}
          >
            <Plus size={16} />
            <span>{t(lang, 'newChar')}</span>
          </button>
          <button
            className="toca-btn"
            onClick={handleSave}
            style={{ padding: '8px 18px', background: '#4ADE80', fontSize: 14 }}
          >
            <Save size={16} />
            <span>{t(lang, 'saveChar')}</span>
          </button>
        </div>
      </div>

      {/* Main Split Studio */}
      <div
        style={{
          flex: 1,
          display: 'grid',
          gridTemplateColumns: 'minmax(250px, 340px) 1fr',
          overflow: 'hidden',
        }}
      >
        {/* Left: Live Animated Stage + Cast Selector */}
        <div
          style={{
            borderRight: '4px solid #3D2314',
            padding: 16,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'space-between',
            background: 'radial-gradient(circle at 50% 40%, #FFFFFF, #FCE7F3)',
            overflowY: 'auto',
          }}
        >
          {/* Cast Strip */}
          <div style={{ width: '100%', display: 'flex', gap: 8, overflowX: 'auto', paddingBottom: 6 }} className="no-scrollbar">
            {editableChars.map((ch) => (
              <button
                key={ch.id}
                onClick={() => {
                  soundEngine.sfx('boop');
                  setIsNew(false);
                  setEditing({ ...ch });
                }}
                style={{
                  minWidth: 58,
                  padding: '6px 4px',
                  borderRadius: 16,
                  border: !isNew && editing.id === ch.id ? '3.5px solid #2563EB' : '2.5px solid #3D2314',
                  background: '#FFFDF5',
                  cursor: 'pointer',
                  fontSize: 11,
                  fontWeight: 900,
                }}
              >
                {ch.faceMode === 'photo' && ch.photoFace ? (
                  <img
                    src={ch.photoFace}
                    alt={ch.name}
                    style={{ width: 38, height: 38, borderRadius: '50%', objectFit: 'cover', border: '2px solid #3D2314' }}
                  />
                ) : (
                  <div style={{ fontSize: 26 }}>👧</div>
                )}
                <div style={{ marginTop: 2, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {lang === 'ku' ? ch.nameKu : ch.name}
                </div>
              </button>
            ))}
          </div>

          {/* Big Animated Character Preview */}
          <div style={{ margin: '12px 0' }}>
            <TocaCharacter profile={editing} action="dance" scale={1.55} lang={lang} />
          </div>

          {/* Name Input + Face Mode Toggle */}
          <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 8 }}>
            <input
              type="text"
              value={lang === 'ku' ? editing.nameKu : editing.name}
              onChange={(e) => {
                const v = e.target.value;
                setEditing({
                  ...editing,
                  name: lang === 'en' ? v : editing.name,
                  nameKu: lang === 'ku' ? v : editing.nameKu,
                });
              }}
              placeholder={t(lang, 'charName')}
              style={{
                width: '100%',
                padding: '9px 14px',
                borderRadius: 999,
                border: '3px solid #3D2314',
                fontWeight: 800,
                fontSize: 15,
                textAlign: 'center',
                background: '#FFFFFF',
              }}
            />

            <div style={{ display: 'flex', gap: 6, justifyContent: 'center' }}>
              <button
                className="toca-btn"
                onClick={() => {
                  soundEngine.sfx('magic');
                  setEditing({
                    ...editing,
                    faceMode: 'photo',
                    photoFace: editing.photoFace || './photos/faces/rana_face_01.png',
                  });
                }}
                style={{
                  flex: 1,
                  padding: '7px 10px',
                  fontSize: 12,
                  background: editing.faceMode === 'photo' ? '#F472B6' : '#FFFFFF',
                  color: editing.faceMode === 'photo' ? '#FFFFFF' : '#3D2314',
                }}
              >
                📷 {t(lang, 'photoFace')}
              </button>
              <button
                className="toca-btn"
                onClick={() => {
                  soundEngine.sfx('magic');
                  setEditing({ ...editing, faceMode: 'cartoon' });
                }}
                style={{
                  flex: 1,
                  padding: '7px 10px',
                  fontSize: 12,
                  background: editing.faceMode === 'cartoon' ? '#60A5FA' : '#FFFFFF',
                  color: editing.faceMode === 'cartoon' ? '#FFFFFF' : '#3D2314',
                }}
              >
                🎨 {t(lang, 'cartoonFace')}
              </button>
            </div>
          </div>
        </div>

        {/* Right: Customization Controls */}
        <div style={{ padding: 18, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 16 }}>
          {/* Category Tabs */}
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {(
              [
                ['face', '😊', lang === 'ku' ? 'ڕووخسار و پێست' : 'Face & Photo'],
                ['hair', '💇‍♀️', lang === 'ku' ? 'قژ و ڕەنگ' : 'Hair'],
                ['outfit', '👗', t(lang, 'outfit')],
                ['extras', '👑', lang === 'ku' ? 'چاویلکە، کڵاو، جانتا' : 'Glasses, Hats & Bags'],
              ] as const
            ).map(([k, ic, lb]) => (
              <button
                key={k}
                className="toca-btn"
                onClick={() => {
                  soundEngine.sfx('boop');
                  setTab(k);
                }}
                style={{
                  padding: '8px 16px',
                  fontSize: 13,
                  background: tab === k ? '#FDE047' : '#FFFFFF',
                }}
              >
                <span>{ic}</span>
                <span>{lb}</span>
              </button>
            ))}
          </div>

          {tab === 'face' && (
            <>
              <div>
                <h4 style={{ margin: '0 0 8px' }}>📷 {t(lang, 'chooseRanaPhoto')} (17 + Baba)</h4>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                  {[
                    ...RANA_PHOTOS.map((p) => ({ id: p.id, src: p.faceSrc, label: p.captionKu })),
                    { id: 'baba_f', src: './photos/faces/baba_face.png', label: 'باوک / Baba' },
                  ].map((item) => (
                    <button
                      key={item.id}
                      onClick={() => {
                        soundEngine.sfx('pop');
                        setEditing({ ...editing, faceMode: 'photo', photoFace: item.src });
                      }}
                      style={{
                        width: 64,
                        height: 64,
                        borderRadius: '50%',
                        padding: 2,
                        border:
                          editing.faceMode === 'photo' && editing.photoFace === item.src
                            ? '4px solid #EC4899'
                            : '3px solid #3D2314',
                        background: '#FFF',
                        cursor: 'pointer',
                        overflow: 'hidden',
                      }}
                      title={item.label}
                    >
                      <img src={item.src} alt={item.label} style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%' }} />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h4 style={{ margin: '0 0 8px' }}>{t(lang, 'skinTone')}</h4>
                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                  {SKIN_TONES.map((col) => (
                    <button
                      key={col}
                      onClick={() => {
                        soundEngine.sfx('boop');
                        setEditing({ ...editing, skinColor: col });
                      }}
                      style={{
                        width: 44,
                        height: 44,
                        borderRadius: '50%',
                        background: col,
                        border: editing.skinColor === col ? '4px solid #2563EB' : '3px solid #3D2314',
                        cursor: 'pointer',
                      }}
                    />
                  ))}
                </div>
              </div>

              <div>
                <h4 style={{ margin: '0 0 8px' }}>{t(lang, 'size')}</h4>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  {(['toddler', 'kid', 'teen', 'adult'] as const).map((sz) => (
                    <button
                      key={sz}
                      className="toca-btn"
                      onClick={() => setEditing({ ...editing, size: sz })}
                      style={{
                        padding: '6px 14px',
                        fontSize: 13,
                        background: editing.size === sz ? '#A7F3D0' : '#FFF',
                      }}
                    >
                      {sz.toUpperCase()}
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}

          {tab === 'hair' && (
            <>
              <div>
                <h4 style={{ margin: '0 0 8px' }}>{t(lang, 'hairStyle')}</h4>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  {HAIR_STYLES.map((hs) => (
                    <button
                      key={hs.id}
                      className="toca-btn"
                      onClick={() => {
                        soundEngine.sfx('pop');
                        setEditing({ ...editing, faceMode: 'cartoon', hairStyle: hs.id });
                      }}
                      style={{
                        padding: '8px 14px',
                        fontSize: 13,
                        background: editing.hairStyle === hs.id ? '#FBCFE8' : '#FFF',
                      }}
                    >
                      {lang === 'ku' ? hs.labelKu : hs.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h4 style={{ margin: '0 0 8px' }}>{t(lang, 'hairColor')}</h4>
                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                  {HAIR_COLORS.map((col) => (
                    <button
                      key={col}
                      onClick={() => {
                        soundEngine.sfx('boop');
                        setEditing({ ...editing, faceMode: 'cartoon', hairColor: col });
                      }}
                      style={{
                        width: 42,
                        height: 42,
                        borderRadius: '50%',
                        background: col,
                        border: editing.hairColor === col ? '4px solid #2563EB' : '3px solid #3D2314',
                        cursor: 'pointer',
                      }}
                    />
                  ))}
                </div>
              </div>
            </>
          )}

          {tab === 'outfit' && (
            <>
              <div>
                <h4 style={{ margin: '0 0 8px' }}>{t(lang, 'outfit')}</h4>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  {OUTFITS.map((o) => (
                    <button
                      key={o.id}
                      className="toca-btn"
                      onClick={() => {
                        soundEngine.sfx('dress');
                        setEditing({ ...editing, outfit: o.id, outfitColor: o.defaultColor });
                      }}
                      style={{
                        padding: '8px 14px',
                        fontSize: 13,
                        background: editing.outfit === o.id ? '#FDE047' : '#FFF',
                      }}
                    >
                      {lang === 'ku' ? o.labelKu : o.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h4 style={{ margin: '0 0 8px' }}>🎨 {lang === 'ku' ? 'ڕەنگی جل' : 'Outfit Color'}</h4>
                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                  {['#F3DFC1', '#FF85B3', '#D8B4FE', '#9EE8F0', '#E8F3E8', '#8FB996', '#FDE047', '#FB923C', '#60A5FA', '#EF4444', '#334155', '#FFFFFF'].map(
                    (col) => (
                      <button
                        key={col}
                        onClick={() => {
                          soundEngine.sfx('boop');
                          setEditing({ ...editing, outfitColor: col });
                        }}
                        style={{
                          width: 40,
                          height: 40,
                          borderRadius: '50%',
                          background: col,
                          border: editing.outfitColor === col ? '4px solid #2563EB' : '3px solid #3D2314',
                          cursor: 'pointer',
                        }}
                      />
                    )
                  )}
                </div>
              </div>
            </>
          )}

          {tab === 'extras' && (
            <>
              <div>
                <h4 style={{ margin: '0 0 8px' }}>👓 {t(lang, 'glasses')}</h4>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  {GLASSES_OPTIONS.map((g) => (
                    <button
                      key={g.id}
                      className="toca-btn"
                      onClick={() => {
                        soundEngine.sfx('pop');
                        setEditing({ ...editing, glasses: g.id });
                      }}
                      style={{
                        padding: '7px 14px',
                        fontSize: 13,
                        background: editing.glasses === g.id ? '#FBCFE8' : '#FFF',
                      }}
                    >
                      {lang === 'ku' ? g.labelKu : g.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h4 style={{ margin: '0 0 8px' }}>👑 {t(lang, 'hat')}</h4>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  {HAT_OPTIONS.map((h) => (
                    <button
                      key={h.id}
                      className="toca-btn"
                      onClick={() => {
                        soundEngine.sfx('pop');
                        setEditing({ ...editing, hat: h.id });
                      }}
                      style={{
                        padding: '7px 14px',
                        fontSize: 13,
                        background: editing.hat === h.id ? '#FEF08A' : '#FFF',
                      }}
                    >
                      <span>{h.emoji}</span>
                      <span>{lang === 'ku' ? h.labelKu : h.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h4 style={{ margin: '0 0 8px' }}>🎒 {t(lang, 'bag')}</h4>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  {BAG_OPTIONS.map((b) => (
                    <button
                      key={b.id}
                      className="toca-btn"
                      onClick={() => {
                        soundEngine.sfx('pop');
                        setEditing({ ...editing, bag: b.id });
                      }}
                      style={{
                        padding: '7px 14px',
                        fontSize: 13,
                        background: editing.bag === b.id ? '#DDD6FE' : '#FFF',
                      }}
                    >
                      <span>{b.emoji}</span>
                      <span>{lang === 'ku' ? b.labelKu : b.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div
                style={{
                  background: '#FEF9C3',
                  border: '2.5px dashed #3D2314',
                  borderRadius: 16,
                  padding: 10,
                  fontSize: 12,
                  fontWeight: 700,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                }}
              >
                <Sparkles size={16} />
                <span>
                  {lang === 'ku'
                    ? 'هەموو کارەکتەرە دروستکراوەکان ڕاستەوخۆ لەناو هەموو جیهانەکاندا بەردەست دەبن!'
                    : 'All saved characters immediately appear in your Character Tray in every world!'}
                </span>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
