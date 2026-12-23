import React from 'react';
import { CharacterAction, CharacterProfile, Expression, GameItem } from '../types';

interface TocaCharacterProps {
  profile: CharacterProfile;
  expression?: Expression;
  action?: CharacterAction;
  leftItem?: GameItem | null;
  rightItem?: GameItem | null;
  eating?: boolean;
  facingLeft?: boolean;
  scale?: number;
  selected?: boolean;
  showName?: boolean;
  lang?: 'ku' | 'en';
}

export const TocaCharacter: React.FC<TocaCharacterProps> = ({
  profile,
  expression,
  action = 'idle',
  leftItem,
  rightItem,
  eating = false,
  facingLeft = false,
  scale = 1,
  selected = false,
  showName = false,
  lang = 'ku',
}) => {
  const expr = expression || profile.defaultExpression || 'happy';
  const sizeScale =
    profile.size === 'toddler' ? 0.78 : profile.size === 'kid' ? 0.94 : profile.size === 'teen' ? 1.04 : 1.15;
  const finalScale = scale * sizeScale;

  const animClass = eating
    ? 'anim-char-chomp'
    : action === 'dance'
      ? 'anim-char-dance'
      : action === 'jump'
        ? 'anim-char-jump'
        : action === 'wave'
          ? 'anim-char-wave'
          : action === 'spin'
            ? 'anim-char-spin'
            : 'anim-char-idle';

  const displayName = lang === 'ku' ? profile.nameKu : profile.name;

  // Render adorable hand-drawn Toca Boca Pets & Crumpets (no plain emoji circles!)
  if (profile.isPet || profile.isCrumpet) {
    const bodyCol = profile.petColor || '#FBCFE8';
    return (
      <div
        className={animClass}
        style={{
          width: 82 * scale,
          height: 86 * scale,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
          transform: facingLeft ? 'scaleX(-1)' : undefined,
          filter: selected ? 'drop-shadow(0 0 10px #FDE047)' : 'drop-shadow(0 5px 4px rgba(61,35,20,0.22))',
        }}
      >
        <svg viewBox="0 0 90 90" width={76 * scale} height={76 * scale} style={{ overflow: 'visible' }}>
          {/* Ground shadow */}
          <ellipse cx="45" cy="82" rx="28" ry="6" fill="rgba(61,35,20,0.16)" />

          {profile.id === 'pet_fluffy' ? (
            /* Pinky Pup matching our Logo! */
            <g>
              <ellipse cx="18" cy="46" rx="12" ry="18" fill="#F9A8D4" stroke="#3D2314" strokeWidth="3.5" transform="rotate(14 18 46)" />
              <ellipse cx="72" cy="46" rx="12" ry="18" fill="#F9A8D4" stroke="#3D2314" strokeWidth="3.5" transform="rotate(-14 72 46)" />
              <ellipse cx="45" cy="64" rx="22" ry="17" fill="#FFF1F7" stroke="#3D2314" strokeWidth="3.5" />
              <circle cx="45" cy="42" r="24" fill="#FFF1F7" stroke="#3D2314" strokeWidth="3.5" />
              <circle cx="36" cy="40" r="3.8" fill="#3D2314" />
              <circle cx="35" cy="38.5" r="1.3" fill="#FFF" />
              <circle cx="54" cy="40" r="3.8" fill="#3D2314" />
              <circle cx="53" cy="38.5" r="1.3" fill="#FFF" />
              <ellipse cx="45" cy="47" rx="4" ry="3" fill="#3D2314" />
              <path d="M40 51 Q45 57 50 51" fill="#FF85B3" stroke="#3D2314" strokeWidth="2.4" />
              <ellipse cx="29" cy="47" rx="4.5" ry="2.8" fill="#FF9EBB" opacity="0.75" />
              <ellipse cx="61" cy="47" rx="4.5" ry="2.8" fill="#FF9EBB" opacity="0.75" />
              <ellipse cx="34" cy="78" rx="6" ry="4.5" fill="#FBCFE8" stroke="#3D2314" strokeWidth="2.8" />
              <ellipse cx="56" cy="78" rx="6" ry="4.5" fill="#FBCFE8" stroke="#3D2314" strokeWidth="2.8" />
            </g>
          ) : profile.id === 'pet_kitty' ? (
            /* Mochi Cat */
            <g>
              <path d="M68 68 Q84 58 78 44" fill="none" stroke="#FCD34D" strokeWidth="8" strokeLinecap="round" />
              <polygon points="22,34 26,12 40,26" fill="#FEF3C7" stroke="#3D2314" strokeWidth="3.5" strokeLinejoin="round" />
              <polygon points="68,34 64,12 50,26" fill="#FEF3C7" stroke="#3D2314" strokeWidth="3.5" strokeLinejoin="round" />
              <ellipse cx="45" cy="54" rx="26" ry="26" fill="#FEF3C7" stroke="#3D2314" strokeWidth="3.8" />
              <line x1="16" y1="50" x2="28" y2="52" stroke="#3D2314" strokeWidth="2.4" strokeLinecap="round" />
              <line x1="16" y1="57" x2="28" y2="57" stroke="#3D2314" strokeWidth="2.4" strokeLinecap="round" />
              <line x1="74" y1="50" x2="62" y2="52" stroke="#3D2314" strokeWidth="2.4" strokeLinecap="round" />
              <line x1="74" y1="57" x2="62" y2="57" stroke="#3D2314" strokeWidth="2.4" strokeLinecap="round" />
              <circle cx="35" cy="48" r="3.8" fill="#3D2314" />
              <circle cx="55" cy="48" r="3.8" fill="#3D2314" />
              <path d="M41 55 Q45 59 49 55" fill="none" stroke="#3D2314" strokeWidth="2.6" strokeLinecap="round" />
              <ellipse cx="29" cy="54" rx="4" ry="2.5" fill="#FF9EBB" opacity="0.7" />
              <ellipse cx="61" cy="54" rx="4" ry="2.5" fill="#FF9EBB" opacity="0.7" />
            </g>
          ) : profile.id === 'pet_bunny' ? (
            /* Cloud Bunny */
            <g>
              <ellipse cx="34" cy="20" rx="8" ry="18" fill="#FFFFFF" stroke="#3D2314" strokeWidth="3.5" transform="rotate(-10 34 20)" />
              <ellipse cx="34" cy="20" rx="4" ry="12" fill="#FBCFE8" transform="rotate(-10 34 20)" />
              <ellipse cx="56" cy="20" rx="8" ry="18" fill="#FFFFFF" stroke="#3D2314" strokeWidth="3.5" transform="rotate(10 56 20)" />
              <ellipse cx="56" cy="20" rx="4" ry="12" fill="#FBCFE8" transform="rotate(10 56 20)" />
              <ellipse cx="45" cy="56" rx="25" ry="24" fill="#FFFFFF" stroke="#3D2314" strokeWidth="3.8" />
              <circle cx="36" cy="50" r="3.6" fill="#3D2314" />
              <circle cx="54" cy="50" r="3.6" fill="#3D2314" />
              <polygon points="42,56 48,56 45,60" fill="#FF85B3" />
              <ellipse cx="29" cy="56" rx="4.5" ry="2.8" fill="#FF9EBB" opacity="0.75" />
              <ellipse cx="61" cy="56" rx="4.5" ry="2.8" fill="#FF9EBB" opacity="0.75" />
            </g>
          ) : (
            /* Authentic Fuzzy Toca Crumpet / Special Pet! */
            <g>
              {/* Cute stubby feet */}
              <ellipse cx="32" cy="77" rx="8" ry="5" fill={bodyCol} stroke="#3D2314" strokeWidth="3.2" />
              <ellipse cx="58" cy="77" rx="8" ry="5" fill={bodyCol} stroke="#3D2314" strokeWidth="3.2" />
              {/* Fluffy bean Crumpet body */}
              <path
                d="M20 56 C16 32 28 20 45 20 C62 20 74 32 70 56 C68 74 58 78 45 78 C32 78 22 74 20 56 Z"
                fill={bodyCol}
                stroke="#3D2314"
                strokeWidth="3.8"
              />
              {/* Glossy belly highlight */}
              <ellipse cx="45" cy="60" rx="14" ry="10" fill="rgba(255,255,255,0.45)" />
              {/* Cute Toca eyes + rosy cheeks */}
              <circle cx="34" cy="45" r="4.2" fill="#3D2314" />
              <circle cx="33" cy="43.5" r="1.4" fill="#FFF" />
              <circle cx="56" cy="45" r="4.2" fill="#3D2314" />
              <circle cx="55" cy="43.5" r="1.4" fill="#FFF" />
              <ellipse cx="27" cy="51" rx="4.5" ry="2.8" fill="#FF85B3" opacity="0.75" />
              <ellipse cx="63" cy="51" rx="4.5" ry="2.8" fill="#FF85B3" opacity="0.75" />
              <path d="M40 52 Q45 58 50 52" fill="#FF6B8B" stroke="#3D2314" strokeWidth="2.5" />
              {/* Themed Top Hat/Prop Badge */}
              <text x="33" y="23" fontSize="24">{profile.petEmoji || '✨'}</text>
            </g>
          )}
        </svg>

        {expr === 'sleepy' && <span style={{ position: 'absolute', top: -8, right: 0, fontSize: 16 }}>💤</span>}
        {expr === 'love' && <span style={{ position: 'absolute', top: -8, right: 0, fontSize: 16 }}>💖</span>}

        {showName && (
          <div
            style={{
              marginTop: -4,
              background: '#FFFDF5',
              border: '2.5px solid #3D2314',
              borderRadius: 999,
              padding: '1px 8px',
              fontSize: 11,
              fontWeight: 900,
              whiteSpace: 'nowrap',
              transform: facingLeft ? 'scaleX(-1)' : undefined,
            }}
          >
            {displayName}
          </div>
        )}
      </div>
    );
  }

  const exprEmoji: Record<Expression, string> = {
    happy: '',
    laugh: '😆',
    surprised: '😮',
    sleepy: '💤',
    silly: '😜',
    love: '💖',
    cool: '✨',
    grumpy: '💢',
  };

  const renderMouth = () => {
    switch (expr) {
      case 'laugh':
        return <path d="M40 59 Q50 71 60 59 Z" fill="#FF6B8B" stroke="#3D2314" strokeWidth="2.8" />;
      case 'surprised':
        return <circle cx="50" cy="61" r="5" fill="#FF6B8B" stroke="#3D2314" strokeWidth="2.6" />;
      case 'sleepy':
        return <path d="M45 61 Q50 64 55 61" fill="none" stroke="#3D2314" strokeWidth="2.8" strokeLinecap="round" />;
      case 'silly':
        return (
          <g>
            <path d="M41 59 Q50 67 59 59" fill="none" stroke="#3D2314" strokeWidth="2.8" strokeLinecap="round" />
            <ellipse cx="53" cy="65" rx="4.5" ry="5" fill="#FF6B8B" stroke="#3D2314" strokeWidth="2" />
          </g>
        );
      case 'grumpy':
        return <path d="M43 64 Q50 58 57 64" fill="none" stroke="#3D2314" strokeWidth="2.8" strokeLinecap="round" />;
      default:
        return <path d="M42 59 Q50 67 58 59" fill="none" stroke="#3D2314" strokeWidth="3" strokeLinecap="round" />;
    }
  };

  const renderEyes = () => {
    if (expr === 'sleepy') {
      return (
        <g stroke="#3D2314" strokeWidth="3" fill="none" strokeLinecap="round">
          <path d="M32 49 Q37 53 42 49" />
          <path d="M58 49 Q63 53 68 49" />
        </g>
      );
    }
    if (expr === 'laugh') {
      return (
        <g stroke="#3D2314" strokeWidth="3" fill="none" strokeLinecap="round">
          <path d="M32 50 Q37 44 42 50" />
          <path d="M58 50 Q63 44 68 50" />
        </g>
      );
    }
    if (expr === 'love') {
      return (
        <g>
          <text x="30" y="54" fontSize="14">❤️</text>
          <text x="56" y="54" fontSize="14">❤️</text>
        </g>
      );
    }
    return (
      <g>
        <circle cx="37" cy="49" r="4.5" fill="#3D2314" />
        <circle cx="35.6" cy="47.3" r="1.5" fill="#FFF" />
        <circle cx="63" cy="49" r="4.5" fill="#3D2314" />
        <circle cx="61.6" cy="47.3" r="1.5" fill="#FFF" />
      </g>
    );
  };

  const renderGlasses = () => {
    if (profile.glasses === 'none') return null;
    const frameColor =
      profile.glasses === 'pink'
        ? '#F9A8D4'
        : profile.glasses === 'blue'
          ? '#60A5FA'
          : profile.glasses === 'purple'
            ? '#C084FC'
            : profile.glasses === 'sun'
              ? '#1E293B'
              : '#FACC15';
    const lensFill = profile.glasses === 'sun' ? 'rgba(30,41,59,0.82)' : 'rgba(255,255,255,0.28)';
    return (
      <g>
        <rect x="25" y="40" width="21" height="17" rx="7" fill={lensFill} stroke={frameColor} strokeWidth="3.6" />
        <rect x="54" y="40" width="21" height="17" rx="7" fill={lensFill} stroke={frameColor} strokeWidth="3.6" />
        <line x1="46" y1="48" x2="54" y2="48" stroke={frameColor} strokeWidth="3.4" />
      </g>
    );
  };

  const renderHairBack = () => {
    const c = profile.hairColor;
    switch (profile.hairStyle) {
      case 'pigtails':
        return (
          <g>
            <ellipse cx="14" cy="48" rx="11" ry="25" fill={c} stroke="#3D2314" strokeWidth="3.5" />
            <ellipse cx="86" cy="48" rx="11" ry="25" fill={c} stroke="#3D2314" strokeWidth="3.5" />
            <circle cx="20" cy="27" r="4.5" fill="#FDE047" stroke="#3D2314" strokeWidth="2" />
            <circle cx="80" cy="27" r="4.5" fill="#FDE047" stroke="#3D2314" strokeWidth="2" />
            <path d="M18 42 Q18 82 32 82 L68 82 Q82 82 82 42 Z" fill={c} stroke="#3D2314" strokeWidth="3.5" />
          </g>
        );
      case 'long':
        return <path d="M16 40 Q14 92 30 92 L70 92 Q86 92 84 40 Z" fill={c} stroke="#3D2314" strokeWidth="3.5" />;
      case 'bob':
        return <path d="M17 42 Q16 74 30 74 L70 74 Q84 74 83 42 Z" fill={c} stroke="#3D2314" strokeWidth="3.5" />;
      case 'spacebuns':
        return (
          <g>
            <circle cx="20" cy="20" r="13" fill={c} stroke="#3D2314" strokeWidth="3.5" />
            <circle cx="80" cy="20" r="13" fill={c} stroke="#3D2314" strokeWidth="3.5" />
          </g>
        );
      case 'bun':
        return <circle cx="50" cy="11" r="14" fill={c} stroke="#3D2314" strokeWidth="3.5" />;
      case 'curly':
        return (
          <g fill={c} stroke="#3D2314" strokeWidth="3.5">
            <circle cx="22" cy="36" r="13" />
            <circle cx="78" cy="36" r="13" />
            <circle cx="20" cy="54" r="11" />
            <circle cx="80" cy="54" r="11" />
          </g>
        );
      default:
        return null;
    }
  };

  const renderHairFront = () => {
    const c = profile.hairColor;
    if (profile.hairStyle === 'spiky') {
      return (
        <path
          d="M22 36 L26 14 L38 25 L50 10 L62 25 L74 14 L78 36 Q50 28 22 36 Z"
          fill={c}
          stroke="#3D2314"
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
      );
    }
    return (
      <path
        d="M20 42 Q22 14 50 14 Q78 14 80 42 Q66 28 50 25 Q34 28 20 42 Z"
        fill={c}
        stroke="#3D2314"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
    );
  };

  const renderHat = () => {
    switch (profile.hat) {
      case 'crown':
        return (
          <path
            d="M32 18 L36 3 L45 12 L50 1 L55 12 L64 3 L68 18 Z"
            fill="#FACC15"
            stroke="#3D2314"
            strokeWidth="3"
            strokeLinejoin="round"
          />
        );
      case 'bow':
        return (
          <g>
            <ellipse cx="42" cy="15" rx="9" ry="6" fill="#A855F7" stroke="#3D2314" strokeWidth="2.5" />
            <ellipse cx="58" cy="15" rx="9" ry="6" fill="#A855F7" stroke="#3D2314" strokeWidth="2.5" />
            <circle cx="50" cy="15" r="4.5" fill="#E879F9" stroke="#3D2314" strokeWidth="2.5" />
          </g>
        );
      case 'clips':
        return (
          <g>
            <circle cx="31" cy="24" r="4" fill="#6EE7B7" stroke="#3D2314" strokeWidth="2" />
            <circle cx="69" cy="24" r="4" fill="#F472B6" stroke="#3D2314" strokeWidth="2" />
          </g>
        );
      case 'beanie':
        return (
          <g>
            <path d="M22 30 Q26 6 50 6 Q74 6 78 30 Z" fill="#FB7185" stroke="#3D2314" strokeWidth="3.2" />
            <rect x="20" y="25" width="60" height="9" rx="4" fill="#F43F5E" stroke="#3D2314" strokeWidth="3" />
          </g>
        );
      case 'cap':
        return (
          <g>
            <path d="M23 28 Q26 10 50 10 Q74 10 77 28 Z" fill="#38BDF8" stroke="#3D2314" strokeWidth="3" />
            <path d="M22 28 Q50 22 86 29 Q70 35 22 28 Z" fill="#FFFFFF" stroke="#3D2314" strokeWidth="2.8" />
          </g>
        );
      case 'cat_ears':
        return (
          <g>
            <polygon points="24,26 30,6 42,20" fill="#F472B6" stroke="#3D2314" strokeWidth="3" strokeLinejoin="round" />
            <polygon points="76,26 70,6 58,20" fill="#F472B6" stroke="#3D2314" strokeWidth="3" strokeLinejoin="round" />
          </g>
        );
      case 'chefhat':
        return (
          <path
            d="M28 24 C20 12 34 2 50 6 C66 2 80 12 72 24 Z"
            fill="#FFFFFF"
            stroke="#3D2314"
            strokeWidth="3"
          />
        );
      default:
        return null;
    }
  };

  const renderOutfitBody = () => {
    const col = profile.outfitColor || '#FF85B3';
    const isDress =
      profile.outfit === 'kurdish' ||
      profile.outfit === 'princess' ||
      profile.outfit === 'rainbow';

    if (isDress) {
      return (
        <g>
          <path
            d="M31 74 L69 74 L79 124 Q50 130 21 124 Z"
            fill={col}
            stroke="#3D2314"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          {profile.outfit === 'rainbow' && (
            <g opacity="0.85">
              <line x1="36" y1="76" x2="31" y2="123" stroke="#FDE047" strokeWidth="5" />
              <line x1="46" y1="76" x2="45" y2="125" stroke="#38BDF8" strokeWidth="5" />
              <line x1="56" y1="76" x2="58" y2="125" stroke="#4ADE80" strokeWidth="5" />
              <line x1="65" y1="76" x2="70" y2="123" stroke="#FB923C" strokeWidth="5" />
            </g>
          )}
          {profile.outfit === 'kurdish' && (
            <g>
              <line x1="28" y1="95" x2="72" y2="95" stroke="#FBBF24" strokeWidth="4" />
              <circle cx="50" cy="95" r="4" fill="#FDE047" stroke="#3D2314" strokeWidth="1.5" />
              <circle cx="38" cy="110" r="3" fill="#F472B6" />
              <circle cx="50" cy="112" r="3" fill="#60A5FA" />
              <circle cx="62" cy="110" r="3" fill="#F472B6" />
            </g>
          )}
          {profile.outfit === 'princess' && (
            <path d="M36 96 Q50 105 64 96" fill="none" stroke="#FDE047" strokeWidth="3.5" />
          )}
        </g>
      );
    }

    return (
      <g>
        {/* Pants */}
        <rect x="33" y="104" width="14" height="24" rx="6" fill={profile.outfit === 'pajamas' ? '#F472B6' : '#334155'} stroke="#3D2314" strokeWidth="3.2" />
        <rect x="53" y="104" width="14" height="24" rx="6" fill={profile.outfit === 'pajamas' ? '#F472B6' : '#334155'} stroke="#3D2314" strokeWidth="3.2" />
        {/* Top / Hoodie / Fleece */}
        <rect x="28" y="72" width="44" height="38" rx="14" fill={col} stroke="#3D2314" strokeWidth="3.5" />
        {profile.outfit === 'superhero' && (
          <text x="41" y="98" fontSize="18">⭐</text>
        )}
        {profile.outfit === 'hoodie' && (
          <rect x="38" y="94" width="24" height="10" rx="5" fill="rgba(255,255,255,0.45)" stroke="#3D2314" strokeWidth="2" />
        )}
        {profile.outfit === 'pajamas' && (
          <g fill="#FEF08A">
            <circle cx="39" cy="84" r="3" />
            <circle cx="58" cy="89" r="3" />
            <circle cx="48" cy="99" r="3" />
          </g>
        )}
      </g>
    );
  };

  const renderBag = () => {
    if (profile.bag === 'kuromi') {
      return (
        <g>
          <line x1="34" y1="76" x2="62" y2="104" stroke="#D8B4FE" strokeWidth="4" />
          <rect x="54" y="96" width="19" height="21" rx="6" fill="#C084FC" stroke="#3D2314" strokeWidth="2.6" />
          <rect x="57" y="103" width="13" height="10" rx="3" fill="#FFFDF5" />
        </g>
      );
    }
    if (profile.bag === 'stitch') {
      return (
        <g>
          <rect x="64" y="92" width="20" height="25" rx="7" fill="#38BDF8" stroke="#3D2314" strokeWidth="2.6" />
          <circle cx="74" cy="102" r="4" fill="#6366F1" />
        </g>
      );
    }
    if (profile.bag === 'star') {
      return <text x="58" y="112" fontSize="18">⭐</text>;
    }
    return null;
  };

  return (
    <div
      className={animClass}
      style={{
        width: 100 * finalScale,
        height: 146 * finalScale,
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        transform: facingLeft ? 'scaleX(-1)' : undefined,
        filter: selected ? 'drop-shadow(0 0 12px #FDE047)' : 'drop-shadow(0 6px 6px rgba(61,35,20,0.22))',
      }}
    >
      <svg
        viewBox="0 0 100 142"
        width={100 * finalScale}
        height={142 * finalScale}
        style={{ overflow: 'visible' }}
      >
        {/* Back hair (for cartoon mode or peeking behind photo face) */}
        {profile.faceMode === 'cartoon' && renderHairBack()}

        {/* Arms */}
        <path
          d={action === 'wave' ? 'M30 82 Q12 68 14 54' : 'M30 82 Q16 92 20 104'}
          fill="none"
          stroke={profile.outfitColor || '#FF85B3'}
          strokeWidth="12"
          strokeLinecap="round"
        />
        <path
          d={action === 'wave' ? 'M30 82 Q12 68 14 54' : 'M30 82 Q16 92 20 104'}
          fill="none"
          stroke="#3D2314"
          strokeWidth="16"
          strokeLinecap="round"
          opacity="0.01"
        />
        <circle cx={action === 'wave' ? 14 : 20} cy={action === 'wave' ? 54 : 104} r="6.5" fill={profile.skinColor} stroke="#3D2314" strokeWidth="2.8" />

        <path d="M70 82 Q84 92 80 104" fill="none" stroke={profile.outfitColor || '#FF85B3'} strokeWidth="12" strokeLinecap="round" />
        <circle cx="80" cy="104" r="6.5" fill={profile.skinColor} stroke="#3D2314" strokeWidth="2.8" />

        {/* Shoes */}
        {action !== 'sit' && (
          <g>
            <ellipse cx="40" cy="130" rx="10" ry="6.5" fill="#FF85B3" stroke="#3D2314" strokeWidth="3" />
            <ellipse cx="60" cy="130" rx="10" ry="6.5" fill="#FF85B3" stroke="#3D2314" strokeWidth="3" />
          </g>
        )}

        {/* Body / Outfit */}
        {renderOutfitBody()}
        {renderBag()}

        {/* HEAD: Either Animated Cartoon-Styled Cropped Rana Photo OR Vector Toca Cartoon Face! */}
        {profile.faceMode === 'photo' && profile.photoFace ? (
          <g className={eating ? 'anim-face-chomp' : 'anim-head-bob'}>
            <defs>
              <clipPath id={`clip-${profile.id}`}>
                <circle cx="50" cy="44" r="30.5" />
              </clipPath>
              {/* Subtle animated toon/illustration clarity boost for Rana's real face */}
              <filter id={`toon-${profile.id}`}>
                <feColorMatrix
                  type="saturate"
                  values="1.22"
                />
                <feComponentTransfer>
                  <feFuncR type="linear" slope="1.06" intercept="-0.02" />
                  <feFuncG type="linear" slope="1.06" intercept="-0.02" />
                  <feFuncB type="linear" slope="1.06" intercept="-0.02" />
                </feComponentTransfer>
              </filter>
            </defs>

            {/* Cute cartoon hair pigtails peeking behind animated Rana head */}
            {profile.isMain && (
              <g>
                <ellipse cx="17" cy="48" rx="9" ry="18" fill="#3A2318" stroke="#3D2314" strokeWidth="3.2" />
                <ellipse cx="83" cy="48" rx="9" ry="18" fill="#3A2318" stroke="#3D2314" strokeWidth="3.2" />
                <circle cx="21" cy="31" r="4.5" fill="#FDE047" stroke="#3D2314" strokeWidth="2.2" />
                <circle cx="79" cy="31" r="4.5" fill="#FDE047" stroke="#3D2314" strokeWidth="2.2" />
              </g>
            )}

            {/* Chunky white Toca sticker + dark-chocolate outline */}
            <circle cx="50" cy="44" r="34" fill="#FFFFFF" stroke="#3D2314" strokeWidth="4" />

            {/* Live Expression-Reactive Cropped Rana Photo! */}
            <image
              href={
                profile.isMain
                  ? eating
                    ? './photos/faces/rana_face_17.png'
                    : expr === 'laugh'
                      ? './photos/faces/rana_face_01.png'
                      : expr === 'silly'
                        ? './photos/faces/rana_face_14.png'
                        : expr === 'love'
                          ? './photos/faces/rana_face_03.png'
                          : expr === 'cool'
                            ? './photos/faces/rana_face_07.png'
                            : profile.photoFace
                  : profile.photoFace
              }
              x="18.5"
              y="12.5"
              width="63"
              height="63"
              preserveAspectRatio="xMidYMid slice"
              clipPath={`url(#clip-${profile.id})`}
              filter={`url(#toon-${profile.id})`}
            />

            {/* Animated Rosy Cartoon Blush Cheeks */}
            <ellipse className="anim-cheek-pulse" cx="31" cy="53" rx="6" ry="3.5" fill="#FF85B3" />
            <ellipse className="anim-cheek-pulse" cx="69" cy="53" rx="6" ry="3.5" fill="#FF85B3" />

            {/* Glossy Animated Sticker Shine & Sparkle Blink */}
            <path d="M29 24 Q38 17 48 18" fill="none" stroke="rgba(255,255,255,0.65)" strokeWidth="3.2" strokeLinecap="round" />
            <g className="anim-sparkle-blink">
              <text x="72" y="24" fontSize="14">✨</text>
            </g>

            {/* Animated Expression Overlays (Sleepy eyelids, Heart-eyes, Eating yum) */}
            {expr === 'sleepy' && (
              <g>
                <circle cx="50" cy="44" r="30.5" fill="rgba(30,27,75,0.22)" />
                <text x="64" y="20" fontSize="16">💤</text>
              </g>
            )}
            {expr === 'love' && (
              <g>
                <text x="14" y="24" fontSize="14">💖</text>
                <text x="72" y="24" fontSize="14">💖</text>
              </g>
            )}
            {action === 'dance' && (
              <text x="74" y="22" fontSize="15">🎵</text>
            )}
            {renderHat()}
          </g>
        ) : (
          <g>
            {/* Cartoon Toca Head */}
            <circle cx="21" cy="50" r="6" fill={profile.skinColor} stroke="#3D2314" strokeWidth="3" />
            <circle cx="79" cy="50" r="6" fill={profile.skinColor} stroke="#3D2314" strokeWidth="3" />
            <circle cx="50" cy="47" r="30" fill={profile.skinColor} stroke="#3D2314" strokeWidth="3.8" />
            {/* Rosy Cheeks */}
            <ellipse cx="31" cy="57" rx="5.5" ry="3.4" fill="#FF9EBB" opacity="0.7" />
            <ellipse cx="69" cy="57" rx="5.5" ry="3.4" fill="#FF9EBB" opacity="0.7" />
            {renderEyes()}
            {renderMouth()}
            {renderGlasses()}
            {renderHairFront()}
            {renderHat()}
          </g>
        )}
      </svg>

      {/* Floating Expression Badge (extra helpful in Photo Face mode!) */}
      {exprEmoji[expr] && (
        <div
          style={{
            position: 'absolute',
            top: -8 * finalScale,
            right: -6 * finalScale,
            fontSize: 20 * finalScale,
            background: '#FFFDF5',
            border: '2.5px solid #3D2314',
            borderRadius: '50%',
            width: 30 * finalScale,
            height: 30 * finalScale,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transform: facingLeft ? 'scaleX(-1)' : undefined,
          }}
        >
          {exprEmoji[expr]}
        </div>
      )}

      {/* Left Hand Held Item */}
      {leftItem && (
        <div
          style={{
            position: 'absolute',
            left: -14 * finalScale,
            top: 78 * finalScale,
            fontSize: 26 * finalScale,
            background: 'rgba(255,253,245,0.9)',
            border: '2.5px solid #3D2314',
            borderRadius: '50%',
            width: 36 * finalScale,
            height: 36 * finalScale,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 3px 0 #3D2314',
          }}
        >
          {leftItem.emoji}
        </div>
      )}

      {/* Right Hand Held Item */}
      {rightItem && (
        <div
          style={{
            position: 'absolute',
            right: -14 * finalScale,
            top: 78 * finalScale,
            fontSize: 26 * finalScale,
            background: 'rgba(255,253,245,0.9)',
            border: '2.5px solid #3D2314',
            borderRadius: '50%',
            width: 36 * finalScale,
            height: 36 * finalScale,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 3px 0 #3D2314',
          }}
        >
          {rightItem.emoji}
        </div>
      )}

      {showName && (
        <div
          style={{
            marginTop: -6,
            background: '#FFFDF5',
            border: '2.5px solid #3D2314',
            borderRadius: 999,
            padding: '1px 10px',
            fontSize: 12,
            fontWeight: 800,
            whiteSpace: 'nowrap',
            transform: facingLeft ? 'scaleX(-1)' : undefined,
          }}
        >
          {displayName}
        </div>
      )}
    </div>
  );
};
