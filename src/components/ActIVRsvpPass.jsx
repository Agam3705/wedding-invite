import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Download, HeartHandshake } from 'lucide-react';
import { toPng } from 'html-to-image';
import { WEDDING_INFO } from '../data/weddingData';
import { ShubhVivahFlourish, SwastikGlyph } from './RoyalMotifs';
import { haptics } from '../utils/haptics';
import { soundEngine } from '../utils/soundEngine';

/**
 * Act IV: Direct General Royal Entry Pass (No Form, No QR Code, No Share Buttons)
 * - Admits guests to all 4 wedding celebrations
 * - Highlights that their presence is important & respectfully invited by the Singh Family:
 *   Shri Indrasan Singh & Smt. Parvati Singh
 */
export function ActIVRsvpPass({ onCelebration }) {
  const [isExporting, setIsExporting] = useState(false);
  const [exportStatus, setExportStatus] = useState('');
  const passRef = useRef(null);

  const handleDownloadPng = async () => {
    if (!passRef.current || isExporting) return;
    setIsExporting(true);
    setExportStatus('');
    try {
      soundEngine.playFlowerShower();
      haptics.flowerShower();
      if (onCelebration) onCelebration();

      const dataUrl = await toPng(passRef.current, {
        cacheBust: true,
        pixelRatio: 2.5,
        backgroundColor: '#4A0404',
      });
      const link = document.createElement('a');
      link.download = 'Royal-Darbar-All-Events-Entry-Pass.png';
      link.href = dataUrl;
      link.click();
      setExportStatus('Entry Pass saved to your device!');
    } catch {
      setExportStatus('Could not render PNG—try taking a screenshot.');
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="h-full w-full overflow-y-auto darbar-scroll px-4 py-3 flex flex-col justify-start gap-3.5">
      <div>
        <p className="text-[10px] uppercase tracking-[0.24em] text-[#8E1616] font-bold">
          Act IV • All-Events Hospitality
        </p>
        <h2 className="font-display text-2xl font-semibold text-[#4A0404] leading-tight">
          Royal Darbar Entry Pass
        </h2>
      </div>

      {/* Direct General All-Events Entry Pass (No Form, No QR, No Share Buttons) */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        ref={passRef}
        className="relative rounded-3xl overflow-hidden border-2 border-[#D4AF37] bg-gradient-to-br from-[#5E0909] via-[#4A0404] to-[#290202] text-[#FAF5EB] p-4 shadow-[0_18px_40px_rgba(74,4,4,0.45)]"
      >
        <div className="absolute inset-2 rounded-2xl border border-[#F6E29C]/35 pointer-events-none" />

        <div className="relative z-10 flex flex-col items-center text-center">
          <div className="flex items-center gap-2">
            <SwastikGlyph className="w-3.5 h-3.5" color="#F6E29C" />
            <ShubhVivahFlourish className="w-36 h-8" color="#F6E29C" />
            <SwastikGlyph className="w-3.5 h-3.5" color="#F6E29C" />
          </div>

          <span className="text-[9.5px] uppercase tracking-[0.26em] text-[#F6E29C]/90 font-semibold mt-0.5">
            General Royal Entry Pass • All Functions
          </span>

          <h3 className="font-display italic text-[26px] leading-tight text-[#F6E29C] mt-1.5">
            Sweety Singh <span className="text-base not-italic text-[#FAF5EB]/85">weds</span> Rattan Singh
          </h3>
          <p className="text-[10px] tracking-[0.18em] uppercase text-[#FAF5EB]/85 mt-0.5">
            29 Jan – 1 Feb 2027 • {WEDDING_INFO.city}
          </p>

          {/* Ticket Notched Divider */}
          <div className="w-full my-3 border-t border-dashed border-[#F6E29C]/40 relative">
            <span className="absolute -left-6 -top-2.5 w-5 h-5 rounded-full bg-[#FAF5EB]" />
            <span className="absolute -right-6 -top-2.5 w-5 h-5 rounded-full bg-[#FAF5EB]" />
          </div>

          {/* Respectful Family Invitation & Importance of Guest Presence */}
          <div className="w-full flex items-center justify-between gap-3 text-left px-1">
            <div className="flex-1 min-w-0">
              <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[9.5px] font-bold bg-[#F6E29C] text-[#4A0404]">
                <HeartHandshake className="w-3 h-3" />
                Admits You &amp; Family
              </div>
              <p className="font-display italic text-[14px] leading-snug text-[#FAF5EB] mt-1.5">
                “{WEDDING_INFO.hosts.note}”
              </p>
              <p className="mt-1.5 text-[10px] uppercase tracking-[0.14em] text-[#F6E29C]/85 font-semibold">
                Mehendi • Sangeet • Baraat &amp; Phere • Reception
              </p>
            </div>

            <div className="shrink-0 w-16 h-16 rounded-full overflow-hidden border-2 border-[#D4AF37] shadow-lg bg-[#4A0404]">
              <img
                src="/illustrations/ganesh-kalash.jpg"
                alt="Sacred Ganesh Kalash Crest"
                className="w-full h-full object-cover scale-110"
              />
            </div>
          </div>

          {/* Warm Respectful Hosts Footer */}
          <div className="w-full mt-3 pt-2.5 border-t border-[#F6E29C]/25 text-center">
            <p className="text-[9.5px] uppercase tracking-[0.2em] text-[#F6E29C]/80 font-semibold">
              Invited With Utmost Respect By
            </p>
            <p className="font-display text-lg font-bold text-[#FAF5EB] mt-0.5 leading-tight">
              {WEDDING_INFO.hosts.parents}
            </p>
            <p className="text-[10.5px] text-[#F6E29C]/90 font-medium mt-0.5">
              &amp; The Entire Singh Family
            </p>
          </div>
        </div>
      </motion.div>

      {/* Save Pass Button */}
      <div className="space-y-2 pb-1">
        {exportStatus && (
          <p className="text-center text-[11px] font-semibold text-[#1E4D3B]">{exportStatus}</p>
        )}
        <button
          type="button"
          onClick={handleDownloadPng}
          disabled={isExporting}
          className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-gradient-to-r from-[#8E1616] to-[#4A0404] text-[#F6E29C] border border-[#C59B27]/70 text-xs font-bold uppercase tracking-[0.14em] shadow-md active:scale-95 transition-transform cursor-pointer"
        >
          <Download className="w-4 h-4" />
          {isExporting ? 'Saving Entry Pass…' : 'Save General Entry Pass (PNG)'}
        </button>
      </div>
    </div>
  );
}
