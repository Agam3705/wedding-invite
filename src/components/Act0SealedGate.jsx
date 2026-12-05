import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { MarigoldToran, ShubhVivahFlourish, SwastikGlyph } from './RoyalMotifs';
import { soundEngine } from '../utils/soundEngine';
import { haptics } from '../utils/haptics';

/**
 * Act 0: The Sealed Royal Envelope (Pre-Entry Gate)
 * - Heavy velvet Purdah curtains with Marigold Toran, swaying brass Ghantis & gold zari tassels
 * - Rich decorative rotating mandala halo & floating gold sparks around the S & R wax seal
 * - No clutter text pill — pure tactile luxury seal interaction
 */
export function Act0SealedGate({ tilt, needsGyroPermission, requestGyroAccess, onOpened }) {
  const [isOpening, setIsOpening] = useState(false);
  const gateRef = useRef(null);
  const leftCurtainRef = useRef(null);
  const rightCurtainRef = useRef(null);
  const leftSealRef = useRef(null);
  const rightSealRef = useRef(null);
  const promptRef = useRef(null);
  const haloRef = useRef(null);
  const crackLineRef = useRef(null);

  const handleUnveil = async () => {
    if (isOpening) return;
    setIsOpening(true);

    if (needsGyroPermission) {
      requestGyroAccess().catch(() => {});
    }

    soundEngine.init();
    soundEngine.playSealBreakAndCurtains();
    soundEngine.startBackgroundScore();
    haptics.sealBreak();

    const tl = gsap.timeline({
      onComplete: () => {
        onOpened();
      },
    });

    tl.to(promptRef.current, { opacity: 0, y: 10, duration: 0.28, ease: 'power2.out' }, 0)
      .to(haloRef.current, { opacity: 0, scale: 1.25, duration: 0.35, ease: 'power2.out' }, 0)
      .fromTo(
        crackLineRef.current,
        { opacity: 0, scaleY: 0.2 },
        { opacity: 1, scaleY: 1, duration: 0.16, ease: 'power4.out' },
        0.04
      )
      .to(
        leftSealRef.current,
        { x: -34, y: 10, rotation: -18, opacity: 0, duration: 0.65, ease: 'power3.inOut' },
        0.18
      )
      .to(
        rightSealRef.current,
        { x: 34, y: 10, rotation: 18, opacity: 0, duration: 0.65, ease: 'power3.inOut' },
        0.18
      )
      .to(crackLineRef.current, { opacity: 0, duration: 0.25 }, 0.35)
      .to(
        leftCurtainRef.current,
        { xPercent: -102, skewY: -1.5, duration: 1.35, ease: 'power3.inOut' },
        0.38
      )
      .to(
        rightCurtainRef.current,
        { xPercent: 102, skewY: 1.5, duration: 1.35, ease: 'power3.inOut' },
        0.38
      )
      .to(gateRef.current, { opacity: 0, duration: 0.35, ease: 'power1.out' }, 1.48);
  };

  const specX = 35 + (tilt?.x || 0) * 28;
  const specY = 28 + (tilt?.y || 0) * 24;

  return (
    <div
      ref={gateRef}
      className="absolute inset-0 z-50 flex items-center justify-center overflow-hidden select-none"
      role="dialog"
      aria-label="Royal Wedding Seal Gate"
    >
      {/* Left Velvet Purdah Curtain */}
      <div
        ref={leftCurtainRef}
        className="absolute inset-y-0 left-0 w-1/2 velvet-texture bg-[#4A0404] shadow-[14px_0_40px_rgba(0,0,0,0.75)]"
        style={{
          backgroundImage:
            'linear-gradient(90deg, #2A0202 0%, #5B0808 32%, #8E1616 62%, #4A0404 92%, #2B0202 100%)',
        }}
      >
        <div className="absolute inset-y-0 right-0 w-3 bg-gradient-to-b from-[#F6E29C] via-[#C59B27] to-[#8A6414] opacity-85" />
        <div className="absolute inset-y-4 right-4 w-[1px] border-r border-dashed border-[#F6E29C]/45" />
        <div className="absolute top-[58%] -right-1 flex flex-col items-center">
          <div className="w-4 h-4 rounded-full bg-gradient-to-br from-[#F6E29C] to-[#8A6414] shadow-md" />
          <div className="w-2.5 h-10 bg-gradient-to-b from-[#C59B27] to-[#7C590F] rounded-b-full opacity-90" />
        </div>
      </div>

      {/* Right Velvet Purdah Curtain */}
      <div
        ref={rightCurtainRef}
        className="absolute inset-y-0 right-0 w-1/2 velvet-texture bg-[#4A0404] shadow-[-14px_0_40px_rgba(0,0,0,0.75)]"
        style={{
          backgroundImage:
            'linear-gradient(270deg, #2A0202 0%, #5B0808 32%, #8E1616 62%, #4A0404 92%, #2B0202 100%)',
        }}
      >
        <div className="absolute inset-y-0 left-0 w-3 bg-gradient-to-b from-[#F6E29C] via-[#C59B27] to-[#8A6414] opacity-85" />
        <div className="absolute inset-y-4 left-4 w-[1px] border-l border-dashed border-[#F6E29C]/45" />
        <div className="absolute top-[58%] -left-1 flex flex-col items-center">
          <div className="w-4 h-4 rounded-full bg-gradient-to-br from-[#F6E29C] to-[#8A6414] shadow-md" />
          <div className="w-2.5 h-10 bg-gradient-to-b from-[#C59B27] to-[#7C590F] rounded-b-full opacity-90" />
        </div>
      </div>

      {/* Top Marigold Toran Garland & Swaying Brass Temple Bells */}
      <div className="absolute top-0 inset-x-0 z-10 pointer-events-none">
        <MarigoldToran className="w-full h-10" />
        <SwayingBell className="absolute left-6 top-5" delay={0} />
        <SwayingBell className="absolute right-6 top-5" delay={0.9} />
      </div>

      {/* Center Content Overlay */}
      <div className="relative z-10 flex flex-col items-center justify-center px-6 text-center pt-safe pb-safe">
        <div ref={promptRef} className="mb-5 flex flex-col items-center">
          {/* Sacred Ganesh, Swastik & Mangal Kalash Emblem */}
          <motion.div
            animate={{ boxShadow: ['0 0 18px rgba(246,226,156,0.25)', '0 0 32px rgba(246,226,156,0.55)', '0 0 18px rgba(246,226,156,0.25)'] }}
            transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
            className="w-20 h-20 rounded-full overflow-hidden border-2 border-[#C59B27]/85 mb-2 bg-[#4A0404]"
          >
            <img
              src="/illustrations/ganesh-kalash.jpg"
              alt="Shree Ganesh, Swastik & Mangal Kalash"
              className="w-full h-full object-cover scale-110"
            />
          </motion.div>

          <div className="flex items-center gap-2 text-[#F6E29C]/95 mb-0.5">
            <SwastikGlyph className="w-3.5 h-3.5" color="#F6E29C" />
            <span className="font-devanagari text-xs tracking-wider font-semibold">
              ॥ श्री गणेशाय नमः ॥
            </span>
            <SwastikGlyph className="w-3.5 h-3.5" color="#F6E29C" />
          </div>

          <ShubhVivahFlourish className="w-44 h-9" color="#F6E29C" />
          <p className="text-[10px] uppercase tracking-[0.35em] text-[#F6E29C]/85 font-semibold">
            The Royal Darbar
          </p>
          <h1 className="font-display italic text-[28px] sm:text-3xl text-[#FAF5EB] mt-1 tracking-tight drop-shadow leading-tight">
            Sweety Singh <span className="text-xl text-[#F6E29C] not-italic">weds</span> Rattan Singh
          </h1>
        </div>

        {/* Interactive 3D Wax Seal with Decorative Mandala Orbit & Sparks */}
        <div className="relative flex items-center justify-center w-60 h-60">
          <div ref={haloRef} className="absolute inset-0 flex items-center justify-center pointer-events-none">
            {/* Ambient radial glow */}
            <motion.div
              animate={{ scale: [0.95, 1.08, 0.95], opacity: [0.35, 0.65, 0.35] }}
              transition={{ repeat: Infinity, duration: 3.4, ease: 'easeInOut' }}
              className="absolute w-52 h-52 rounded-full bg-[radial-gradient(circle,rgba(246,226,156,0.38)_0%,rgba(197,155,39,0.08)_55%,transparent_75%)]"
            />

            {/* Outer slowly rotating scalloped lotus mandala ring */}
            <motion.svg
              viewBox="0 0 240 240"
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 36, ease: 'linear' }}
              className="absolute w-60 h-60 opacity-75"
              fill="none"
            >
              <circle cx="120" cy="120" r="108" stroke="#F6E29C" strokeOpacity="0.35" strokeWidth="1" strokeDasharray="3 6" />
              {Array.from({ length: 16 }).map((_, idx) => (
                <g key={idx} transform={`rotate(${idx * 22.5} 120 120)`}>
                  <path
                    d="M120 8 C124 16, 124 22, 120 26 C116 22, 116 16, 120 8 Z"
                    fill="#F6E29C"
                    fillOpacity="0.6"
                  />
                  <circle cx="120" cy="31" r="1.5" fill="#E87A1E" />
                </g>
              ))}
            </motion.svg>

            {/* Counter-rotating inner filigree ring */}
            <motion.svg
              viewBox="0 0 200 200"
              animate={{ rotate: -360 }}
              transition={{ repeat: Infinity, duration: 24, ease: 'linear' }}
              className="absolute w-48 h-48 opacity-85"
              fill="none"
            >
              <circle cx="100" cy="100" r="92" stroke="#D4AF37" strokeOpacity="0.55" strokeWidth="1.2" strokeDasharray="6 4" />
              {[0, 90, 180, 270].map((deg) => (
                <polygon
                  key={deg}
                  points="100,4 104,10 100,16 96,10"
                  fill="#FFF1B8"
                  transform={`rotate(${deg} 100 100)`}
                />
              ))}
            </motion.svg>
          </div>

          <motion.button
            type="button"
            onClick={handleUnveil}
            disabled={isOpening}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            animate={isOpening ? {} : { scale: [1, 1.028, 1] }}
            transition={{ repeat: Infinity, duration: 2.8, ease: 'easeInOut' }}
            aria-label="Open Royal Wedding Invitation"
            className="group relative w-40 h-40 flex items-center justify-center focus:outline-none cursor-pointer drop-shadow-[0_18px_36px_rgba(0,0,0,0.8)]"
          >
            <svg
              ref={crackLineRef}
              viewBox="0 0 20 140"
              className="absolute h-32 w-5 z-20 opacity-0 pointer-events-none"
            >
              <path
                d="M10 0 L6 32 L14 62 L7 94 L12 120 L10 140"
                stroke="#FFF4CC"
                strokeWidth="2.5"
                fill="none"
              />
            </svg>

            <div
              ref={leftSealRef}
              className="absolute inset-2 rounded-full pointer-events-none"
              style={{ clipPath: 'inset(0 50% 0 0)' }}
            >
              <WaxSealFace specX={specX} specY={specY} />
            </div>

            <div
              ref={rightSealRef}
              className="absolute inset-2 rounded-full pointer-events-none"
              style={{ clipPath: 'inset(0 0 0 50%)' }}
            >
              <WaxSealFace specX={specX} specY={specY} />
            </div>
          </motion.button>
        </div>

        {/* Minimal Ornamental Footer Flourish (no "Tap Seal" text pill) */}
        <div
          className="mt-4 flex items-center gap-2 transition-opacity duration-300"
          style={{ opacity: isOpening ? 0 : 0.85 }}
        >
          <span className="w-8 h-[1px] bg-gradient-to-r from-transparent to-[#F6E29C]" />
          <span className="font-display italic text-sm text-[#F6E29C] tracking-wide">
            31 January 2027 • Ranchi
          </span>
          <span className="w-8 h-[1px] bg-gradient-to-l from-transparent to-[#F6E29C]" />
        </div>
      </div>
    </div>
  );
}

