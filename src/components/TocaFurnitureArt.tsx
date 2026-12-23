import React from 'react';
import { InteractiveSpot } from '../types';

const STROKE = '#3D2314';

interface FurnitureArtProps {
  catalogId: string;
  width: number;
  height: number;
  isOn?: boolean;
  photoSrc?: string;
}

export const TocaFurnitureArt: React.FC<FurnitureArtProps> = ({
  catalogId,
  width,
  height,
  isOn = true,
  photoSrc,
}) => {
  if (catalogId === 'rana_photo' && photoSrc) {
    return (
      <div style={{ width, height, position: 'relative' }}>
        {/* Wall hanging cord + gold pin */}
        <svg
          viewBox="0 0 110 24"
          style={{ position: 'absolute', top: -18, left: 0, width: '100%', height: 24, overflow: 'visible', pointerEvents: 'none' }}
        >
          <path d="M22 22 L55 5 L88 22" fill="none" stroke={STROKE} strokeWidth="2.8" />
          <circle cx="55" cy="5" r="4.5" fill="#FDE047" stroke={STROKE} strokeWidth="2.5" />
        </svg>
        <div
          style={{
            width: '100%',
            height: '100%',
            background: 'linear-gradient(145deg, #FFFDF5 0%, #FCE7F3 100%)',
            border: `4px solid ${STROKE}`,
            borderRadius: 18,
            padding: 7,
            boxShadow: '0 6px 0 rgba(61,35,20,0.22), inset 0 2px 0 #FFFFFF',
            position: 'relative',
          }}
        >
          <div
            style={{
              width: '100%',
              height: '100%',
              borderRadius: 10,
              overflow: 'hidden',
              border: '2.5px solid #F9A8D4',
              position: 'relative',
            }}
          >
            <img
              src={photoSrc}
              alt="Rana"
              draggable={false}
              style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top center' }}
            />
            {/* Glossy glass shine */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(135deg, rgba(255,255,255,0.28) 0%, transparent 45%)',
                pointerEvents: 'none',
              }}
            />
          </div>
          {/* Cute corner star sticker */}
          <div style={{ position: 'absolute', bottom: -8, right: -8, fontSize: 18, filter: 'drop-shadow(0 2px 0 #3D2314)' }}>⭐</div>
        </div>
      </div>
    );
  }

  return (
    <svg
      viewBox="0 0 180 120"
      width={width}
      height={height}
      style={{ overflow: 'visible', filter: 'drop-shadow(0 5px 4px rgba(61,35,20,0.2))' }}
    >
      {catalogId === 'bed_pink' && (
        <g>
          {/* Shadow */}
          <ellipse cx="90" cy="112" rx="82" ry="7" fill="rgba(61,35,20,0.16)" />
          {/* Wooden Legs */}
          <rect x="16" y="92" width="12" height="18" rx="4" fill="#D99B66" stroke={STROKE} strokeWidth="3.5" />
          <rect x="152" y="92" width="12" height="18" rx="4" fill="#D99B66" stroke={STROKE} strokeWidth="3.5" />
          {/* Scalloped Princess Headboard */}
          <path
            d="M12 68 L12 36 Q12 16 38 18 Q55 4 72 18 Q90 6 108 18 Q125 4 142 18 Q168 16 168 36 L168 68 Z"
            fill="#F9A8D4"
            stroke={STROKE}
            strokeWidth="4"
            strokeLinejoin="round"
          />
          <path d="M22 60 L22 38 Q90 22 158 38 L158 60 Z" fill="#FBCFE8" />
          {/* Gold Crown Emblem on Headboard */}
          <path d="M78 36 L81 24 L86 30 L90 21 L94 30 L99 24 L102 36 Z" fill="#FDE047" stroke={STROKE} strokeWidth="2.4" strokeLinejoin="round" />
          {/* Fluffy Pillows */}
          <rect x="26" y="42" width="56" height="28" rx="13" fill="#FFFFFF" stroke={STROKE} strokeWidth="3.2" />
          <rect x="98" y="42" width="56" height="28" rx="13" fill="#FFF1F7" stroke={STROKE} strokeWidth="3.2" />
          <path d="M36 52 Q54 48 72 52" stroke="#FBCFE8" strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d="M108 52 Q126 48 144 52" stroke="#F9A8D4" strokeWidth="3" fill="none" strokeLinecap="round" />
          {/* Mattress & Bed Frame */}
          <rect x="10" y="64" width="160" height="34" rx="12" fill="#FFFDF5" stroke={STROKE} strokeWidth="4" />
          {/* Quilted Pink Duvet with Folded Trim */}
          <path d="M12 72 Q90 64 168 72 L168 94 Q168 102 158 102 L22 102 Q12 102 12 94 Z" fill="#FF85B3" stroke={STROKE} strokeWidth="4" />
          <path d="M14 72 Q90 64 166 72 L166 82 Q90 74 14 82 Z" fill="#FDE047" stroke={STROKE} strokeWidth="3" />
          {/* Heart Pattern on Blanket */}
          <circle cx="52" cy="91" r="4" fill="#FFF1F7" opacity="0.85" />
          <circle cx="90" cy="90" r="4.5" fill="#FFF1F7" opacity="0.85" />
          <circle cx="128" cy="91" r="4" fill="#FFF1F7" opacity="0.85" />
        </g>
      )}

      {catalogId === 'bed_cloud' && (
        <g>
          <ellipse cx="90" cy="112" rx="82" ry="7" fill="rgba(61,35,20,0.16)" />
          <rect x="18" y="92" width="12" height="18" rx="4" fill="#93C5FD" stroke={STROKE} strokeWidth="3.5" />
          <rect x="150" y="92" width="12" height="18" rx="4" fill="#93C5FD" stroke={STROKE} strokeWidth="3.5" />
          {/* Fluffy Cloud Headboard */}
          <path
            d="M14 68 C6 45 24 22 48 26 C58 8 92 6 106 20 C124 8 156 18 158 38 C174 42 174 62 164 68 Z"
            fill="#E0F2FE"
            stroke={STROKE}
            strokeWidth="4"
          />
          <rect x="30" y="45" width="52" height="24" rx="12" fill="#FFFFFF" stroke={STROKE} strokeWidth="3" />
          <rect x="98" y="45" width="52" height="24" rx="12" fill="#FEF9C3" stroke={STROKE} strokeWidth="3" />
          <rect x="10" y="64" width="160" height="36" rx="14" fill="#60A5FA" stroke={STROKE} strokeWidth="4" />
          <path d="M12 72 Q90 65 168 72 L168 82 Q90 76 12 82 Z" fill="#BAE6FD" stroke={STROKE} strokeWidth="3" />
          <text x="42" y="95" fontSize="14">⭐</text>
          <text x="85" y="95" fontSize="14">🌙</text>
          <text x="126" y="95" fontSize="14">⭐</text>
        </g>
      )}

      {catalogId === 'sofa_mint' && (
        <g>
          <ellipse cx="90" cy="112" rx="82" ry="7" fill="rgba(61,35,20,0.16)" />
          <rect x="20" y="94" width="11" height="16" rx="4" fill="#C68658" stroke={STROKE} strokeWidth="3.2" />
          <rect x="149" y="94" width="11" height="16" rx="4" fill="#C68658" stroke={STROKE} strokeWidth="3.2" />
          {/* Backrest */}
          <rect x="18" y="24" width="144" height="54" rx="22" fill="#6EE7B7" stroke={STROKE} strokeWidth="4" />
          <line x1="90" y1="28" x2="90" y2="70" stroke="#34D399" strokeWidth="3" />
          {/* Decorative Throw Pillows */}
          <rect x="32" y="40" width="32" height="28" rx="9" fill="#FF85B3" stroke={STROKE} strokeWidth="3" transform="rotate(-8 48 54)" />
          <rect x="116" y="40" width="32" height="28" rx="9" fill="#FDE047" stroke={STROKE} strokeWidth="3" transform="rotate(8 132 54)" />
          {/* Seat Cushions */}
          <rect x="24" y="64" width="66" height="26" rx="10" fill="#A7F3D0" stroke={STROKE} strokeWidth="3.5" />
          <rect x="90" y="64" width="66" height="26" rx="10" fill="#A7F3D0" stroke={STROKE} strokeWidth="3.5" />
          {/* Rounded Armrests */}
          <rect x="8" y="48" width="24" height="48" rx="12" fill="#34D399" stroke={STROKE} strokeWidth="4" />
          <rect x="148" y="48" width="24" height="48" rx="12" fill="#34D399" stroke={STROKE} strokeWidth="4" />
          {/* Base Skirt */}
          <rect x="14" y="84" width="152" height="14" rx="6" fill="#34D399" stroke={STROKE} strokeWidth="3.5" />
        </g>
      )}

      {catalogId === 'chair_bean' && (
        <g>
          <ellipse cx="90" cy="110" rx="62" ry="8" fill="rgba(61,35,20,0.16)" />
          <path
            d="M36 96 C26 70 42 28 84 22 C122 18 148 56 146 92 C144 108 122 112 90 112 C58 112 40 108 36 96 Z"
            fill="#FDE047"
            stroke={STROKE}
            strokeWidth="4.2"
          />
          <path d="M54 44 Q88 32 122 50" fill="none" stroke="#FEF9C3" strokeWidth="6" strokeLinecap="round" />
          <path d="M52 74 Q90 88 128 74" fill="none" stroke="#F59E0B" strokeWidth="3" strokeDasharray="6 4" />
        </g>
      )}

      {catalogId === 'table_wood' && (
        <g>
          <ellipse cx="90" cy="112" rx="76" ry="7" fill="rgba(61,35,20,0.16)" />
          {/* Legs */}
          <rect x="26" y="54" width="14" height="56" rx="5" fill="#C68658" stroke={STROKE} strokeWidth="3.8" />
          <rect x="140" y="54" width="14" height="56" rx="5" fill="#C68658" stroke={STROKE} strokeWidth="3.8" />
          {/* Under-apron */}
          <rect x="34" y="54" width="112" height="12" fill="#D99B66" stroke={STROKE} strokeWidth="3.2" />
          {/* Tabletop */}
          <rect x="10" y="34" width="160" height="24" rx="10" fill="#F2BA85" stroke={STROKE} strokeWidth="4" />
          {/* Pastel Table Runner */}
          <rect x="64" y="34" width="52" height="32" rx="6" fill="#F9A8D4" stroke={STROKE} strokeWidth="3.2" />
          <line x1="22" y1="44" x2="54" y2="44" stroke="#FFF3E0" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="126" y1="44" x2="156" y2="44" stroke="#FFF3E0" strokeWidth="3.5" strokeLinecap="round" />
        </g>
      )}

      {catalogId === 'desk_study' && (
        <g>
          <ellipse cx="90" cy="112" rx="76" ry="7" fill="rgba(61,35,20,0.16)" />
          <rect x="18" y="48" width="14" height="62" rx="4" fill="#93C5FD" stroke={STROKE} strokeWidth="3.5" />
          {/* Drawers unit */}
          <rect x="116" y="48" width="46" height="62" rx="8" fill="#BFDBFE" stroke={STROKE} strokeWidth="3.8" />
          <line x1="116" y1="78" x2="162" y2="78" stroke={STROKE} strokeWidth="3" />
          <circle cx="139" cy="63" r="4" fill="#FDE047" stroke={STROKE} strokeWidth="2" />
          <circle cx="139" cy="94" r="4" fill="#FDE047" stroke={STROKE} strokeWidth="2" />
          {/* Desktop */}
          <rect x="10" y="38" width="160" height="16" rx="7" fill="#FFFDF5" stroke={STROKE} strokeWidth="3.8" />
          {/* Stacked Books */}
          <rect x="28" y="24" width="38" height="14" rx="3" fill="#FF85B3" stroke={STROKE} strokeWidth="2.8" />
          <rect x="34" y="12" width="32" height="12" rx="3" fill="#4ADE80" stroke={STROKE} strokeWidth="2.8" />
        </g>
      )}

      {catalogId === 'fridge_cute' && (
        <g>
          <ellipse cx="90" cy="114" rx="54" ry="7" fill="rgba(61,35,20,0.16)" />
          {/* Rounded Retro Pastel Fridge Body */}
          <rect x="38" y="4" width="104" height="108" rx="22" fill="#93E5F9" stroke={STROKE} strokeWidth="4.2" />
          {/* Glossy Highlight */}
          <path d="M50 18 L50 96" stroke="#E0F7FA" strokeWidth="6" strokeLinecap="round" opacity="0.8" />
          {/* Freezer Door Divider */}
          <line x1="38" y1="42" x2="142" y2="42" stroke={STROKE} strokeWidth="3.8" />
          {/* Chrome Retro Handles */}
          <rect x="122" y="16" width="8" height="18" rx="4" fill="#FFFDF5" stroke={STROKE} strokeWidth="2.8" />
          <rect x="122" y="54" width="8" height="28" rx="4" fill="#FFFDF5" stroke={STROKE} strokeWidth="2.8" />
          {/* Cute Magnets & Kid Drawing */}
          <rect x="58" y="54" width="34" height="28" rx="4" fill="#FFFDF5" stroke={STROKE} strokeWidth="2.5" transform="rotate(-4 75 68)" />
          <circle cx="75" cy="54" r="4.5" fill="#FF6B8B" stroke={STROKE} strokeWidth="2" />
          <circle cx="68" cy="24" r="6" fill="#FDE047" stroke={STROKE} strokeWidth="2.2" />
          <circle cx="88" cy="24" r="5" fill="#F9A8D4" stroke={STROKE} strokeWidth="2.2" />
        </g>
      )}

      {catalogId === 'stove_chef' && (
        <g>
          <ellipse cx="90" cy="113" rx="68" ry="7" fill="rgba(61,35,20,0.16)" />
          {/* Backsplash */}
          <rect x="26" y="14" width="128" height="20" rx="8" fill="#FDA4AF" stroke={STROKE} strokeWidth="3.8" />
          {/* Control Knobs */}
          {[46, 70, 110, 134].map((kx) => (
            <circle key={kx} cx={kx} cy="24" r="5.5" fill="#FFFDF5" stroke={STROKE} strokeWidth="2.5" />
          ))}
          {/* Stove Body */}
          <rect x="24" y="30" width="132" height="80" rx="12" fill="#FECDD3" stroke={STROKE} strokeWidth="4" />
          {/* Oven Window */}
          <rect x="42" y="52" width="96" height="44" rx="10" fill="#451A03" stroke={STROKE} strokeWidth="3.5" />
          <rect x="48" y="58" width="84" height="32" rx="6" fill="#F59E0B" opacity="0.45" />
          {/* Oven Handle */}
          <rect x="58" y="40" width="64" height="7" rx="3.5" fill="#FFFDF5" stroke={STROKE} strokeWidth="2.6" />
        </g>
      )}

      {catalogId === 'bathtub' && (
        <g>
          <ellipse cx="90" cy="112" rx="78" ry="7" fill="rgba(61,35,20,0.16)" />
          {/* Clawfoot Legs */}
          <path d="M36 96 Q28 110 22 110" stroke="#FBBF24" strokeWidth="7" strokeLinecap="round" fill="none" />
          <path d="M144 96 Q152 110 158 110" stroke="#FBBF24" strokeWidth="7" strokeLinecap="round" fill="none" />
          {/* Brass Faucet */}
          <path d="M152 52 L152 24 Q152 14 140 14 Q130 14 130 26" fill="none" stroke="#FBBF24" strokeWidth="6" strokeLinecap="round" />
          {/* Fluffy Soap Bubbles */}
          <circle cx="44" cy="48" r="14" fill="#FFFFFF" stroke={STROKE} strokeWidth="3" />
          <circle cx="64" cy="42" r="16" fill="#E0F7FA" stroke={STROKE} strokeWidth="3" />
          <circle cx="88" cy="44" r="15" fill="#FFFFFF" stroke={STROKE} strokeWidth="3" />
          <circle cx="112" cy="46" r="13" fill="#FCE7F3" stroke={STROKE} strokeWidth="3" />
          <circle cx="132" cy="48" r="11" fill="#FFFFFF" stroke={STROKE} strokeWidth="3" />
          {/* Tub Body */}
          <path
            d="M14 54 L166 54 L156 92 Q152 104 132 104 L48 104 Q28 104 24 92 Z"
            fill="#FFFFFF"
            stroke={STROKE}
            strokeWidth="4.2"
            strokeLinejoin="round"
          />
          <rect x="10" y="48" width="160" height="12" rx="6" fill="#BAE6FD" stroke={STROKE} strokeWidth="3.8" />
        </g>
      )}

      {catalogId === 'vanity' && (
        <g>
          <ellipse cx="90" cy="112" rx="58" ry="6" fill="rgba(61,35,20,0.16)" />
          {/* Arched Hollywood Mirror */}
          <path d="M44 64 L44 30 A46 30 0 0 1 136 30 L136 64 Z" fill="#E0F2FE" stroke={STROKE} strokeWidth="4" />
          <path d="M58 54 L86 22" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" opacity="0.7" />
          {/* Mirror Bulbs */}
          {[50, 70, 90, 110, 130].map((bx, i) => (
            <circle key={bx} cx={bx} cy={20 + Math.abs(i - 2) * 6} r="4.5" fill="#FEF08A" stroke={STROKE} strokeWidth="2" />
          ))}
          {/* Pink Vanity Table */}
          <rect x="28" y="64" width="124" height="22" rx="8" fill="#FBCFE8" stroke={STROKE} strokeWidth="3.8" />
          <rect x="38" y="86" width="12" height="24" rx="4" fill="#F9A8D4" stroke={STROKE} strokeWidth="3.2" />
          <rect x="130" y="86" width="12" height="24" rx="4" fill="#F9A8D4" stroke={STROKE} strokeWidth="3.2" />
          <circle cx="90" cy="75" r="4" fill="#FDE047" stroke={STROKE} strokeWidth="2" />
        </g>
      )}

      {catalogId === 'lamp_star' && (
        <g>
          {isOn && <circle cx="90" cy="36" r="46" fill="#FEF08A" opacity="0.45" />}
          <ellipse cx="90" cy="112" rx="34" ry="6" fill="rgba(61,35,20,0.16)" />
          {/* Base & Stand */}
          <ellipse cx="90" cy="108" rx="28" ry="8" fill="#F9A8D4" stroke={STROKE} strokeWidth="3.5" />
          <rect x="85" y="54" width="10" height="54" fill="#FDE047" stroke={STROKE} strokeWidth="3.2" />
          {/* Cute Glowing Star Shade */}
          <polygon
            points="90,6 101,28 126,31 108,48 112,72 90,60 68,72 72,48 54,31 79,28"
            fill={isOn ? '#FFE24B' : '#E2E8F0'}
            stroke={STROKE}
            strokeWidth="3.8"
            strokeLinejoin="round"
          />
          <circle cx="83" cy="39" r="3" fill={STROKE} />
          <circle cx="97" cy="39" r="3" fill={STROKE} />
          <path d="M86 46 Q90 50 94 46" fill="none" stroke={STROKE} strokeWidth="2.4" strokeLinecap="round" />
        </g>
      )}

      {catalogId === 'tv_smart' && (
        <g>
          <ellipse cx="90" cy="112" rx="70" ry="6" fill="rgba(61,35,20,0.16)" />
          {/* Media Console */}
          <rect x="24" y="82" width="132" height="28" rx="10" fill="#F2BA85" stroke={STROKE} strokeWidth="3.8" />
          <line x1="90" y1="82" x2="90" y2="110" stroke={STROKE} strokeWidth="3" />
          <circle cx="60" cy="96" r="3.5" fill="#FFFDF5" stroke={STROKE} strokeWidth="2" />
          <circle cx="120" cy="96" r="3.5" fill="#FFFDF5" stroke={STROKE} strokeWidth="2" />
          {/* TV Stand */}
          <rect x="78" y="72" width="24" height="12" fill="#475569" stroke={STROKE} strokeWidth="3" />
          {/* Chunky Pastel-Framed TV */}
          <rect x="20" y="12" width="140" height="64" rx="14" fill="#818CF8" stroke={STROKE} strokeWidth="4" />
          <rect x="30" y="20" width="120" height="48" rx="8" fill={isOn ? '#7DD3FC' : '#1E293B'} stroke={STROKE} strokeWidth="3" />
          {isOn && (
            <g>
              {/* Cute Cartoon Scene on TV */}
              <circle cx="54" cy="36" r="8" fill="#FDE047" />
              <path d="M32 66 Q75 44 115 62 Q135 52 148 66 Z" fill="#4ADE80" />
              <circle cx="110" cy="42" r="10" fill="#FF85B3" stroke={STROKE} strokeWidth="2" />
              <circle cx="107" cy="41" r="1.8" fill={STROKE} />
              <circle cx="113" cy="41" r="1.8" fill={STROKE} />
            </g>
          )}
        </g>
      )}

      {catalogId === 'plant_monstera' && (
        <g>
          <ellipse cx="90" cy="112" rx="34" ry="6" fill="rgba(61,35,20,0.16)" />
          {/* Lush Leaves */}
          <ellipse cx="62" cy="44" rx="22" ry="15" fill="#4ADE80" stroke={STROKE} strokeWidth="3.5" transform="rotate(-30 62 44)" />
          <ellipse cx="118" cy="44" rx="22" ry="15" fill="#22C55E" stroke={STROKE} strokeWidth="3.5" transform="rotate(30 118 44)" />
          <ellipse cx="90" cy="28" rx="18" ry="24" fill="#4ADE80" stroke={STROKE} strokeWidth="3.5" />
          <line x1="90" y1="16" x2="90" y2="66" stroke={STROKE} strokeWidth="2.8" />
          {/* Smiling Terracotta Pot */}
          <path d="M56 64 L124 64 L114 108 L66 108 Z" fill="#FB923C" stroke={STROKE} strokeWidth="4" strokeLinejoin="round" />
          <rect x="50" y="56" width="80" height="12" rx="5" fill="#FDBA74" stroke={STROKE} strokeWidth="3.5" />
          <circle cx="80" cy="84" r="3" fill={STROKE} />
          <circle cx="100" cy="84" r="3" fill={STROKE} />
          <path d="M85 92 Q90 97 95 92" fill="none" stroke={STROKE} strokeWidth="2.6" strokeLinecap="round" />
        </g>
      )}

      {catalogId === 'rug_rainbow' && (
        <g>
          <path d="M16 104 A74 74 0 0 1 164 104 Z" fill="#FF85B3" stroke={STROKE} strokeWidth="4" />
          <path d="M32 104 A58 58 0 0 1 148 104 Z" fill="#FDE047" stroke={STROKE} strokeWidth="3" />
          <path d="M48 104 A42 42 0 0 1 132 104 Z" fill="#6EE7B7" stroke={STROKE} strokeWidth="3" />
          <path d="M64 104 A26 26 0 0 1 116 104 Z" fill="#BAE6FD" stroke={STROKE} strokeWidth="3" />
        </g>
      )}

      {catalogId === 'bookshelf' && (
        <g>
          <ellipse cx="90" cy="113" rx="58" ry="6" fill="rgba(61,35,20,0.16)" />
          <rect x="34" y="10" width="112" height="100" rx="12" fill="#F2BA85" stroke={STROKE} strokeWidth="4" />
          <rect x="44" y="20" width="92" height="24" rx="4" fill="#FFFDF5" stroke={STROKE} strokeWidth="2.8" />
          <rect x="44" y="50" width="92" height="24" rx="4" fill="#FFFDF5" stroke={STROKE} strokeWidth="2.8" />
          <rect x="44" y="80" width="92" height="22" rx="4" fill="#FFFDF5" stroke={STROKE} strokeWidth="2.8" />
          {/* Colorful Books */}
          <rect x="50" y="24" width="10" height="18" fill="#FF85B3" stroke={STROKE} strokeWidth="2" />
          <rect x="62" y="22" width="10" height="20" fill="#60A5FA" stroke={STROKE} strokeWidth="2" />
          <rect x="74" y="25" width="10" height="17" fill="#FDE047" stroke={STROKE} strokeWidth="2" />
          <rect x="96" y="54" width="32" height="18" rx="4" fill="#C084FC" stroke={STROKE} strokeWidth="2.2" />
          <rect x="50" y="83" width="38" height="16" rx="4" fill="#4ADE80" stroke={STROKE} strokeWidth="2.2" />
        </g>
      )}

      {catalogId === 'piano_cute' && (
        <g>
          <ellipse cx="90" cy="112" rx="68" ry="6" fill="rgba(61,35,20,0.16)" />
          <rect x="26" y="14" width="128" height="96" rx="14" fill="#D8B4FE" stroke={STROKE} strokeWidth="4" />
          {/* Keys Bed */}
          <rect x="20" y="56" width="140" height="22" rx="6" fill="#FFFFFF" stroke={STROKE} strokeWidth="3.5" />
          {[36, 52, 68, 92, 108, 124, 140].map((kx) => (
            <rect key={kx} x={kx} y="56" width="8" height="13" rx="2" fill={STROKE} />
          ))}
          <rect x="64" y="24" width="52" height="24" rx="4" fill="#FFFDF5" stroke={STROKE} strokeWidth="2.6" />
          <text x="80" y="42" fontSize="16">🎵</text>
        </g>
      )}

      {catalogId === 'arcade_home' && (
        <g>
          <ellipse cx="90" cy="113" rx="48" ry="6" fill="rgba(61,35,20,0.16)" />
          <path d="M46 10 L134 10 L140 108 L40 108 Z" fill="#67E8F9" stroke={STROKE} strokeWidth="4" strokeLinejoin="round" />
          <rect x="54" y="22" width="72" height="40" rx="8" fill="#1E1B4B" stroke={STROKE} strokeWidth="3.2" />
          <text x="77" y="49" fontSize="22">👾</text>
          <rect x="44" y="66" width="92" height="16" rx="5" fill="#F472B6" stroke={STROKE} strokeWidth="3" />
          <circle cx="68" cy="70" r="6" fill="#EF4444" stroke={STROKE} strokeWidth="2.5" />
          <circle cx="104" cy="74" r="4" fill="#FDE047" stroke={STROKE} strokeWidth="2" />
          <circle cx="118" cy="74" r="4" fill="#4ADE80" stroke={STROKE} strokeWidth="2" />
        </g>
      )}

      {catalogId === 'tent_teepee' && (
        <g>
          <ellipse cx="90" cy="112" rx="74" ry="7" fill="rgba(61,35,20,0.16)" />
          <line x1="76" y1="6" x2="104" y2="28" stroke="#C68658" strokeWidth="5" strokeLinecap="round" />
          <line x1="104" y1="6" x2="76" y2="28" stroke="#C68658" strokeWidth="5" strokeLinecap="round" />
          <polygon points="90,14 20,108 160,108" fill="#FECDD3" stroke={STROKE} strokeWidth="4.2" strokeLinejoin="round" />
          <polygon points="90,46 60,108 120,108" fill="#4C1D95" stroke={STROKE} strokeWidth="3.5" strokeLinejoin="round" />
          <circle cx="90" cy="96" r="10" fill="#FDE047" stroke={STROKE} strokeWidth="2.5" />
        </g>
      )}
    </svg>
  );
};

