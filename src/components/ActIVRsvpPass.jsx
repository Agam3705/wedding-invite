import React from 'react';
import { motion } from 'framer-motion';
import { HeartHandshake, Sparkles } from 'lucide-react';
import { WEDDING_INFO } from '../data/weddingData';
import { ShubhVivahFlourish, SwastikGlyph } from './RoyalMotifs';
import { haptics } from '../utils/haptics';
import { soundEngine } from '../utils/soundEngine';

/**
 * Act IV: Full-Screen General Royal Entry Pass
 * - Edge-to-edge full-height ceremonial pass for all 4 wedding celebrations
 * - No form, no PNG download button, no QR code, no share buttons
 * - Emphasizes that guest presence is cherished and respectfully invited by
 *   Shri Indrasan Singh & Smt. Parvati Singh & The Entire Singh Family
 */
export function ActIVRsvpPass({ onCelebration }) {
  const handleBlessTap = () => {
    soundEngine.playFlowerShower();
    haptics.flowerShower();
    if (onCelebration) onCelebration();
  };

  return (
    <div className="h-full w-full p-3 flex flex-col">
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.45 }}
        onClick={handleBlessTap}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') handleBlessTap();
        }}
        aria-label="Royal Darbar All-Events Entry Pass — Tap to shower petals"
        className="relative flex-1 w-full rounded-[28px] overflow-hidden border-2 border-[#D4AF37] bg-gradient-to-b from-[#640A0A] via-[#4A0404] to-[#260202] text-[#FAF5EB] px-5 py-5 flex flex-col items-center justify-between text-center shadow-[0_20px_50px_rgba(74,4,4,0.45)] cursor-pointer select-none"
      >
        {/* Ornate Inner Double Filigree Borders */}
        <div className="absolute inset-2.5 rounded-[22px] border border-[#F6E29C]/45 pointer-events-none" />
        <div className="absolute inset-4 rounded-[18px] border border-dashed border-[#C59B27]/30 pointer-events-none" />

        {/* Subtle Ambient Gold Radial Halo */}
        <div
          className="absolute inset-0 pointer-events-none opacity-45"
          style={{
            background:
              'radial-gradient(circle at 50% 34%, rgba(246, 226, 156, 0.22) 0%, transparent 62%)',
          }}
        />

        {/* Top Sacred Invocation & Medallion */}
        <div className="relative z-10 flex flex-col items-center">
          <div className="flex items-center gap-2 text-[#F6E29C]">
            <SwastikGlyph className="w-3.5 h-3.5" color="#F6E29C" />
            <span className="font-devanagari text-[11px] font-semibold tracking-wider">
              ॥ श्री गणेशाय नमः ॥
            </span>
            <SwastikGlyph className="w-3.5 h-3.5" color="#F6E29C" />
          </div>

          <ShubhVivahFlourish className="w-40 h-8 mt-0.5" color="#F6E29C" />

          <div className="mt-1.5 w-20 h-20 rounded-full overflow-hidden border-2 border-[#D4AF37] shadow-[0_0_24px_rgba(212,175,55,0.4)] bg-[#4A0404]">
            <img
              src="/illustrations/ganesh-kalash.jpg"
              alt="Sacred Ganesh Kalash Crest"
              className="w-full h-full object-cover scale-110"
            />
          </div>
        </div>

        {/* Center Royal Title & All-Events Hospitality */}
        <div className="relative z-10 w-full flex flex-col items-center my-1">
          <span className="px-3.5 py-1 rounded-full bg-[#F6E29C] text-[#4A0404] text-[10px] font-extrabold uppercase tracking-[0.2em] shadow-sm inline-flex items-center gap-1.5">
            <HeartHandshake className="w-3.5 h-3.5" />
            All-Events Entry Pass
          </span>

          <h2 className="font-display italic text-[32px] leading-[1.06] text-[#F6E29C] mt-2.5 drop-shadow">
            Sweety Singh
            <span className="block text-base not-italic text-[#FAF5EB]/85 my-0.5">weds</span>
            Rattan Singh
          </h2>

          <p className="mt-2 text-[11px] font-bold tracking-[0.18em] uppercase text-[#FAF5EB]/90">
            29 Jan – 1 Feb 2027
          </p>
          <p className="text-[10.5px] font-semibold tracking-[0.2em] uppercase text-[#F6E29C]/85 mt-0.5">
            {WEDDING_INFO.city}
          </p>
        </div>

        {/* Ticket Notches Divider */}
        <div className="relative z-10 w-full my-1 border-t border-dashed border-[#F6E29C]/40">
          <span className="absolute -left-7 -top-2.5 w-5 h-5 rounded-full bg-[#FAF5EB]" />
          <span className="absolute -right-7 -top-2.5 w-5 h-5 rounded-full bg-[#FAF5EB]" />
        </div>

        {/* Heartfelt Message + Functions Included + Respectful Hosts */}
        <div className="relative z-10 w-full flex flex-col items-center">
          <p className="font-display italic text-[16px] leading-snug text-[#FAF5EB] max-w-[290px]">
            “{WEDDING_INFO.hosts.note}”
          </p>

          <div className="mt-2.5 px-3 py-1.5 rounded-xl bg-black/25 border border-[#F6E29C]/25 text-[10px] font-semibold tracking-[0.14em] uppercase text-[#F6E29C]/90">
            Mehendi • Sangeet • Baraat &amp; Phere • Reception
          </div>

          <div className="w-full mt-3 pt-2.5 border-t border-[#F6E29C]/25">
            <p className="text-[9.5px] uppercase tracking-[0.22em] text-[#F6E29C]/80 font-semibold">
              Admits You &amp; Family • Invited With Utmost Respect By
            </p>
            <p className="font-display text-[20px] font-bold text-[#FAF5EB] mt-0.5 leading-tight">
              {WEDDING_INFO.hosts.parents}
            </p>
            <p className="text-[11px] text-[#F6E29C]/90 font-medium mt-0.5 flex items-center justify-center gap-1">
              <Sparkles className="w-3 h-3" />
              &amp; The Entire Singh Family
              <Sparkles className="w-3 h-3" />
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
