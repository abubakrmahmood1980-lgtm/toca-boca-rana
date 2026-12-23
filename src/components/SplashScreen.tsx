import React, { useEffect, useState } from 'react';
import { Play, Volume2, VolumeX, Globe } from 'lucide-react';
import { Language } from '../types';
import { t } from '../i18n';
import { soundEngine } from '../audio/soundEngine';

interface SplashScreenProps {
  lang: Language;
  musicEnabled: boolean;
  onStart: () => void;
  onToggleLang: () => void;
  onToggleMusic: () => void;
}

const RANA_BADGE_FACES = [
  './photos/faces/rana_animated_face.webp',
  './photos/faces/rana_face_01.png',
  './photos/faces/rana_face_03.png',
  './photos/faces/rana_face_14.png',
];

export const SplashScreen: React.FC<SplashScreenProps> = ({
  lang,
  musicEnabled,
  onStart,
  onToggleLang,
  onToggleMusic,
}) => {
  const [faceIdx, setFaceIdx] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setFaceIdx((i) => (i + 1) % RANA_BADGE_FACES.length);
    }, 2800);
    return () => window.clearInterval(timer);
  }, []);

  const handlePlay = () => {
    soundEngine.unlockAudio();
    soundEngine.sfx('gift');
    soundEngine.playMusic('bop_city');
    onStart();
  };

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        overflow: 'hidden',
        background: 'linear-gradient(180deg, #63C8F8 0%, #9EE6FF 55%, #C8F7DC 80%, #5BD0E8 100%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {/* Animated Sun */}
      <div
        className="anim-float-slow"
        style={{
          position: 'absolute',
          top: '6%',
          left: '10%',
          width: 96,
          height: 96,
          borderRadius: '50%',
          background: '#FFE24B',
          border: '4px solid #3D2314',
          boxShadow: '0 0 40px rgba(255,226,75,0.85)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 38,
        }}
      >
        ☀️
      </div>

      {/* Animated Hot Air Balloon */}
      <div
        className="anim-float-gentle"
        style={{
          position: 'absolute',
          top: '8%',
          right: '13%',
          fontSize: 72,
          filter: 'drop-shadow(0 6px 0 rgba(61,35,20,0.22))',
        }}
      >
        🎈
      </div>

      {/* Floating Rainbow Arc */}
      <svg
        viewBox="0 0 600 220"
        style={{
          position: 'absolute',
          bottom: '22%',
          width: '72%',
          maxWidth: 740,
          opacity: 0.72,
          pointerEvents: 'none',
        }}
      >
        <path d="M40 220 A260 220 0 0 1 560 220" fill="none" stroke="#FF85B3" strokeWidth="22" />
        <path d="M62 220 A238 198 0 0 1 538 220" fill="none" stroke="#FB923C" strokeWidth="22" />
        <path d="M84 220 A216 176 0 0 1 516 220" fill="none" stroke="#FDE047" strokeWidth="22" />
        <path d="M106 220 A194 154 0 0 1 494 220" fill="none" stroke="#4ADE80" strokeWidth="22" />
        <path d="M128 220 A172 132 0 0 1 472 220" fill="none" stroke="#60A5FA" strokeWidth="22" />
      </svg>

      {/* Drifting Fluffy Clouds */}
      {[
        { top: '12%', dur: '28s', delay: '-4s', scale: 1.1 },
        { top: '24%', dur: '36s', delay: '-18s', scale: 0.85 },
        { top: '16%', dur: '32s', delay: '-10s', scale: 0.95 },
      ].map((c, idx) => (
        <div
          key={idx}
          style={{
            position: 'absolute',
            top: c.top,
            left: 0,
            animation: `cloudDrift ${c.dur} linear infinite`,
            animationDelay: c.delay,
            transform: `scale(${c.scale})`,
            opacity: 0.9,
            pointerEvents: 'none',
          }}
        >
          <div
            style={{
              width: 120,
              height: 48,
              background: '#FFFFFF',
              borderRadius: 999,
              border: '3px solid rgba(61,35,20,0.16)',
              position: 'relative',
            }}
          >
            <div style={{ width: 54, height: 54, background: '#FFFFFF', borderRadius: '50%', position: 'absolute', top: -22, left: 20 }} />
            <div style={{ width: 42, height: 42, background: '#FFFFFF', borderRadius: '50%', position: 'absolute', top: -15, left: 56 }} />
          </div>
        </div>
      ))}

      {/* Pastel Hills & Sparkling Water Bottom */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: '26%',
          background: '#6EE7B7',
          borderTop: '5px solid #3D2314',
          borderRadius: '55% 55% 0 0 / 35% 35% 0 0',
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'space-around',
          paddingBottom: 14,
          fontSize: 44,
        }}
      >
        <span>🏠</span>
        <span>🎡</span>
        <span>🏫</span>
        <span>🏰</span>
        <span>🌳</span>
      </div>

      {/* Top Corner Controls */}
      <div style={{ position: 'absolute', top: 18, right: 20, display: 'flex', gap: 10, zIndex: 20 }}>
        <button
          className="toca-btn"
          onClick={() => {
            soundEngine.unlockAudio();
            onToggleMusic();
          }}
          style={{ width: 48, height: 48, background: musicEnabled ? '#A7F3D0' : '#FECACA' }}
          title={t(lang, 'music')}
        >
          {musicEnabled ? <Volume2 size={22} /> : <VolumeX size={22} />}
        </button>
      </div>

      {/* Main Animated Logo + Real Smiling Rana Medallion */}
      <div
        style={{
          position: 'relative',
          zIndex: 10,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 16,
          padding: '0 20px',
          maxWidth: '94vw',
        }}
      >
        {/* Smiling Real Rana Animated Cameo Medallion */}
        <div
          className="anim-pulse-soft"
          style={{
            position: 'relative',
            width: 124,
            height: 124,
            borderRadius: '50%',
            background: '#FFFDF5',
            border: '5px solid #3D2314',
            boxShadow: '0 8px 0 #3D2314, 0 14px 28px rgba(61,35,20,0.28)',
            overflow: 'hidden',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <img
            src={RANA_BADGE_FACES[faceIdx]}
            alt="Rana"
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
          <div
            style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              background: 'rgba(255, 133, 179, 0.92)',
              color: '#3D2314',
              fontWeight: 900,
              fontSize: 13,
              textAlign: 'center',
              padding: '2px 0',
              borderTop: '2.5px solid #3D2314',
            }}
          >
            ⭐ RANA ⭐
          </div>
        </div>

        {/* Custom Animated Cartoon Toca Boca RANA Logo */}
        <img
          src="./art/logo-banner.png"
          alt="Toca Boca Rana"
          className="anim-float-gentle"
          style={{
            width: 'min(640px, 88vw)',
            maxHeight: '34vh',
            objectFit: 'contain',
            filter: 'drop-shadow(0 10px 14px rgba(61,35,20,0.24))',
          }}
        />

        {/* Giant Chunky Bouncy PLAY Button */}
        <button
          className="toca-btn anim-pulse-soft"
          onClick={handlePlay}
          style={{
            padding: '16px 52px',
            fontSize: 28,
            background: 'linear-gradient(180deg, #4ADE80 0%, #22C55E 100%)',
            color: '#FFFFFF',
            textShadow: '0 3px 0 #14532D',
            borderWidth: 5,
            marginTop: 4,
          }}
        >
          <Play size={32} fill="#FFFFFF" />
          <span>{t(lang, 'play')}</span>
        </button>

        <div
          style={{
            background: 'rgba(255,253,245,0.88)',
            border: '3px solid #3D2314',
            borderRadius: 999,
            padding: '5px 18px',
            fontWeight: 800,
            fontSize: 13,
          }}
        >
          {lang === 'ku'
            ? '✨ جیهانی یاری و خەیاڵی ڕانا — ١٠٠٪ ئۆفلاین ✨'
            : '✨ Rana’s Offline Interactive Play World ✨'}
        </div>
      </div>
    </div>
  );
};