interface SpotArtProps {
  spot: InteractiveSpot;
  active?: boolean;
  lang: 'ku' | 'en';
}

export const TocaSpotArt: React.FC<SpotArtProps> = ({ spot, active, lang }) => {
  const label = lang === 'ku' ? spot.labelKu : spot.label;

  return (
    <div style={{ width: spot.width, height: spot.height, position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
      <svg
        viewBox="0 0 180 140"
        width={spot.width}
        height={spot.height}
        style={{ overflow: 'visible', filter: 'drop-shadow(0 6px 4px rgba(61,35,20,0.22))' }}
      >
        {spot.type === 'lamp' && (
          <g>
            <rect x="48" y="18" width="84" height="98" rx="20" fill="#FFFDF5" stroke={STROKE} strokeWidth="4.5" />
            <rect x="68" y="36" width="44" height="62" rx="12" fill="#FEF08A" stroke={STROKE} strokeWidth="3.8" />
            <circle cx="90" cy="54" r="9" fill="#FB923C" stroke={STROKE} strokeWidth="2.8" />
            <circle cx="90" cy="82" r="5" fill="#4ADE80" stroke={STROKE} strokeWidth="2" />
          </g>
        )}

        {spot.type === 'photo_wall' && (
          <g>
            <rect x="20" y="16" width="140" height="106" rx="22" fill="#FBCFE8" stroke={STROKE} strokeWidth="4.5" />
            <rect x="34" y="28" width="50" height="44" rx="8" fill="#FFFDF5" stroke={STROKE} strokeWidth="3" transform="rotate(-6 59 50)" />
            <rect x="94" y="32" width="52" height="44" rx="8" fill="#FEF9C3" stroke={STROKE} strokeWidth="3" transform="rotate(6 120 54)" />
            <text x="47" y="58" fontSize="22">📸</text>
            <text x="108" y="61" fontSize="22">💖</text>
          </g>
        )}

        {(spot.type === 'cooker' || spot.type === 'cauldron') && (
          spot.type === 'cauldron' ? (
            <g>
              <ellipse cx="90" cy="126" rx="64" ry="8" fill="rgba(61,35,20,0.22)" />
              <ellipse cx="90" cy="48" rx="52" ry="14" fill="#A855F7" stroke={STROKE} strokeWidth="4" />
              <circle cx="72" cy="30" r="10" fill="#E879F9" stroke={STROKE} strokeWidth="2.5" />
              <circle cx="104" cy="22" r="8" fill="#67E8F9" stroke={STROKE} strokeWidth="2.5" />
              <path d="M36 52 C28 108 54 124 90 124 C126 124 152 108 144 52 Z" fill="#334155" stroke={STROKE} strokeWidth="4.5" />
              <ellipse cx="90" cy="52" rx="56" ry="10" fill="#475569" stroke={STROKE} strokeWidth="4" />
              <text x="74" y="96" fontSize="26">✨</text>
            </g>
          ) : (
            <g>
              <ellipse cx="90" cy="128" rx="70" ry="7" fill="rgba(61,35,20,0.18)" />
              {/* Bubbling Pan on Top */}
              <rect x="46" y="18" width="88" height="22" rx="8" fill="#FF6B8B" stroke={STROKE} strokeWidth="3.8" />
              <path d="M68 14 Q74 2 80 14 M94 12 Q100 0 106 12" stroke="#FFFFFF" strokeWidth="4" fill="none" strokeLinecap="round" />
              {/* Stove Console */}
              <rect x="22" y="38" width="136" height="86" rx="14" fill="#FECACA" stroke={STROKE} strokeWidth="4.2" />
              <rect x="40" y="64" width="100" height="46" rx="10" fill="#451A03" stroke={STROKE} strokeWidth="3.5" />
              <rect x="48" y="72" width="84" height="30" rx="6" fill="#FB923C" opacity="0.65" />
              {[44, 68, 112, 136].map((kx) => (
                <circle key={kx} cx={kx} cy="51" r="6" fill="#FFFDF5" stroke={STROKE} strokeWidth="2.5" />
              ))}
            </g>
          )
        )}

        {spot.type === 'faucet' && (
          <g>
            {/* Chrome Shower Column & Head */}
            <rect x="82" y="18" width="16" height="110" rx="6" fill="#E2E8F0" stroke={STROKE} strokeWidth="3.8" />
            <path d="M90 22 Q90 6 118 6 L132 20" fill="none" stroke="#CBD5E1" strokeWidth="10" strokeLinecap="round" />
            <ellipse cx="132" cy="24" rx="22" ry="9" fill="#93C5FD" stroke={STROKE} strokeWidth="3.8" />
            {/* Faucet Handles */}
            <circle cx="64" cy="76" r="10" fill="#60A5FA" stroke={STROKE} strokeWidth="3" />
            <circle cx="116" cy="76" r="10" fill="#FB7185" stroke={STROKE} strokeWidth="3" />
            {active && (
              <g fill="#38BDF8" stroke="#FFFFFF" strokeWidth="1.5">
                <circle cx="122" cy="46" r="5" />
                <circle cx="136" cy="54" r="6" />
                <circle cx="126" cy="72" r="5" />
                <circle cx="142" cy="84" r="7" />
              </g>
            )}
          </g>
        )}

        {spot.type === 'gift_machine' && (
          <g>
            {/* Classic Toca Boca Post Office Conveyor & Gift Dispenser! */}
            <rect x="6" y="8" width="168" height="92" rx="18" fill="#FB923C" stroke={STROKE} strokeWidth="4.5" />
            <rect x="18" y="20" width="90" height="58" rx="12" fill="#FFF7ED" stroke={STROKE} strokeWidth="3.5" />
            {/* Gift Chute */}
            <rect x="30" y="30" width="66" height="44" rx="8" fill="#3D2314" />
            <text x="48" y="64" fontSize="30">🎁</text>
            {/* Giant Red Push Button */}
            <circle cx="140" cy="48" r="22" fill="#EF4444" stroke={STROKE} strokeWidth="4" />
            <circle cx="136" cy="42" r="7" fill="#FCA5A5" opacity="0.7" />
            {/* Striped Conveyor Belt */}
            <rect x="4" y="96" width="172" height="24" rx="12" fill="#475569" stroke={STROKE} strokeWidth="4" />
            {[24, 54, 84, 114, 144].map((rx) => (
              <circle key={rx} cx={rx} cy="108" r="6" fill="#FDE047" stroke={STROKE} strokeWidth="2.5" />
            ))}
          </g>
        )}

        {spot.type === 'hair_chair' && (
          <g>
            {/* Big Salon Mirror */}
            <rect x="34" y="2" width="112" height="74" rx="18" fill="#E0F2FE" stroke={STROKE} strokeWidth="4" />
            <path d="M52 60 L92 14" stroke="#FFFFFF" strokeWidth="8" opacity="0.65" strokeLinecap="round" />
            {/* Swivel Salon Chair */}
            <rect x="52" y="54" width="76" height="48" rx="18" fill="#F472B6" stroke={STROKE} strokeWidth="4" />
            <rect x="82" y="102" width="16" height="20" fill="#CBD5E1" stroke={STROKE} strokeWidth="3.5" />
            <ellipse cx="90" cy="124" rx="34" ry="8" fill="#94A3B8" stroke={STROKE} strokeWidth="3.5" />
          </g>
        )}

        {spot.type === 'fridge' && (
          <g>
            <rect x="36" y="4" width="108" height="128" rx="20" fill="#A5F3FC" stroke={STROKE} strokeWidth="4.2" />
            <rect x="48" y="16" width="84" height="62" rx="10" fill="#FFFFFF" stroke={STROKE} strokeWidth="3" />
            <text x="56" y="46" fontSize="22">🍰🧁</text>
            <text x="58" y="70" fontSize="22">🧋🍦</text>
            <rect x="56" y="92" width="68" height="10" rx="5" fill="#F472B6" stroke={STROKE} strokeWidth="2.5" />
          </g>
        )}

        {spot.type === 'fountain' && (
          <g>
            {/* Water Jets */}
            <path d="M90 66 Q60 12 40 62" fill="none" stroke="#38BDF8" strokeWidth="7" strokeLinecap="round" />
            <path d="M90 66 Q120 12 140 62" fill="none" stroke="#38BDF8" strokeWidth="7" strokeLinecap="round" />
            <path d="M90 66 L90 14" stroke="#7DD3FC" strokeWidth="9" strokeLinecap="round" />
            {/* Stone Basin */}
            <ellipse cx="90" cy="76" rx="76" ry="20" fill="#7DD3FC" stroke={STROKE} strokeWidth="4" />
            <path d="M16 78 L26 116 Q90 132 154 116 L164 78 Z" fill="#E2E8F0" stroke={STROKE} strokeWidth="4.2" />
            <ellipse cx="90" cy="76" rx="22" ry="8" fill="#CBD5E1" stroke={STROKE} strokeWidth="3" />
          </g>
        )}

        {spot.type === 'chalkboard' && (
          <g>
            <rect x="6" y="8" width="168" height="112" rx="14" fill="#D99B66" stroke={STROKE} strokeWidth="4.5" />
            <rect x="16" y="18" width="148" height="90" rx="8" fill="#14532D" stroke={STROKE} strokeWidth="3" />
            <text x="28" y="52" fill="#FEF08A" fontSize="18" fontWeight="900">Rana's Math ⭐</text>
            <text x="32" y="84" fill="#FFFFFF" fontSize="22" fontWeight="900">20 + 2 = 22</text>
            <rect x="112" y="102" width="32" height="8" rx="3" fill="#FDE047" stroke={STROKE} strokeWidth="2" />
          </g>
        )}

        {spot.type === 'claw_machine' && (
          <g>
            {/* Arcade Cabinet */}
            <rect x="20" y="6" width="140" height="128" rx="18" fill="#F472B6" stroke={STROKE} strokeWidth="4.5" />
            <rect x="30" y="24" width="120" height="68" rx="10" fill="#E0F2FE" stroke={STROKE} strokeWidth="3.5" />
            {/* Claw */}
            <line x1="90" y1="24" x2="90" y2="48" stroke={STROKE} strokeWidth="3.5" />
            <text x="76" y="60" fontSize="22">🪝</text>
            {/* Plushies Inside */}
            <text x="38" y="86" fontSize="22">🧸🦄⚡</text>
            {/* Controls */}
            <circle cx="62" cy="112" r="9" fill="#FDE047" stroke={STROKE} strokeWidth="3" />
            <circle cx="114" cy="112" r="9" fill="#4ADE80" stroke={STROKE} strokeWidth="3" />
          </g>
        )}

        {spot.type === 'carousel' && (
          <g>
            {/* Striped Circus Canopy */}
            <path d="M12 46 L90 8 L168 46 Z" fill="#FF6B8B" stroke={STROKE} strokeWidth="4.2" strokeLinejoin="round" />
            <path d="M50 46 L90 8 L130 46 Z" fill="#FEF08A" stroke={STROKE} strokeWidth="3.5" strokeLinejoin="round" />
            {/* Poles & Horses */}
            <line x1="48" y1="46" x2="48" y2="112" stroke="#FBBF24" strokeWidth="5" />
            <line x1="90" y1="46" x2="90" y2="112" stroke="#FBBF24" strokeWidth="5" />
            <line x1="132" y1="46" x2="132" y2="112" stroke="#FBBF24" strokeWidth="5" />
            <text x="34" y="92" fontSize="26">🎠</text>
            <text x="114" y="88" fontSize="26">🦄</text>
            {/* Base */}
            <rect x="16" y="108" width="148" height="20" rx="10" fill="#F472B6" stroke={STROKE} strokeWidth="4" />
          </g>
        )}

        {spot.type === 'instrument' && (
          <g>
            <rect x="14" y="18" width="152" height="106" rx="22" fill={spot.color} stroke={STROKE} strokeWidth="4.5" />
            <circle cx="52" cy="70" r="24" fill="#FFFDF5" stroke={STROKE} strokeWidth="3.5" />
            <circle cx="128" cy="70" r="24" fill="#FFFDF5" stroke={STROKE} strokeWidth="3.5" />
            <text x="72" y="84" fontSize="38">{spot.emoji}</text>
          </g>
        )}

        {spot.type === 'makeup_station' && (
          <g>
            {/* Hollywood Lighted Glam Vanity */}
            <path d="M36 74 L36 30 A54 32 0 0 1 144 30 L144 74 Z" fill="#E0F2FE" stroke={STROKE} strokeWidth="4.2" />
            {[46, 68, 90, 112, 134].map((bx, i) => (
              <circle key={bx} cx={bx} cy={18 + Math.abs(i - 2) * 6} r="5.5" fill="#FEF08A" stroke={STROKE} strokeWidth="2.2" />
            ))}
            <rect x="16" y="72" width="148" height="24" rx="10" fill="#F9A8D4" stroke={STROKE} strokeWidth="4" />
            <rect x="28" y="96" width="16" height="30" rx="5" fill="#F472B6" stroke={STROKE} strokeWidth="3.5" />
            <rect x="136" y="96" width="16" height="30" rx="5" fill="#F472B6" stroke={STROKE} strokeWidth="3.5" />
            <text x="58" y="64" fontSize="32">💄✨</text>
          </g>
        )}

        {spot.type === 'cake_station' && (
          <g>
            {/* Striped Bakery Awning + Glass Cake Display */}
            <path d="M10 34 L22 10 L158 10 L170 34 Z" fill="#FF85B3" stroke={STROKE} strokeWidth="4" strokeLinejoin="round" />
            <rect x="46" y="10" width="28" height="24" fill="#FFFDF5" stroke={STROKE} strokeWidth="2.5" />
            <rect x="106" y="10" width="28" height="24" fill="#FFFDF5" stroke={STROKE} strokeWidth="2.5" />
            <rect x="18" y="34" width="144" height="58" rx="10" fill="#E0F2FE" stroke={STROKE} strokeWidth="4" />
            <text x="44" y="76" fontSize="36">🎂🧁</text>
            <rect x="12" y="90" width="156" height="36" rx="10" fill="#FDE047" stroke={STROKE} strokeWidth="4" />
          </g>
        )}

        {spot.type === 'xray_machine' && (
          <g>
            {/* Toca Hospital Glowing X-Ray Scanner */}
            <rect x="18" y="10" width="144" height="108" rx="18" fill="#E0F2FE" stroke={STROKE} strokeWidth="4.2" />
            <rect x="30" y="22" width="120" height="72" rx="12" fill="#0F172A" stroke={STROKE} strokeWidth="3.5" />
            <circle cx="90" cy="58" r="24" fill="#38BDF8" opacity="0.28" />
            <text x="72" y="68" fontSize="30">{active ? '💖✨' : '🩻'}</text>
            <circle cx="48" cy="106" r="6" fill="#4ADE80" stroke={STROKE} strokeWidth="2.2" />
            <circle cx="70" cy="106" r="6" fill="#FDE047" stroke={STROKE} strokeWidth="2.2" />
            <rect x="96" y="100" width="46" height="12" rx="5" fill="#FB7185" stroke={STROKE} strokeWidth="2.4" />
          </g>
        )}

        {spot.type === 'cockpit' && (
          <g>
            {/* Rana Air Cockpit Window + Controls */}
            <rect x="12" y="8" width="156" height="68" rx="22" fill="#7DD3FC" stroke={STROKE} strokeWidth="4.2" />
            <circle cx="54" cy="34" r="12" fill="#FFFFFF" />
            <circle cx="68" cy="34" r="10" fill="#FFFFFF" />
            <circle cx="128" cy="30" r="11" fill="#FDE047" />
            <path d="M16 74 L164 74 L172 126 L8 126 Z" fill="#475569" stroke={STROKE} strokeWidth="4.2" strokeLinejoin="round" />
            <circle cx="56" cy="100" r="14" fill="none" stroke="#FDE047" strokeWidth="5" />
            <circle cx="124" cy="100" r="14" fill="none" stroke="#38BDF8" strokeWidth="5" />
            <rect x="82" y="88" width="16" height="26" rx="5" fill="#FF6B8B" stroke={STROKE} strokeWidth="2.8" />
          </g>
        )}
      </svg>

      {/* Clean Floating Pill Label Below */}
      <div
        style={{
          position: 'absolute',
          bottom: -14,
          background: '#FFFDF5',
          border: `2.5px solid ${STROKE}`,
          borderRadius: 999,
          padding: '2px 10px',
          fontSize: 11,
          fontWeight: 900,
          whiteSpace: 'nowrap',
          boxShadow: '0 3px 0 #3D2314',
        }}
      >
        {label}
      </div>
    </div>
  );
};