function SwayingBell({ className = '', delay = 0 }) {
  return (
    <motion.div
      animate={{ rotate: [-5, 5, -5] }}
      transition={{ repeat: Infinity, duration: 3.6, delay, ease: 'easeInOut' }}
      style={{ transformOrigin: 'top center' }}
      className={className}
    >
      <svg width="22" height="44" viewBox="0 0 24 48" fill="none">
        <line x1="12" y1="0" x2="12" y2="18" stroke="#F6E29C" strokeWidth="1.4" />
        <path d="M12 18 C7 18, 5 26, 3 34 L21 34 C19 26, 17 18, 12 18 Z" fill="#C59B27" stroke="#F6E29C" strokeWidth="1" />
        <circle cx="12" cy="36" r="2.2" fill="#FFF1B8" />
      </svg>
    </motion.div>
  );
}

function WaxSealFace({ specX, specY }) {
  return (
    <div
      className="w-full h-full rounded-full flex flex-col items-center justify-center relative border-[5px] border-[#D4AF37]"
      style={{
        background: `radial-gradient(circle at ${specX}% ${specY}%, #FFF1B8 0%, #C8362B 14%, #8E1616 48%, #4A0404 92%)`,
      }}
    >
      <div className="absolute inset-2.5 rounded-full border border-dashed border-[#F6E29C]/65" />
      <div className="absolute inset-4 rounded-full border border-[#F6E29C]/30 shadow-inner" />

      <span className="font-display italic font-bold text-3xl text-[#F7E39B] drop-shadow-[0_2px_4px_rgba(0,0,0,0.75)] tracking-tight leading-none">
        S &amp; R
      </span>
      <span className="mt-1.5 text-[10px] font-semibold tracking-[0.24em] text-[#F6E29C]/90">
        31.01.2027
      </span>
    </div>
  );
}
