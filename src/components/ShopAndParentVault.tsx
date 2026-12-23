import React, { useState } from 'react';
import { X, ShieldCheck, Lock, Unlock, PlusCircle, KeyRound, CheckCircle2, RotateCcw, Mic, Square, Volume2 } from 'lucide-react';
import { SaveState, ShopPack } from '../types';
import { SHOP_PACKS } from '../data/catalog';
import { t } from '../i18n';
import { soundEngine } from '../audio/soundEngine';

interface ShopAndParentVaultProps {
  save: SaveState;
  initialParentMode?: boolean;
  onBuyPack: (pack: ShopPack) => void;
  onParentAddCredits: (amount: number) => void;
  onParentUnlockAll: () => void;
  onParentChangePassword: (newPwd: string) => void;
  onResetSave: () => void;
  onClose: () => void;
}

export const ShopAndParentVault: React.FC<ShopAndParentVaultProps> = ({
  save,
  initialParentMode = false,
  onBuyPack,
  onParentAddCredits,
  onParentUnlockAll,
  onParentChangePassword,
  onResetSave,
  onClose,
}) => {
  const lang = save.language;
  const [mode, setMode] = useState<'shop' | 'parent'>(initialParentMode ? 'parent' : 'shop');
  const [shopTab, setShopTab] = useState<'district' | 'furniture' | 'outfit' | 'pet'>('district');

  // Parent Vault Auth State
  const [unlocked, setUnlocked] = useState(false);
  const [passwordInput, setPasswordInput] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [statusMsg, setStatusMsg] = useState('');
  const [customAmount, setCustomAmount] = useState('1000');
  const [newPwd, setNewPwd] = useState('');
  const [confirmReset, setConfirmReset] = useState(false);
  const [recording, setRecording] = useState(false);
  const [hasVoice, setHasVoice] = useState(() => soundEngine.hasCustomVoice());
  const recorderRef = React.useRef<MediaRecorder | null>(null);

  const toggleRecordVoice = async () => {
    if (recording && recorderRef.current) {
      recorderRef.current.stop();
      setRecording(false);
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mr = new MediaRecorder(stream);
      const chunks: Blob[] = [];
      mr.ondataavailable = (e) => { if (e.data.size > 0) chunks.push(e.data); };
      mr.onstop = () => {
        stream.getTracks().forEach((tr) => tr.stop());
        const blob = new Blob(chunks, { type: 'audio/webm' });
        const reader = new FileReader();
        reader.onloadend = () => {
          if (typeof reader.result === 'string') {
            soundEngine.setCustomVoice(reader.result);
            setHasVoice(true);
            setStatusMsg('🎤 Rana voice saved! Tap Rana in any room to hear her!');
            soundEngine.voice('hi');
          }
        };
        reader.readAsDataURL(blob);
      };
      recorderRef.current = mr;
      mr.start();
      setRecording(true);
      setStatusMsg('🎙️ Recording... Let Rana say "Hi!" or laugh, then press Stop!');
    } catch {
      soundEngine.sfx('error');
      setStatusMsg('Microphone permission unavailable — built-in cute giggles are active!');
    }
  };

  const handleUnlockVault = (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordInput.trim().toUpperCase() === save.parentPassword.trim().toUpperCase()) {
      soundEngine.sfx('gift');
      setUnlocked(true);
      setErrorMsg('');
      setPasswordInput('');
    } else {
      soundEngine.sfx('error');
      setErrorMsg(t(lang, 'wrongPassword'));
    }
  };

  const handleAddCredits = (amt: number) => {
    if (!Number.isFinite(amt) || amt <= 0) return;
    soundEngine.sfx('coin');
    onParentAddCredits(Math.floor(amt));
    setStatusMsg(`⭐ +${Math.floor(amt).toLocaleString()} ${t(lang, 'creditsAdded')}`);
  };

  const filteredPacks = SHOP_PACKS.filter((p) => p.category === shopTab);

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 65,
        background: 'rgba(30, 27, 75, 0.62)',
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
          width: 'min(780px, 96vw)',
          maxHeight: '90vh',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          background: '#FFFDF5',
        }}
      >
        {/* Header */}
        <div
          style={{
            padding: '14px 18px',
            background: mode === 'parent' ? '#FCE7F3' : '#FEF08A',
            borderBottom: '4px solid #3D2314',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 10,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <button
              className="toca-btn"
              onClick={() => {
                soundEngine.sfx('boop');
                setMode('shop');
              }}
              style={{
                padding: '7px 14px',
                fontSize: 14,
                background: mode === 'shop' ? '#FB923C' : '#FFFFFF',
                color: mode === 'shop' ? '#FFFFFF' : '#3D2314',
              }}
            >
              🛍️ {t(lang, 'shop')}
            </button>
            <button
              className="toca-btn"
              onClick={() => {
                soundEngine.sfx('boop');
                setMode('parent');
              }}
              style={{
                padding: '7px 14px',
                fontSize: 14,
                background: mode === 'parent' ? '#EC4899' : '#FFFFFF',
                color: mode === 'parent' ? '#FFFFFF' : '#3D2314',
              }}
            >
              <ShieldCheck size={17} />
              <span>{t(lang, 'parentVault')}</span>
            </button>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div
              className="toca-badge"
              style={{ background: '#FFFFFF', padding: '6px 14px', fontSize: 16 }}
            >
              ⭐ {save.credits.toLocaleString()}
            </div>
            <button
              className="toca-btn"
              onClick={onClose}
              style={{ width: 38, height: 38, background: '#FECACA' }}
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Body */}
        <div style={{ flex: 1, overflowY: 'auto', padding: 18 }}>
          {mode === 'shop' ? (
            <>
              {/* Shop Category Tabs */}
              <div style={{ display: 'flex', gap: 8, marginBottom: 16, flexWrap: 'wrap' }}>
                {(
                  [
                    ['district', '🌍', t(lang, 'worldsTab')],
                    ['furniture', '🛋️', t(lang, 'furnitureTab')],
                    ['outfit', '👗', t(lang, 'outfitsTab')],
                    ['pet', '🦄', t(lang, 'petsTab')],
                  ] as const
                ).map(([k, ic, lb]) => (
                  <button
                    key={k}
                    className="toca-btn"
                    onClick={() => {
                      soundEngine.sfx('boop');
                      setShopTab(k);
                    }}
                    style={{
                      padding: '7px 14px',
                      fontSize: 13,
                      background: shopTab === k ? '#60A5FA' : '#FFFFFF',
                      color: shopTab === k ? '#FFFFFF' : '#3D2314',
                    }}
                  >
                    <span>{ic}</span>
                    <span>{lb}</span>
                  </button>
                ))}
              </div>

              {/* Packs Grid */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
                  gap: 14,
                }}
              >
                {filteredPacks.map((pack) => {
                  const isOwned = pack.districtId
                    ? save.unlockedDistricts.includes(pack.districtId)
                    : save.unlockedPacks.includes(pack.id);

                  return (
                    <div
                      key={pack.id}
                      style={{
                        borderRadius: 22,
                        border: '3.5px solid #3D2314',
                        background: `linear-gradient(180deg, #FFFFFF 0%, ${pack.color}33 100%)`,
                        padding: 16,
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                        gap: 10,
                        boxShadow: '0 5px 0 #3D2314',
                      }}
                    >
                      <div>
                        <div style={{ fontSize: 44, marginBottom: 6 }}>{pack.icon}</div>
                        <div style={{ fontWeight: 900, fontSize: 16 }}>
                          {lang === 'ku' ? pack.nameKu : pack.name}
                        </div>
                        <div style={{ fontSize: 12, opacity: 0.82, marginTop: 4, lineHeight: 1.4 }}>
                          {lang === 'ku' ? pack.descriptionKu : pack.description}
                        </div>
                      </div>

                      {isOwned ? (
                        <div
                          className="toca-badge"
                          style={{
                            background: '#BBF7D0',
                            padding: '8px 12px',
                            textAlign: 'center',
                            fontSize: 13,
                          }}
                        >
                          ✅ {t(lang, 'owned')}
                        </div>
                      ) : (
                        <button
                          className="toca-btn"
                          onClick={() => onBuyPack(pack)}
                          style={{
                            width: '100%',
                            padding: '9px 12px',
                            background: save.credits >= pack.cost ? '#4ADE80' : '#E5E7EB',
                            fontSize: 15,
                          }}
                        >
                          ⭐ {pack.cost} • {t(lang, 'unlock')}
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Friendly Parent Credits Banner */}
              <div
                style={{
                  marginTop: 18,
                  padding: 14,
                  borderRadius: 20,
                  border: '3px dashed #EC4899',
                  background: '#FDF2F8',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: 10,
                }}
              >
                <div style={{ fontSize: 13, fontWeight: 800 }}>
                  👨‍👧{' '}
                  {lang === 'ku'
                    ? 'باوان دەتوانن بە پاسۆردی تایبەت کرێدت زیاد بکەن (١٠٠٪ ئۆفلاین و بێ بەرامبەر)'
                    : 'Parents can add Credits offline using the Parent Password!'}
                </div>
                <button
                  className="toca-btn"
                  onClick={() => {
                    soundEngine.sfx('boop');
                    setMode('parent');
                  }}
                  style={{ padding: '8px 16px', background: '#F472B6', color: '#FFFFFF', fontSize: 13 }}
                >
                  <ShieldCheck size={16} />
                  {t(lang, 'addCredits')}
                </button>
              </div>
            </>
          ) : !unlocked ? (
            /* Parent Password Lock Screen */
            <form
              onSubmit={handleUnlockVault}
              style={{
                maxWidth: 420,
                margin: '16px auto',
                textAlign: 'center',
                display: 'flex',
                flexDirection: 'column',
                gap: 14,
              }}
            >
              <div
                style={{
                  width: 78,
                  height: 78,
                  margin: '0 auto',
                  borderRadius: '50%',
                  background: '#FBCFE8',
                  border: '4px solid #3D2314',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Lock size={36} />
              </div>
              <h3 style={{ margin: 0, fontSize: 22 }}>{t(lang, 'parentVault')}</h3>
              <p style={{ margin: 0, fontSize: 14, opacity: 0.85 }}>{t(lang, 'enterPassword')}</p>

              <input
                type="password"
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                placeholder="••••••••"
                autoFocus
                style={{
                  padding: '12px 18px',
                  borderRadius: 999,
                  border: '3.5px solid #3D2314',
                  fontSize: 18,
                  fontWeight: 800,
                  textAlign: 'center',
                  letterSpacing: 3,
                }}
              />

              {errorMsg && (
                <div style={{ color: '#DC2626', fontWeight: 800, fontSize: 13 }}>{errorMsg}</div>
              )}

              <button
                type="submit"
                className="toca-btn"
                style={{ padding: '12px 24px', background: '#4ADE80', fontSize: 16 }}
              >
                <Unlock size={18} />
                <span>{t(lang, 'unlockVault')}</span>
              </button>
            </form>
          ) : (
            /* Unlocked Parent Control Panel */
            <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              <div
                style={{
                  background: '#DCFCE7',
                  border: '3px solid #3D2314',
                  borderRadius: 20,
                  padding: 14,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                }}
              >
                <CheckCircle2 size={32} color="#16A34A" />
                <div>
                  <div style={{ fontWeight: 900, fontSize: 17 }}>{t(lang, 'parentWelcome')}</div>
                  <div style={{ fontSize: 13, opacity: 0.85 }}>{t(lang, 'parentSubtitle')}</div>
                </div>
              </div>

              {statusMsg && (
                <div
                  className="anim-pop-in"
                  style={{
                    background: '#FEF08A',
                    border: '3px solid #3D2314',
                    borderRadius: 16,
                    padding: '10px 16px',
                    fontWeight: 900,
                    textAlign: 'center',
                  }}
                >
                  {statusMsg}
                </div>
              )}

              {/* Quick Add Credits Buttons */}
              <div>
                <h4 style={{ margin: '0 0 10px', fontSize: 16 }}>⭐ {t(lang, 'addCredits')}</h4>
                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                  {[500, 2000, 5000, 10000].map((amt) => (
                    <button
                      key={amt}
                      className="toca-btn"
                      onClick={() => handleAddCredits(amt)}
                      style={{ padding: '10px 18px', background: '#FEF08A', fontSize: 16 }}
                    >
                      <PlusCircle size={18} />
                      <span>+{amt.toLocaleString()} ⭐</span>
                    </button>
                  ))}
                </div>

                {/* Custom Credit Input */}
                <div style={{ display: 'flex', gap: 8, marginTop: 12, flexWrap: 'wrap' }}>
                  <input
                    type="number"
                    min={1}
                    max={999999}
                    value={customAmount}
                    onChange={(e) => setCustomAmount(e.target.value)}
                    placeholder={t(lang, 'customAmount')}
                    style={{
                      flex: 1,
                      minWidth: 160,
                      padding: '10px 14px',
                      borderRadius: 999,
                      border: '3px solid #3D2314',
                      fontWeight: 800,
                      fontSize: 15,
                    }}
                  />
                  <button
                    className="toca-btn"
                    onClick={() => handleAddCredits(Number(customAmount))}
                    style={{ padding: '10px 22px', background: '#4ADE80', fontSize: 15 }}
                  >
                    ⭐ {t(lang, 'addBtn')}
                  </button>
                </div>
              </div>

              {/* One-Click Unlock Everything */}
              <div
                style={{
                  borderTop: '2px dashed rgba(61,35,20,0.2)',
                  paddingTop: 14,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: 10,
                }}
              >
                <button
                  className="toca-btn"
                  onClick={() => {
                    soundEngine.sfx('levelup');
                    onParentUnlockAll();
                    setStatusMsg(`🎉 ${t(lang, 'allUnlocked')}`);
                  }}
                  style={{ padding: '11px 22px', background: '#C084FC', color: '#FFF', fontSize: 15 }}
                >
                  🔓 {t(lang, 'unlockAll')}
                </button>

                <button
                  className="toca-btn"
                  onClick={() => {
                    if (!confirmReset) {
                      setConfirmReset(true);
                    } else {
                      onResetSave();
                      setConfirmReset(false);
                      onClose();
                    }
                  }}
                  style={{ padding: '10px 16px', background: '#FECACA', fontSize: 13 }}
                >
                  <RotateCcw size={15} />
                  <span>{confirmReset ? t(lang, 'confirmReset') : t(lang, 'resetProgress')}</span>
                </button>
              </div>

              {/* Optional Live Rana Voice Recorder */}
              <div style={{ borderTop: '2px dashed rgba(61,35,20,0.2)', paddingTop: 14 }}>
                <h4 style={{ margin: '0 0 8px', display: 'flex', alignItems: 'center', gap: 6 }}>
                  <Mic size={16} />
                  Rana's Voice & Giggles
                </h4>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
                  <button
                    className="toca-btn"
                    onClick={toggleRecordVoice}
                    style={{
                      padding: '8px 16px',
                      background: recording ? '#EF4444' : '#F472B6',
                      color: '#FFF',
                      fontSize: 13,
                    }}
                  >
                    {recording ? <Square size={15} /> : <Mic size={15} />}
                    <span>{recording ? 'Stop Recording' : "Record Rana's Real Voice"}</span>
                  </button>
                  <button
                    className="toca-btn"
                    onClick={() => soundEngine.voice('giggle')}
                    style={{ padding: '8px 14px', background: '#FEF08A', fontSize: 13 }}
                  >
                    <Volume2 size={15} />
                    <span>Test Voice</span>
                  </button>
                  {hasVoice && (
                    <button
                      className="toca-btn"
                      onClick={() => {
                        soundEngine.setCustomVoice(null);
                        setHasVoice(false);
                        setStatusMsg('Switched back to built-in cute giggles!');
                      }}
                      style={{ padding: '8px 12px', background: '#E5E7EB', fontSize: 12 }}
                    >
                      Use Default Giggles
                    </button>
                  )}
                </div>
              </div>

              {/* Change Parent Password */}
              <div style={{ borderTop: '2px dashed rgba(61,35,20,0.2)', paddingTop: 14 }}>
                <h4 style={{ margin: '0 0 8px', display: 'flex', alignItems: 'center', gap: 6 }}>
                  <KeyRound size={16} />
                  {t(lang, 'changePassword')}
                </h4>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  <input
                    type="text"
                    value={newPwd}
                    onChange={(e) => setNewPwd(e.target.value)}
                    placeholder={t(lang, 'newPassword')}
                    style={{
                      flex: 1,
                      minWidth: 160,
                      padding: '9px 14px',
                      borderRadius: 999,
                      border: '3px solid #3D2314',
                      fontWeight: 800,
                    }}
                  />
                  <button
                    className="toca-btn"
                    onClick={() => {
                      if (newPwd.trim().length >= 4) {
                        onParentChangePassword(newPwd.trim());
                        setNewPwd('');
                        soundEngine.sfx('gift');
                        setStatusMsg(`🔑 ${t(lang, 'passwordSaved')}`);
                      }
                    }}
                    style={{ padding: '9px 18px', background: '#BAE6FD', fontSize: 14 }}
                  >
                    {t(lang, 'savePassword')}
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
