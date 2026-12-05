import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MapPin,
  CalendarPlus,
  RotateCw,
  Disc3,
  Play,
  Square,
  Flame,
  Drum,
  ChevronLeft,
  ChevronRight,
  ArrowLeft,
} from 'lucide-react';
import { CEREMONIES, downloadCeremonyIcs } from '../data/weddingData';
import { HennaMandalaArt } from './RoyalMotifs';
import { soundEngine } from '../utils/soundEngine';
import { haptics } from '../utils/haptics';

/**
 * Act II: The Interactive Ceremonies Deck
 * - 3D-tilting swipeable card stack + 4 single-row ceremony tabs
 * - Fixed 180° 3D flip with explicit pointer-events isolation on Front vs Back
 * - Rich AI illustrations for Mehendi, Baraat (Dhol & Nagade + Sacred Diya), and Reception Gala
 */
export function ActIICeremoniesDeck({ onNextAct }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  const [hennaRevealed, setHennaRevealed] = useState(false);
  const [vinylPlaying, setVinylPlaying] = useState(false);
  const [vinylProgress, setVinylProgress] = useState(0);
  const [agniLit, setAgniLit] = useState(false);
  const [agniCharge, setAgniCharge] = useState(0);

  const holdTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      soundEngine.stopSangeetAnthemPreview();
      if (holdTimerRef.current) clearInterval(holdTimerRef.current);
    };
  }, []);

  const selectCard = (nextIdx) => {
    const wrapped = (nextIdx + CEREMONIES.length) % CEREMONIES.length;
    if (wrapped === activeIndex) return;
    soundEngine.playPaperRustle();
    haptics.cardAction();
    if (vinylPlaying) {
      soundEngine.stopSangeetAnthemPreview();
      setVinylPlaying(false);
      setVinylProgress(0);
    }
    setIsFlipped(false);
    setActiveIndex(wrapped);
  };

  const handleFlip = (e) => {
    if (e) e.stopPropagation();
    soundEngine.playPaperRustle();
    haptics.cardAction();
    setIsFlipped((prev) => !prev);
  };

  const handleToggleVinyl = (e) => {
    e.stopPropagation();
    haptics.cardAction();
    if (vinylPlaying) {
      soundEngine.stopSangeetAnthemPreview();
      setVinylPlaying(false);
      setVinylProgress(0);
    } else {
      setVinylPlaying(true);
      soundEngine.playSangeetAnthemPreview(
        (p) => setVinylProgress(p),
        () => {
          setVinylPlaying(false);
          setVinylProgress(0);
        }
      );
    }
  };

  const handlePlayDholNagade = (e) => {
    e.stopPropagation();
    soundEngine.playDholNagade();
    haptics.flowerShower();
  };

  const startHoldAgni = (e) => {
    e.stopPropagation();
    if (agniLit) return;
    if (holdTimerRef.current) clearInterval(holdTimerRef.current);
    const start = Date.now();
    const duration = 900;
    holdTimerRef.current = setInterval(() => {
      const pct = Math.min(100, ((Date.now() - start) / duration) * 100);
      setAgniCharge(pct);
      if (pct >= 100) {
        clearInterval(holdTimerRef.current);
        holdTimerRef.current = null;
        setAgniLit(true);
        soundEngine.playMatchAndHearth();
        haptics.sacredDiya();
      }
    }, 25);
  };

  const stopHoldAgni = () => {
    if (holdTimerRef.current) {
      clearInterval(holdTimerRef.current);
      holdTimerRef.current = null;
    }
    if (!agniLit) setAgniCharge(0);
  };

  const active = CEREMONIES[activeIndex];

  return (
    <div className="h-full w-full flex flex-col justify-between px-4 py-3 overflow-hidden">
      {/* Header & Ceremony Tabs */}
      <div className="shrink-0">
        <div className="flex items-center justify-between mb-2">
          <div>
            <p className="text-[10px] uppercase tracking-[0.26em] text-[#8E1616] font-semibold">
              Act II • Four Royal Celebrations
            </p>
            <h2 className="font-display text-2xl font-semibold text-[#4A0404] leading-tight">
              Ceremonies Deck
            </h2>
          </div>
          <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-[#4A0404]/10 text-[#4A0404]">
            {activeIndex + 1} / {CEREMONIES.length}
          </span>
        </div>

        <div className="grid grid-cols-4 gap-1 pb-1">
          {CEREMONIES.map((c, idx) => {
            const isSel = idx === activeIndex;
            const shortLabel = c.tabLabel.split(' ')[0];
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => selectCard(idx)}
                className={`px-1.5 py-1.5 rounded-full text-[10.5px] font-semibold transition-all cursor-pointer border truncate text-center ${
                  isSel
                    ? 'bg-[#4A0404] text-[#F6E29C] border-[#C59B27] shadow-sm'
                    : 'bg-[#FAF5EB]/80 text-[#4A0404]/75 border-[#C59B27]/35 hover:border-[#C59B27]'
                }`}
              >
                {shortLabel}
              </button>
            );
          })}
        </div>
      </div>

      {/* 3D Swipeable Card Stack */}
      <div className="relative flex-1 min-h-0 my-2 flex items-center justify-center perspective-1200">
        <div
          className="absolute w-[90%] h-[92%] rounded-3xl border border-[#C59B27]/30 bg-[#E9DEC7] translate-y-3 scale-[0.94] opacity-65 pointer-events-none"
          aria-hidden="true"
        />
        <div
          className="absolute w-[94%] h-[95%] rounded-3xl border border-[#C59B27]/40 bg-[#F3E9D6] translate-y-1.5 scale-[0.97] opacity-85 pointer-events-none"
          aria-hidden="true"
        />

        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, x: 42, rotateZ: 2.5, scale: 0.96 }}
            animate={{ opacity: 1, x: 0, rotateZ: 0, scale: 1 }}
            exit={{ opacity: 0, x: -42, rotateZ: -2.5, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 260, damping: 24 }}
            drag={isFlipped ? false : 'x'}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.35}
            onDragEnd={(_, info) => {
              if (info.offset.x < -55) selectCard(activeIndex + 1);
              else if (info.offset.x > 55) selectCard(activeIndex - 1);
            }}
            className="relative w-full h-full max-h-[455px] preserve-3d cursor-grab active:cursor-grabbing touch-pan-y"
          >
            {/* 3D Flip Container */}
            <motion.div
              animate={{ rotateY: isFlipped ? 180 : 0 }}
              transition={{ type: 'spring', stiffness: 210, damping: 22 }}
              className="relative w-full h-full preserve-3d"
            >
              {/* CARD FRONT */}
              <div
                className={`absolute inset-0 backface-hidden rounded-3xl p-4 flex flex-col justify-between overflow-hidden shadow-[0_16px_38px_rgba(42,20,11,0.22)] border-2 ${
                  isFlipped ? 'pointer-events-none z-0' : 'pointer-events-auto z-10'
                }`}
                style={{
                  background: `linear-gradient(155deg, ${active.theme.bgFrom} 0%, ${active.theme.bgTo} 100%)`,
                  borderColor: active.theme.border,
                  color: active.theme.text,
                }}
              >
                <div
                  className="absolute inset-2.5 rounded-2xl border pointer-events-none opacity-30"
                  style={{ borderColor: active.theme.accent }}
                />

                {/* Top Badge & Title */}
                <div className="relative z-10">
                  <span
                    className="inline-block px-2.5 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-[0.2em] border"
                    style={{
                      borderColor: active.theme.accent,
                      color: active.theme.accent,
                      backgroundColor: 'rgba(0,0,0,0.06)',
                    }}
                  >
                    {active.theme.badge}
                  </span>
                  <h3 className="font-display text-2xl font-bold leading-tight mt-1">
                    {active.title}
                  </h3>
                  <p className="text-xs opacity-80 italic font-display text-[14px]">
                    {active.subtitle}
                  </p>
                </div>

                {/* Date & Time Banner */}
                <div
                  className="relative z-10 rounded-xl px-3 py-1.5 border flex items-center justify-between text-[11px] font-semibold mt-1"
                  style={{
                    borderColor: `${active.theme.accent}55`,
                    backgroundColor: 'rgba(255,255,255,0.08)',
                  }}
                >
                  <span>{active.date}</span>
                  <span style={{ color: active.theme.accent }}>{active.time}</span>
                </div>

                {/* Ceremony-Specific Grand Illustration & Interactive Prop */}
                <div className="relative z-10 flex-1 min-h-0 flex flex-col items-center justify-center my-1.5">
                  {active.interactiveType === 'henna' && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        haptics.cardAction();
                        soundEngine.playPaperRustle();
                        setHennaRevealed((v) => !v);
                      }}
                      className="relative flex flex-col items-center justify-center group cursor-pointer focus:outline-none w-full"
                    >
                      <div className="relative w-44 h-40 rounded-2xl overflow-hidden border border-[#C59B27]/60 shadow-md bg-[#FFF5E1]">
                        <img
                          src="/illustrations/mehendi-henna.jpg"
                          alt="Bridal Mehendi Henna Art"
                          className={`w-full h-full object-cover transition-all duration-500 ${
                            hennaRevealed ? 'scale-105 brightness-105 saturate-125' : ''
                          }`}
                        />
                        {hennaRevealed && (
                          <div className="absolute inset-0 bg-[#E87A1E]/10 flex items-center justify-center pointer-events-none">
                            <HennaMandalaArt revealed={hennaRevealed} />
                          </div>
                        )}
                      </div>
                      <span className="mt-1.5 px-3 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wider bg-[#1E4D3B] text-[#FAF5EB] shadow-sm">
                        {hennaRevealed ? 'Henna Art Illuminated ✨' : 'Tap to Reveal Henna Mandala'}
                      </span>
                    </button>
                  )}

                  {active.interactiveType === 'vinyl' && (
                    <div className="flex flex-col items-center gap-2.5">
                      <button
                        type="button"
                        onClick={handleToggleVinyl}
                        className="relative w-28 h-28 rounded-full flex items-center justify-center shadow-2xl cursor-pointer focus:outline-none"
                        aria-label="Play 10-second Sangeet Anthem Preview"
                      >
                        <svg viewBox="0 0 100 100" className="absolute -inset-2 w-[128px] h-[128px] -rotate-90 pointer-events-none">
                          <circle cx="50" cy="50" r="46" fill="none" stroke="rgba(226,186,83,0.2)" strokeWidth="3" />
                          <circle
                            cx="50"
                            cy="50"
                            r="46"
                            fill="none"
                            stroke="#E2BA53"
                            strokeWidth="3"
                            strokeDasharray={289}
                            strokeDashoffset={289 * (1 - vinylProgress)}
                          />
                        </svg>
                        <motion.div
                          animate={{ rotate: vinylPlaying ? 360 : 0 }}
                          transition={
                            vinylPlaying
                              ? { repeat: Infinity, duration: 2.2, ease: 'linear' }
                              : { duration: 0.3 }
                          }
                          className="w-24 h-24 rounded-full bg-gradient-to-br from-[#1B1B1E] via-[#09090B] to-[#27272A] border-2 border-[#E2BA53]/70 flex items-center justify-center relative"
                        >
                          <div className="w-16 h-16 rounded-full border border-white/10 flex items-center justify-center">
                            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#F6E29C] to-[#C59B27] flex items-center justify-center text-[#4A0404]">
                              {vinylPlaying ? <Square className="w-3.5 h-3.5 fill-current" /> : <Play className="w-4 h-4 fill-current ml-0.5" />}
                            </div>
                          </div>
                        </motion.div>
                      </button>
                      <span className="flex items-center gap-1.5 text-[11px] font-medium text-[#F6E29C]">
                        <Disc3 className="w-3.5 h-3.5" />
                        {vinylPlaying ? 'Playing 10s Wedding Anthem…' : 'Tap Vinyl for 10s Anthem Preview'}
                      </span>
                      <p className="text-[11px] opacity-80 text-center max-w-[260px] leading-snug">
                        {active.description}
                      </p>
                    </div>
                  )}

                  {active.interactiveType === 'agni' && (
                    <div className="flex flex-col items-center gap-2 w-full">
                      <div className="w-full max-w-[270px] h-32 rounded-2xl overflow-hidden border border-[#F6E29C]/55 shadow-lg">
                        <img
                          src="/illustrations/baraat-dhol.jpg"
                          alt="Royal Baraat with Elephant, Dhol and Nagade"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex items-center gap-2 w-full max-w-[290px]">
                        <button
                          type="button"
                          onClick={handlePlayDholNagade}
                          className="shrink-0 px-3 py-2 rounded-xl border border-[#F6E29C]/55 bg-[#8E1616] text-[#F6E29C] text-[10.5px] font-semibold flex items-center gap-1.5 shadow active:scale-95 transition-transform cursor-pointer"
                        >
                          <Drum className="w-3.5 h-3.5" />
                          Dhol &amp; Nagade
                        </button>
                        <button
                          type="button"
                          onPointerDown={startHoldAgni}
                          onPointerUp={stopHoldAgni}
                          onPointerLeave={stopHoldAgni}
                          onPointerCancel={stopHoldAgni}
                          className="flex-1 relative px-3 py-2 rounded-xl border border-[#F6E29C]/55 bg-[#2D0303]/80 flex items-center justify-center gap-1.5 overflow-hidden cursor-pointer select-none active:scale-95 transition-transform"
                        >
                          <div
                            className="absolute inset-y-0 left-0 bg-gradient-to-r from-[#E87A1E]/70 to-[#F6E29C]/45 transition-all duration-75"
                            style={{ width: `${agniLit ? 100 : agniCharge}%` }}
                          />
                          <Flame
                            className={`relative z-10 w-3.5 h-3.5 ${
                              agniLit ? 'text-[#FFB703] animate-flame fill-[#E87A1E]' : 'text-[#F6E29C]'
                            }`}
                          />
                          <span className="relative z-10 text-[10.5px] font-semibold text-[#F6E29C]">
                            {agniLit ? 'Sacred Agni Lit 🙏' : 'Hold: Light Diya'}
                          </span>
                        </button>
                      </div>
                    </div>
                  )}

                  {active.interactiveType === 'toast' && (
                    <div className="flex flex-col items-center text-center gap-2 w-full">
                      <div className="w-full max-w-[275px] h-36 rounded-2xl overflow-hidden border border-[#C59B27]/65 shadow-md bg-[#FAF5EB]">
                        <img
                          src="/illustrations/reception-gala.jpg"
                          alt="Grand Reception Celebration with Newlyweds and Family"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <p className="text-[11px] leading-snug opacity-90 max-w-[280px]">
                        {active.description}
                      </p>
                    </div>
                  )}
                </div>

                {/* Bottom Card Action */}
                <div className="relative z-10 flex items-center justify-between gap-2 pt-2 border-t border-current/15">
                  <p className="text-[11px] opacity-80 line-clamp-1 flex-1">
                    {active.venue}
                  </p>
                  <button
                    type="button"
                    onClick={handleFlip}
                    className="shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[11px] font-bold tracking-wide shadow-sm cursor-pointer active:scale-95 transition-transform"
                    style={{
                      backgroundColor: active.theme.accent,
                      color: active.interactiveType === 'vinyl' || active.interactiveType === 'agni' ? '#2A140B' : '#FAF5EB',
                    }}
                  >
                    <RotateCw className="w-3.5 h-3.5" />
                    Venue &amp; Dress Code
                  </button>
                </div>
              </div>

              {/* CARD BACK (180° 3D Flip — explicit pointer-events isolation so Rotate Back always works!) */}
              <div
                className={`absolute inset-0 backface-hidden rounded-3xl p-5 flex flex-col justify-between shadow-[0_16px_38px_rgba(42,20,11,0.22)] border-2 bg-[#FAF5EB] text-[#2A140B] ${
                  isFlipped ? 'pointer-events-auto z-20' : 'pointer-events-none z-0'
                }`}
                style={{
                  transform: 'rotateY(180deg)',
                  borderColor: '#C59B27',
                }}
              >
                <div>
                  <div className="flex items-center justify-between border-b border-[#C59B27]/30 pb-2.5">
                    <div className="min-w-0 pr-2">
                      <span className="text-[10px] uppercase tracking-[0.22em] text-[#8E1616] font-bold">
                        Royal Etiquette &amp; Venue
                      </span>
                      <h4 className="font-display text-xl font-bold text-[#4A0404] truncate">
                        {active.title}
                      </h4>
                    </div>
                    <button
                      type="button"
                      onClick={handleFlip}
                      className="shrink-0 flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-[#4A0404] text-[#F6E29C] text-[10.5px] font-semibold shadow-sm hover:bg-[#6D0D0D] active:scale-95 transition-transform cursor-pointer"
                      aria-label="Rotate back to ceremony card"
                    >
                      <RotateCw className="w-3.5 h-3.5" />
                      Back
                    </button>
                  </div>

                  {/* Dress Code & Swatches */}
                  <div className="mt-3">
                    <p className="text-[10px] uppercase tracking-[0.18em] font-bold text-[#1E4D3B]">
                      Attire &amp; Palette
                    </p>
                    <p className="text-xs text-[#2A140B]/85 mt-1 leading-relaxed">
                      {active.dressCode}
                    </p>
                    <div className="mt-2.5 grid grid-cols-4 gap-2">
                      {active.palette.map((sw) => (
                        <div key={sw.name} className="flex flex-col items-center gap-1">
                          <span
                            className="w-8 h-8 rounded-full border border-[#2A140B]/15 shadow-sm"
                            style={{ backgroundColor: sw.hex }}
                          />
                          <span className="text-[9px] font-medium text-[#2A140B]/75 text-center">
                            {sw.name}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Venue Address */}
                  <div className="mt-3.5 p-3 rounded-2xl bg-[#F4EBD9]/80 border border-[#C59B27]/35">
                    <div className="flex items-start gap-2">
                      <MapPin className="w-4 h-4 text-[#8E1616] shrink-0 mt-0.5" />
                      <div>
                        <p className="text-[10px] uppercase tracking-wider font-bold text-[#8E1616]">
                          Venue Address
                        </p>
                        <p className="text-xs font-medium text-[#2A140B] mt-0.5">
                          {active.venue}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Maps, Calendar & Return */}
                <div className="space-y-2 pt-2">
                  <div className="grid grid-cols-2 gap-2.5">
                    <a
                      href={active.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-[#4A0404] text-[#F6E29C] text-xs font-semibold shadow-sm active:scale-95 transition-transform"
                    >
                      <MapPin className="w-3.5 h-3.5" />
                      Google Maps
                    </a>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        haptics.cardAction();
                        downloadCeremonyIcs(active);
                      }}
                      className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-[#1E4D3B] text-[#FAF5EB] text-xs font-semibold shadow-sm active:scale-95 transition-transform cursor-pointer"
                    >
                      <CalendarPlus className="w-3.5 h-3.5" />
                      Add (.ics)
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={handleFlip}
                    className="w-full flex items-center justify-center gap-1.5 py-2 rounded-xl border border-[#C59B27]/50 bg-[#F4EBD9]/70 text-[#4A0404] text-xs font-semibold active:scale-95 transition-transform cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    Return to Ceremony Card
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom Swipe Controls & Next Act */}
      <div className="shrink-0 flex items-center justify-between gap-2 pt-1">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => selectCard(activeIndex - 1)}
            aria-label="Previous ceremony"
            className="p-2 rounded-full border border-[#C59B27]/45 bg-[#FAF5EB] text-[#4A0404] active:scale-90 transition-transform cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <span className="text-[11px] text-[#4A0404]/70 font-medium px-1">
            Swipe card
          </span>
          <button
            type="button"
            onClick={() => selectCard(activeIndex + 1)}
            aria-label="Next ceremony"
            className="p-2 rounded-full border border-[#C59B27]/45 bg-[#FAF5EB] text-[#4A0404] active:scale-90 transition-transform cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <button
          type="button"
          onClick={() => {
            haptics.cardAction();
            onNextAct();
          }}
          className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-[#8E1616] to-[#4A0404] text-[#F6E29C] text-xs font-semibold border border-[#C59B27]/50 shadow-sm cursor-pointer active:scale-95 transition-transform"
        >
          Wish Pond →
        </button>
      </div>
    </div>
  );
}
