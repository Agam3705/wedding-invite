import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight } from 'lucide-react';
import { JharokhaArchFrame, ShubhVivahFlourish, SwastikGlyph, IncenseSmokeWisps } from './RoyalMotifs';
import { WEDDING_INFO } from '../data/weddingData';
import { soundEngine } from '../utils/soundEngine';
import { haptics } from '../utils/haptics';

function getTimeLeft() {
  const target = new Date(WEDDING_INFO.targetIso).getTime();
  const diff = Math.max(0, target - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

/**
 * Act I: The Jharokha Reveal & Couple Story
 * - Features the bespoke AI Bride & Groom doodle illustration inside the Jharokha arch
 * - "Sweety Singh weds Rattan Singh" + Ranchi, Jharkhand + live countdown timer
 * - Interactive "Bless with Petals" + Dhol/Nagade flower shower
 */
export function ActIJharokha({ tilt, onPetalBurst, onPetalShower, onNextAct }) {
  const [countdown, setCountdown] = useState(getTimeLeft);
  const [blessCount, setBlessCount] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setCountdown(getTimeLeft()), 1000);
    return () => clearInterval(id);
  }, []);

  const handleStageTap = (e) => {
    if (e.target.closest('button')) return;
    onPetalBurst(e.clientX, e.clientY);
    setBlessCount((c) => c + 1);
    haptics.cardAction();
  };

  const handleShowerClick = (e) => {
    e.stopPropagation();
    soundEngine.playFlowerShower();
    haptics.flowerShower();
    onPetalShower();
    setBlessCount((c) => c + 5);
  };

  const px = (tilt?.x || 0) * 6;
  const py = (tilt?.y || 0) * 6;

  return (
    <div
      onClick={handleStageTap}
      className="relative h-full w-full overflow-hidden px-5 py-3 flex flex-col items-center justify-between cursor-pointer"
    >
      {/* Parallax Jharokha Arch Backdrop */}
      <div
        className="absolute inset-2 pointer-events-none transition-transform duration-200 ease-out"
        style={{ transform: `translate3d(${px * 0.6}px, ${py * 0.6}px, 0)` }}
      >
        <JharokhaArchFrame className="w-full h-full" />
      </div>

      {/* Subtle Incense Wisps */}
      <IncenseSmokeWisps className="absolute -bottom-2 left-3 opacity-45" />
      <IncenseSmokeWisps className="absolute -bottom-2 right-3 opacity-45" />

      {/* Top Sacred Invocation + Bride & Groom Doodle Illustration */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, ease: 'easeOut' }}
        className="relative z-10 w-full flex flex-col items-center text-center pt-1"
        style={{ transform: `translate3d(${px * -0.35}px, ${py * -0.35}px, 0)` }}
      >
        <div className="flex items-center gap-1.5">
          <SwastikGlyph className="w-3 h-3" color="#8E1616" />
          <ShubhVivahFlourish className="w-36 h-8" color="#8E1616" />
          <SwastikGlyph className="w-3 h-3" color="#8E1616" />
        </div>

        {/* Bride & Groom Doodle Together */}
        <div className="relative w-44 h-44 mt-0.5 rounded-2xl overflow-hidden border border-[#C59B27]/55 shadow-[0_10px_28px_rgba(74,4,4,0.12)] bg-[#FAF5EB]">
          <img
            src="/illustrations/couple-darbar.jpg"
            alt="Sweety Singh weds Rattan Singh Couple Doodle"
            className="w-full h-full object-cover"
          />
        </div>

        <h2 className="font-display font-semibold text-[26px] leading-[1.06] text-[#4A0404] mt-1.5">
          Sweety Singh
          <span className="block italic text-[15px] font-medium text-[#C59B27] my-0.5">
            weds
          </span>
          Rattan Singh
        </h2>

        <div className="mt-2 flex flex-col items-center gap-1">
          <span className="px-3.5 py-1 rounded-full bg-[#1E4D3B] text-[#FAF5EB] border border-[#C59B27]/70 text-[11px] font-bold tracking-[0.15em] uppercase shadow-sm">
            {WEDDING_INFO.dateDisplay}
          </span>
          <span className="text-[11px] font-bold tracking-[0.22em] uppercase text-[#8E1616]">
            {WEDDING_INFO.city}
          </span>
        </div>
      </motion.div>

      {/* Couple Story & Countdown */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, delay: 0.15 }}
        className="relative z-10 w-full max-w-[330px] my-2 rounded-2xl border border-[#C59B27]/45 bg-[#FAF5EB]/90 backdrop-blur-sm px-3.5 py-2.5 shadow-[0_10px_24px_rgba(74,4,4,0.08)] text-center"
      >
        <p className="font-display italic text-[14.5px] leading-snug text-[#4A0404]">
          “Two hearts, timeless traditions—join our families in Ranchi for four days of dhol, marigold skies, and sacred vows.”
        </p>

        <div className="mt-2.5 pt-2.5 border-t border-[#C59B27]/30 grid grid-cols-4 gap-1.5">
          {[
            { label: 'Days', val: countdown.days },
            { label: 'Hrs', val: countdown.hours },
            { label: 'Mins', val: countdown.minutes },
            { label: 'Secs', val: countdown.seconds },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-xl bg-gradient-to-b from-[#4A0404] to-[#6E0E0E] py-1.5 px-1 text-[#FAF5EB] shadow-inner border border-[#C59B27]/40"
            >
              <div className="font-display font-bold text-lg leading-none text-[#F6E29C]">
                {String(item.val).padStart(2, '0')}
              </div>
              <div className="text-[8.5px] uppercase tracking-widest text-[#FAF5EB]/75 mt-0.5">
                {item.label}
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Interactive Bless with Petals + Next Act CTA */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay: 0.25 }}
        className="relative z-20 w-full flex flex-col items-center gap-2 pb-3"
      >
        <p className="text-[10.5px] text-[#4A0404]/85 font-medium px-2.5 py-0.5 rounded-full bg-[#FAF5EB]/85">
          Tap anywhere to bless with Genda Phool petals
          {blessCount > 0 && (
            <span className="ml-1.5 text-[#8E1616] font-semibold">• {blessCount} showered</span>
          )}
        </p>

        <div className="flex items-center gap-2.5 w-full max-w-[330px]">
          <button
            type="button"
            onClick={handleShowerClick}
            className="flex-1 flex items-center justify-center gap-1.5 rounded-xl py-2.5 px-3 bg-gradient-to-r from-[#E87A1E] to-[#C59B27] text-[#FAF5EB] text-xs font-semibold tracking-wide shadow-md active:scale-95 transition-transform cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5" />
            Dhol &amp; Petals
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              haptics.cardAction();
              soundEngine.playPaperRustle();
              onNextAct();
            }}
            className="flex-1 flex items-center justify-center gap-1.5 rounded-xl py-2.5 px-3 bg-[#4A0404] text-[#F6E29C] border border-[#C59B27]/60 text-xs font-semibold tracking-wide shadow-md active:scale-95 transition-transform cursor-pointer"
          >
            Ceremonies
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </motion.div>
    </div>
  );
}
