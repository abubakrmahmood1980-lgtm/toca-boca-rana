import React, { useState } from 'react';
import { X, Sparkles, Camera, Check } from 'lucide-react';
import { soundEngine } from '../audio/soundEngine';

const STROKE = '#3D2314';

/* ==================== 1. RANA'S MAKEUP & GLAM STUDIO MINI-GAME ==================== */
interface MakeupStudioProps {
  ranaFaceSrc: string;
  onFinish: (rewardCredits: number, rewardXp: number, caption: string) => void;
  onClose: () => void;
}

export const MakeupStudioModal: React.FC<MakeupStudioProps> = ({
  ranaFaceSrc,
  onFinish,
  onClose,
}) => {
  const [blushColor, setBlushColor] = useState('#FF85B3');
  const [eyeshadow, setEyeshadow] = useState('#C084FC');
  const [sticker, setSticker] = useState<'strawberry' | 'stars' | 'hearts' | 'butterfly' | 'none'>('strawberry');
  const [crown, setCrown] = useState<'crown' | 'bow' | 'cat' | 'flowers' | 'none'>('crown');
  const [glitter, setGlitter] = useState(true);
  const [savedAnim, setSavedAnim] = useState(false);

  const handleSaveLook = () => {
    soundEngine.sfx('camera');
    soundEngine.voice('yay');
    setSavedAnim(true);
    window.setTimeout(() => {
      onFinish(35, 30, 'Glam Makeover Complete! ✨💄');
      onClose();
    }, 850);
  };

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 72,
        background: 'rgba(46, 16, 101, 0.65)',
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
          width: 'min(760px, 96vw)',
          maxHeight: '90vh',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          background: 'linear-gradient(180deg, #FDF2F8 0%, #FFFDF5 100%)',
        }}
      >
        <div
          style={{
            padding: '12px 18px',
            background: '#F9A8D4',
            borderBottom: `4px solid ${STROKE}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <h2 style={{ margin: 0, fontSize: 20 }}>💄 Rana's Makeup & Glam Studio</h2>
          <button className="toca-btn" onClick={onClose} style={{ width: 38, height: 38, background: '#FECACA' }}>
            <X size={20} />
          </button>
        </div>

        <div
          style={{
            flex: 1,
            display: 'grid',
            gridTemplateColumns: 'minmax(240px, 310px) 1fr',
            gap: 16,
            padding: 18,
            overflowY: 'auto',
          }}
        >
          {/* Left: Hollywood Lighted Makeup Mirror with Live Animated Rana! */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 12 }}>
            <div
              style={{
                width: 245,
                height: 270,
                borderRadius: '125px 125px 32px 32px',
                background: 'linear-gradient(180deg, #E0F2FE 0%, #FCE7F3 100%)',
                border: `5px solid ${STROKE}`,
                boxShadow: '0 8px 0 #3D2314, inset 0 0 24px rgba(255,255,255,0.9)',
                position: 'relative',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {/* Glowing Mirror Bulbs */}
              {[-68, -42, 0, 42, 68].map((dx, i) => (
                <div
                  key={dx}
                  style={{
                    position: 'absolute',
                    top: 10 + Math.abs(i - 2) * 14,
                    left: `calc(50% + ${dx}px - 8px)`,
                    width: 16,
                    height: 16,
                    borderRadius: '50%',
                    background: '#FEF08A',
                    border: `2.5px solid ${STROKE}`,
                    boxShadow: '0 0 10px #FEF08A',
                  }}
                />
              ))}

              {/* Animated Rana Portrait with Live Makeup Overlay */}
              <div className="anim-float-gentle" style={{ position: 'relative', width: 175, height: 175, marginTop: 22 }}>
                <img
                  src={ranaFaceSrc}
                  alt="Rana Glam"
                  style={{
                    width: 175,
                    height: 175,
                    borderRadius: '50%',
                    border: `4.5px solid ${STROKE}`,
                    objectFit: 'cover',
                    background: '#FFF',
                  }}
                />

                {/* Eyeshadow Glow Tint */}
                {eyeshadow !== 'none' && (
                  <>
                    <div style={{ position: 'absolute', top: 64, left: 36, width: 34, height: 14, borderRadius: '50%', background: eyeshadow, opacity: 0.45, filter: 'blur(3px)' }} />
                    <div style={{ position: 'absolute', top: 64, right: 36, width: 34, height: 14, borderRadius: '50%', background: eyeshadow, opacity: 0.45, filter: 'blur(3px)' }} />
                  </>
                )}

                {/* Rosy Blush */}
                {blushColor !== 'none' && (
                  <>
                    <div style={{ position: 'absolute', top: 96, left: 26, width: 32, height: 18, borderRadius: '50%', background: blushColor, opacity: 0.48, filter: 'blur(3px)' }} />
                    <div style={{ position: 'absolute', top: 96, right: 26, width: 32, height: 18, borderRadius: '50%', background: blushColor, opacity: 0.48, filter: 'blur(3px)' }} />
                  </>
                )}

                {/* Cute Cheek Face-Paint Stickers! */}
                {sticker !== 'none' && (
                  <>
                    <span style={{ position: 'absolute', top: 92, left: 30, fontSize: 22 }}>
                      {sticker === 'strawberry' ? '🍓' : sticker === 'stars' ? '⭐' : sticker === 'hearts' ? '💖' : '🦋'}
                    </span>
                    <span style={{ position: 'absolute', top: 92, right: 30, fontSize: 22 }}>
                      {sticker === 'strawberry' ? '🍓' : sticker === 'stars' ? '⭐' : sticker === 'hearts' ? '💖' : '🦋'}
                    </span>
                  </>
                )}

                {/* Tiara / Headband */}
                {crown !== 'none' && (
                  <div style={{ position: 'absolute', top: -24, left: '50%', transform: 'translateX(-50%)', fontSize: 44, filter: 'drop-shadow(0 3px 0 #3D2314)' }}>
                    {crown === 'crown' ? '👑' : crown === 'bow' ? '🎀' : crown === 'cat' ? '🐱' : '🌸'}
                  </div>
                )}

                {glitter && (
                  <>
                    <span className="anim-pulse-soft" style={{ position: 'absolute', top: 6, left: -12, fontSize: 24 }}>✨</span>
                    <span className="anim-pulse-soft" style={{ position: 'absolute', bottom: 10, right: -12, fontSize: 24 }}>✨</span>
                  </>
                )}
              </div>
            </div>

            <button
              className="toca-btn"
              onClick={handleSaveLook}
              style={{ padding: '10px 24px', background: savedAnim ? '#4ADE80' : '#F472B6', color: '#FFF', fontSize: 15 }}
            >
              {savedAnim ? <Check size={18} /> : <Camera size={18} />}
              <span>{savedAnim ? 'Gorgeous! +35 ⭐' : 'Snap Glam Look! (+35 ⭐)'}</span>
            </button>
          </div>

          {/* Right: Interactive Makeup Palette Controls */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div>
              <h4 style={{ margin: '0 0 6px' }}>🌸 Cheek Blush</h4>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {['#FF85B3', '#FB7185', '#FDBA74', '#E879F9', 'none'].map((col) => (
                  <button
                    key={col}
                    onClick={() => { soundEngine.sfx('boop'); setBlushColor(col); }}
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: '50%',
                      background: col === 'none' ? '#FFF' : col,
                      border: blushColor === col ? '4px solid #2563EB' : `3px solid ${STROKE}`,
                      cursor: 'pointer',
                      fontWeight: 900,
                    }}
                  >
                    {col === 'none' ? '✕' : ''}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h4 style={{ margin: '0 0 6px' }}>✨ Sparkle Eyeshadow</h4>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {['#C084FC', '#F472B6', '#38BDF8', '#4ADE80', '#FDE047', 'none'].map((col) => (
                  <button
                    key={col}
                    onClick={() => { soundEngine.sfx('boop'); setEyeshadow(col); }}
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: '50%',
                      background: col === 'none' ? '#FFF' : col,
                      border: eyeshadow === col ? '4px solid #2563EB' : `3px solid ${STROKE}`,
                      cursor: 'pointer',
                      fontWeight: 900,
                    }}
                  >
                    {col === 'none' ? '✕' : ''}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h4 style={{ margin: '0 0 6px' }}>🍓 Cute Face Stickers</h4>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {([
                  ['strawberry', '🍓 Strawberries'],
                  ['stars', '⭐ Stars'],
                  ['hearts', '💖 Hearts'],
                  ['butterfly', '🦋 Butterfly'],
                  ['none', 'None'],
                ] as const).map(([k, label]) => (
                  <button
                    key={k}
                    className="toca-btn"
                    onClick={() => { soundEngine.sfx('pop'); setSticker(k); }}
                    style={{ padding: '6px 12px', fontSize: 12, background: sticker === k ? '#FEF08A' : '#FFF' }}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h4 style={{ margin: '0 0 6px' }}>👑 Tiara & Headband</h4>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {([
                  ['crown', '👑 Crown'],
                  ['bow', '🎀 Bow'],
                  ['cat', '🐱 Cat Ears'],
                  ['flowers', '🌸 Flowers'],
                  ['none', 'None'],
                ] as const).map(([k, label]) => (
                  <button
                    key={k}
                    className="toca-btn"
                    onClick={() => { soundEngine.sfx('dress'); setCrown(k); }}
                    style={{ padding: '6px 12px', fontSize: 12, background: crown === k ? '#FBCFE8' : '#FFF' }}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <button
              className="toca-btn"
              onClick={() => { soundEngine.sfx('magic'); setGlitter((g) => !g); }}
              style={{ alignSelf: 'flex-start', padding: '7px 14px', fontSize: 13, background: glitter ? '#FEF08A' : '#FFF' }}
            >
              <Sparkles size={15} />
              <span>{glitter ? 'Magic Glitter: ON' : 'Magic Glitter: OFF'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ==================== 2. RANA'S CAKE DECORATING BAKERY MINI-GAME ==================== */
interface CakeBakeryProps {
  onServeCake: (cakeName: string, cakeEmoji: string) => void;
  onClose: () => void;
}

export const CakeBakeryModal: React.FC<CakeBakeryProps> = ({ onServeCake, onClose }) => {
  const [baseColor, setBaseColor] = useState('#FBCFE8');
  const [frostingColor, setFrostingColor] = useState('#FFFDF5');
  const [topping, setTopping] = useState<'strawberries' | 'sprinkles' | 'stars' | 'choco'>('strawberries');
  const [topper, setTopper] = useState<'candles' | 'crown' | 'unicorn' | 'heart'>('candles');

  const handleServe = () => {
    soundEngine.sfx('gift');
    soundEngine.voice('yummy');
    onServeCake("Rana's Custom Cake", '🎂');
    onClose();
  };

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 72,
        background: 'rgba(61, 35, 20, 0.62)',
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
          width: 'min(760px, 96vw)',
          maxHeight: '90vh',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          background: 'linear-gradient(180deg, #FFFBEB 0%, #FFFDF5 100%)',
        }}
      >
        <div
          style={{
            padding: '12px 18px',
            background: '#FDE047',
            borderBottom: `4px solid ${STROKE}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <h2 style={{ margin: 0, fontSize: 20 }}>🎂 Rana's Cake Decorating Bakery</h2>
          <button className="toca-btn" onClick={onClose} style={{ width: 38, height: 38, background: '#FECACA' }}>
            <X size={20} />
          </button>
        </div>

        <div
          style={{
            flex: 1,
            display: 'grid',
            gridTemplateColumns: 'minmax(240px, 300px) 1fr',
            gap: 16,
            padding: 18,
            overflowY: 'auto',
          }}
        >
          {/* Left: Custom Illustrated 2-Tier Cake Preview */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 14 }}>
            <svg viewBox="0 0 220 230" width="230" height="230" style={{ filter: 'drop-shadow(0 8px 8px rgba(61,35,20,0.2))' }}>
              {/* Cake Stand */}
              <ellipse cx="110" cy="212" rx="64" ry="10" fill="#BAE6FD" stroke={STROKE} strokeWidth="4" />
              <rect x="98" y="188" width="24" height="24" fill="#93C5FD" stroke={STROKE} strokeWidth="3.5" />
              <ellipse cx="110" cy="186" rx="88" ry="14" fill="#E0F2FE" stroke={STROKE} strokeWidth="4" />

              {/* Bottom Tier */}
              <rect x="38" y="122" width="144" height="62" rx="14" fill={baseColor} stroke={STROKE} strokeWidth="4.2" />
              {/* Bottom Frosting Drip */}
              <path
                d="M38 128 Q38 120 50 120 L170 120 Q182 120 182 128 L182 142 Q170 156 158 142 Q146 158 134 142 Q122 156 110 142 Q98 158 86 142 Q74 156 62 142 Q50 156 38 142 Z"
                fill={frostingColor}
                stroke={STROKE}
                strokeWidth="3.5"
              />

              {/* Top Tier */}
              <rect x="64" y="72" width="92" height="52" rx="12" fill={baseColor} stroke={STROKE} strokeWidth="4.2" />
              {/* Top Frosting Drip */}
              <path
                d="M64 78 Q64 70 76 70 L144 70 Q156 70 156 78 L156 90 Q144 102 132 90 Q120 104 110 90 Q100 104 88 90 Q76 102 64 90 Z"
                fill={frostingColor}
                stroke={STROKE}
                strokeWidth="3.5"
              />

              {/* Decorations */}
              {topping === 'strawberries' && (
                <g>
                  <text x="50" y="170" fontSize="22">🍓</text>
                  <text x="98" y="170" fontSize="22">🍓</text>
                  <text x="146" y="170" fontSize="22">🍓</text>
                </g>
              )}
              {topping === 'sprinkles' && (
                <g strokeWidth="5" strokeLinecap="round">
                  <line x1="60" y1="164" x2="68" y2="160" stroke="#FF6B8B" />
                  <line x1="92" y1="168" x2="100" y2="162" stroke="#38BDF8" />
                  <line x1="128" y1="162" x2="136" y2="168" stroke="#4ADE80" />
                  <line x1="154" y1="166" x2="162" y2="160" stroke="#FDE047" />
                  <line x1="88" y1="112" x2="96" y2="108" stroke="#A855F7" />
                  <line x1="120" y1="110" x2="128" y2="115" stroke="#FB923C" />
                </g>
              )}
              {topping === 'stars' && (
                <g>
                  <text x="52" y="172" fontSize="20">⭐</text>
                  <text x="100" y="172" fontSize="20">✨</text>
                  <text x="146" y="172" fontSize="20">⭐</text>
                </g>
              )}
              {topping === 'choco' && (
                <g fill="#5C3317">
                  <circle cx="62" cy="166" r="6" />
                  <circle cx="94" cy="164" r="6" />
                  <circle cx="126" cy="166" r="6" />
                  <circle cx="156" cy="164" r="6" />
                </g>
              )}

              {/* Cake Topper */}
              {topper === 'candles' && (
                <g>
                  {[86, 110, 134].map((cx) => (
                    <g key={cx}>
                      <rect x={cx - 4} y="38" width="8" height="32" rx="3" fill="#FF85B3" stroke={STROKE} strokeWidth="2.5" />
                      <ellipse cx={cx} cy="30" rx="5" ry="8" fill="#FDE047" stroke="#F97316" strokeWidth="2" />
                    </g>
                  ))}
                </g>
              )}
              {topper === 'crown' && <text x="86" y="64" fontSize="46">👑</text>}
              {topper === 'unicorn' && <text x="86" y="64" fontSize="46">🦄</text>}
              {topper === 'heart' && <text x="86" y="64" fontSize="46">💖</text>}
            </svg>

            <button
              className="toca-btn"
              onClick={handleServe}
              style={{ padding: '10px 26px', background: '#4ADE80', fontSize: 16 }}
            >
              🎉 Serve Cake in Room! (+40 ⭐)
            </button>
          </div>

          {/* Right: Cake Builder Controls */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div>
              <h4 style={{ margin: '0 0 6px' }}>🍰 Sponge Flavor</h4>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {[
                  { col: '#FBCFE8', label: 'Strawberry' },
                  { col: '#92400E', label: 'Chocolate' },
                  { col: '#FEF3C7', label: 'Vanilla' },
                  { col: '#A7F3D0', label: 'Mint' },
                  { col: '#DDD6FE', label: 'Blueberry' },
                ].map((f) => (
                  <button
                    key={f.col}
                    className="toca-btn"
                    onClick={() => { soundEngine.sfx('boop'); setBaseColor(f.col); }}
                    style={{
                      padding: '6px 12px',
                      fontSize: 12,
                      background: f.col,
                      color: f.col === '#92400E' ? '#FFF' : STROKE,
                      outline: baseColor === f.col ? '3px solid #2563EB' : undefined,
                    }}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h4 style={{ margin: '0 0 6px' }}>🍦 Frosting Glaze</h4>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {['#FFFDF5', '#FF85B3', '#78350F', '#FDE047', '#C084FC', '#7DD3FC'].map((col) => (
                  <button
                    key={col}
                    onClick={() => { soundEngine.sfx('pop'); setFrostingColor(col); }}
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: '50%',
                      background: col,
                      border: frostingColor === col ? '4px solid #2563EB' : `3px solid ${STROKE}`,
                      cursor: 'pointer',
                    }}
                  />
                ))}
              </div>
            </div>

            <div>
              <h4 style={{ margin: '0 0 6px' }}>🍓 Toppings</h4>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {([
                  ['strawberries', '🍓 Strawberries'],
                  ['sprinkles', '🌈 Sprinkles'],
                  ['stars', '⭐ Gold Stars'],
                  ['choco', '🍫 Choco Chips'],
                ] as const).map(([k, label]) => (
                  <button
                    key={k}
                    className="toca-btn"
                    onClick={() => { soundEngine.sfx('pop'); setTopping(k); }}
                    style={{ padding: '6px 12px', fontSize: 12, background: topping === k ? '#FEF08A' : '#FFF' }}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h4 style={{ margin: '0 0 6px' }}>👑 Cake Topper</h4>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {([
                  ['candles', '🕯️ Birthday Candles'],
                  ['crown', '👑 Royal Crown'],
                  ['unicorn', '🦄 Unicorn'],
                  ['heart', '💖 Rana Heart'],
                ] as const).map(([k, label]) => (
                  <button
                    key={k}
                    className="toca-btn"
                    onClick={() => { soundEngine.sfx('magic'); setTopper(k); }}
                    style={{ padding: '6px 12px', fontSize: 12, background: topper === k ? '#FBCFE8' : '#FFF' }}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
