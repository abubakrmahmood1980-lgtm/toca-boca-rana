import React from 'react';
import { GameItem } from '../types';

const STROKE = '#3D2314';

// Studio-grade floating Toca Boca cutout vector item art (no clunky boxes!)
export const TocaItemArt: React.FC<{ item: GameItem; lang: 'ku' | 'en' }> = ({ item, lang }) => {
  const renderArt = () => {
    const tag = item.recipeTag || '';
    const em = item.emoji;

    // Kuromi / Lavender Bag
    if (tag === 'bag' || em === '👜') {
      return (
        <svg viewBox="0 0 64 64" width="54" height="54">
          <path d="M18 22 C18 8 46 8 46 22" fill="none" stroke="#C084FC" strokeWidth="5" strokeLinecap="round" />
          <path d="M18 22 C18 8 46 8 46 22" fill="none" stroke={STROKE} strokeWidth="2.5" strokeLinecap="round" />
          <rect x="13" y="20" width="38" height="36" rx="12" fill="#D8B4FE" stroke={STROKE} strokeWidth="3.8" />
          <rect x="20" y="32" width="24" height="16" rx="6" fill="#FFFDF5" stroke={STROKE} strokeWidth="2.6" />
          <circle cx="28" cy="40" r="3" fill="#FF85B3" />
          <circle cx="36" cy="40" r="3" fill="#FDE047" />
        </svg>
      );
    }

    // Stitch Rolling Backpack
    if (tag === 'stitch' || em === '🎒') {
      return (
        <svg viewBox="0 0 64 64" width="54" height="54">
          <rect x="24" y="6" width="16" height="18" rx="4" fill="none" stroke="#38BDF8" strokeWidth="4" />
          <rect x="14" y="18" width="36" height="38" rx="13" fill="#38BDF8" stroke={STROKE} strokeWidth="3.8" />
          <rect x="20" y="34" width="24" height="16" rx="7" fill="#93C5FD" stroke={STROKE} strokeWidth="2.8" />
          <circle cx="32" cy="27" r="4" fill="#6366F1" stroke={STROKE} strokeWidth="2" />
          <circle cx="20" cy="58" r="4" fill={STROKE} />
          <circle cx="44" cy="58" r="4" fill={STROKE} />
        </svg>
      );
    }

    // Teddy Bear Plushie
    if (tag === 'teddy' || em === '🧸') {
      return (
        <svg viewBox="0 0 64 64" width="54" height="54">
          <circle cx="19" cy="18" r="8" fill="#D99B66" stroke={STROKE} strokeWidth="3.2" />
          <circle cx="45" cy="18" r="8" fill="#D99B66" stroke={STROKE} strokeWidth="3.2" />
          <ellipse cx="32" cy="44" rx="16" ry="15" fill="#D99B66" stroke={STROKE} strokeWidth="3.5" />
          <ellipse cx="32" cy="45" rx="9" ry="9" fill="#FDE68A" />
          <circle cx="32" cy="25" r="14" fill="#D99B66" stroke={STROKE} strokeWidth="3.5" />
          <ellipse cx="32" cy="29" rx="6" ry="4.5" fill="#FFFDF5" />
          <circle cx="27" cy="23" r="2.2" fill={STROKE} />
          <circle cx="37" cy="23" r="2.2" fill={STROKE} />
          <circle cx="32" cy="28" r="2.2" fill={STROKE} />
        </svg>
      );
    }

    // Pink Retro Camera
    if (tag === 'camera' || em === '📷') {
      return (
        <svg viewBox="0 0 64 64" width="54" height="54">
          <rect x="22" y="14" width="20" height="10" rx="4" fill="#F472B6" stroke={STROKE} strokeWidth="3.2" />
          <rect x="10" y="20" width="44" height="32" rx="10" fill="#FBCFE8" stroke={STROKE} strokeWidth="3.8" />
          <circle cx="32" cy="36" r="11" fill="#38BDF8" stroke={STROKE} strokeWidth="3.4" />
          <circle cx="32" cy="36" r="5" fill="#1E293B" />
          <circle cx="29" cy="33" r="2" fill="#FFFFFF" />
          <circle cx="46" cy="27" r="3" fill="#FEF08A" stroke={STROKE} strokeWidth="1.8" />
        </svg>
      );
    }

    // Sparkling Rose
    if (tag === 'rose' || em === '🌹') {
      return (
        <svg viewBox="0 0 64 64" width="52" height="52">
          <path d="M32 30 L32 58" stroke="#22C55E" strokeWidth="5" strokeLinecap="round" />
          <ellipse cx="23" cy="44" rx="7" ry="4" fill="#4ADE80" stroke={STROKE} strokeWidth="2.5" transform="rotate(-25 23 44)" />
          <ellipse cx="41" cy="48" rx="7" ry="4" fill="#4ADE80" stroke={STROKE} strokeWidth="2.5" transform="rotate(25 41 48)" />
          <circle cx="32" cy="22" r="14" fill="#FB7185" stroke={STROKE} strokeWidth="3.6" />
          <path d="M26 20 Q32 14 38 20 Q35 28 28 24" fill="none" stroke="#BE123C" strokeWidth="2.8" strokeLinecap="round" />
        </svg>
      );
    }

    // Surprise Wrapped Gift Box
    if (item.category === 'gift' || em === '🎁') {
      return (
        <svg viewBox="0 0 64 64" width="58" height="58">
          <rect x="12" y="24" width="40" height="32" rx="8" fill="#FF6B8B" stroke={STROKE} strokeWidth="3.8" />
          <rect x="8" y="18" width="48" height="12" rx="5" fill="#FB7185" stroke={STROKE} strokeWidth="3.8" />
          <rect x="27" y="18" width="10" height="38" fill="#FDE047" stroke={STROKE} strokeWidth="3" />
          <ellipse cx="25" cy="14" rx="8" ry="5" fill="#FDE047" stroke={STROKE} strokeWidth="3" />
          <ellipse cx="39" cy="14" rx="8" ry="5" fill="#FDE047" stroke={STROKE} strokeWidth="3" />
        </svg>
      );
    }

    // Outfits on Wooden Hanger!
    if (item.category === 'outfit') {
      const col = item.outfitColor || '#F9A8D4';
      return (
        <svg viewBox="0 0 64 64" width="56" height="56">
          <path d="M32 6 Q36 6 36 10 Q36 14 32 16 L16 24 L48 24 Z" fill="none" stroke="#C68658" strokeWidth="3.5" strokeLinejoin="round" />
          <path d="M20 22 L44 22 L52 56 Q32 60 12 56 Z" fill={col} stroke={STROKE} strokeWidth="3.8" strokeLinejoin="round" />
          <line x1="18" y1="38" x2="46" y2="38" stroke="#FDE047" strokeWidth="3.5" />
          <circle cx="32" cy="38" r="3.5" fill="#FF85B3" stroke={STROKE} strokeWidth="1.8" />
        </svg>
      );
    }

    // Golden Crown
    if (tag === 'crown' || em === '👑') {
      return (
        <svg viewBox="0 0 64 64" width="54" height="54">
          <path d="M10 46 L14 18 L26 30 L32 12 L38 30 L50 18 L54 46 Z" fill="#FDE047" stroke={STROKE} strokeWidth="3.8" strokeLinejoin="round" />
          <circle cx="32" cy="36" r="4" fill="#FF6B8B" stroke={STROKE} strokeWidth="2" />
          <circle cx="20" cy="38" r="3" fill="#38BDF8" stroke={STROKE} strokeWidth="1.8" />
          <circle cx="44" cy="38" r="3" fill="#4ADE80" stroke={STROKE} strokeWidth="1.8" />
        </svg>
      );
    }

    // Milk Bottle
    if (tag === 'milk' || em === '🥛') {
      return (
        <svg viewBox="0 0 64 64" width="50" height="50">
          <path d="M24 10 L40 10 L42 22 L46 30 L46 54 Q46 58 40 58 L24 58 Q18 58 18 54 L18 30 L22 22 Z" fill="#FFFFFF" stroke={STROKE} strokeWidth="3.6" />
          <rect x="22" y="8" width="20" height="7" rx="3" fill="#38BDF8" stroke={STROKE} strokeWidth="3" />
          <rect x="19" y="34" width="26" height="12" fill="#BAE6FD" />
        </svg>
      );
    }

    // Strawberry
    if (tag === 'strawberry' || em === '🍓') {
      return (
        <svg viewBox="0 0 64 64" width="48" height="48">
          <path d="M32 56 C16 52 12 30 20 20 C26 14 38 14 44 20 C52 30 48 52 32 56 Z" fill="#FB7185" stroke={STROKE} strokeWidth="3.8" />
          <path d="M22 18 L32 24 L42 18 L36 10 L32 16 L28 10 Z" fill="#4ADE80" stroke={STROKE} strokeWidth="3" strokeLinejoin="round" />
          <circle cx="26" cy="34" r="2" fill="#FEF08A" />
          <circle cx="36" cy="32" r="2" fill="#FEF08A" />
          <circle cx="32" cy="44" r="2" fill="#FEF08A" />
        </svg>
      );
    }

    // Bread Loaf
    if (tag === 'bread' || em === '🍞') {
      return (
        <svg viewBox="0 0 64 64" width="50" height="50">
          <path d="M12 32 C10 18 20 12 32 12 C44 12 54 18 52 32 L50 52 Q50 56 44 56 L20 56 Q14 56 14 52 Z" fill="#F2BA85" stroke={STROKE} strokeWidth="3.8" />
          <path d="M16 32 C15 22 22 18 32 18 C42 18 49 22 48 32 L46 50 L18 50 Z" fill="#FEF3C7" />
        </svg>
      );
    }

    // Cheese Wedge
    if (tag === 'cheese' || em === '🧀') {
      return (
        <svg viewBox="0 0 64 64" width="50" height="50">
          <path d="M10 38 L46 16 L54 34 L54 52 L10 52 Z" fill="#FDE047" stroke={STROKE} strokeWidth="3.8" strokeLinejoin="round" />
          <circle cx="26" cy="42" r="4.5" fill="#F59E0B" />
          <circle cx="42" cy="38" r="3.5" fill="#F59E0B" />
          <circle cx="38" cy="47" r="2.8" fill="#F59E0B" />
        </svg>
      );
    }

    // Boba Tea / Smoothie
    if (tag === 'boba' || tag === 'smoothie' || em === '🧋' || em === '🥤') {
      return (
        <svg viewBox="0 0 64 64" width="52" height="52">
          <line x1="36" y1="6" x2="32" y2="26" stroke="#FF6B8B" strokeWidth="6" strokeLinecap="round" />
          <path d="M18 22 L46 22 L42 56 Q32 60 22 56 Z" fill={tag === 'smoothie' ? '#FDA4AF' : '#FDE68A'} stroke={STROKE} strokeWidth="3.6" />
          <path d="M16 22 Q32 10 48 22 Z" fill="#FFFDF5" stroke={STROKE} strokeWidth="3.4" />
          <circle cx="27" cy="48" r="3" fill={STROKE} />
          <circle cx="34" cy="50" r="3" fill={STROKE} />
          <circle cx="38" cy="45" r="3" fill={STROKE} />
        </svg>
      );
    }

    // Burger
    if (tag === 'burger' || em === '🍔') {
      return (
        <svg viewBox="0 0 64 64" width="54" height="54">
          <path d="M12 30 C12 14 52 14 52 30 Z" fill="#F59E0B" stroke={STROKE} strokeWidth="3.6" />
          <path d="M10 32 Q20 38 32 32 Q44 38 54 32" fill="none" stroke="#4ADE80" strokeWidth="6" strokeLinecap="round" />
          <rect x="12" y="36" width="40" height="9" rx="4" fill="#92400E" stroke={STROKE} strokeWidth="3.2" />
          <path d="M14 46 L50 46 Q50 56 32 56 Q14 56 14 46 Z" fill="#F59E0B" stroke={STROKE} strokeWidth="3.6" />
        </svg>
      );
    }

    // Default: Crisp glossy Toca sticker badge around emoji (clean silhouette feel)
    return (
      <div
        style={{
          width: 48,
          height: 48,
          borderRadius: '50%',
          background: 'radial-gradient(circle at 35% 30%, #FFFFFF, #FEF9C3)',
          border: `3.5px solid ${STROKE}`,
          boxShadow: '0 4px 0 #3D2314',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 28,
        }}
      >
        {item.emoji}
      </div>
    );
  };

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        filter: 'drop-shadow(0 4px 3px rgba(61,35,20,0.22))',
      }}
      title={lang === 'ku' ? item.nameKu : item.name}
    >
      {renderArt()}
    </div>
  );
};
