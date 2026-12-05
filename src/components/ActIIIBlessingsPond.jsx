import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Flame, Send, X, Sparkles } from 'lucide-react';
import { INITIAL_BLESSINGS } from '../data/weddingData';
import { soundEngine } from '../utils/soundEngine';
import { haptics } from '../utils/haptics';

const STORAGE_KEY = 'royal_darbar_blessings_v1';

/**
 * Act III: The Guestbook & Virtual Shagun / Blessings Wall
 * - Serene night-sky Pichwai lotus pond canvas with floating brass diyas
 * - Tapping any floating diya opens that guest's blessing
 * - Submitting "Light & Send" spawns a newly lit floating diya in the pond
 */
export function ActIIIBlessingsPond({ onNextAct }) {
  const [blessings, setBlessings] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // ignore
    }
    return INITIAL_BLESSINGS;
  });

  const [selectedBlessing, setSelectedBlessing] = useState(null);
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [justLitId, setJustLitId] = useState(null);
  const canvasRef = useRef(null);
  const diyaPositionsRef = useRef([]);

  // Optional sync with Vercel/MongoDB API when deployed (skip on static Vite preview ports)
  useEffect(() => {
    const isStaticLocal =
      typeof window !== 'undefined' && ['4173', '5173'].includes(window.location.port);
    if (isStaticLocal) return;

    let active = true;
    fetch('/api/blessings')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data && Array.isArray(data.blessings) && data.blessings.length > 0) {
          setBlessings(data.blessings);
        }
      })
      .catch(() => {
        // Local mode uses INITIAL_BLESSINGS + localStorage seamlessly
      });
    return () => {
      active = false;
    };
  }, []);

  // Night-sky lotus pond & flickering floating diya canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let rafId;
    let time = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvas.clientWidth || canvas.parentElement?.clientWidth || 360;
      const h = canvas.clientHeight || canvas.parentElement?.clientHeight || 360;
      if (w <= 0 || h <= 0) return;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resize) : null;
    if (ro && canvas.parentElement) ro.observe(canvas.parentElement);
    window.addEventListener('resize', resize);

    const drawPond = () => {
      time += 0.028;
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (!w || !h) {
        rafId = requestAnimationFrame(drawPond);
        return;
      }
      ctx.clearRect(0, 0, w, h);

      // Night sky -> emerald Pichwai lotus pond gradient
      const bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#0C1429');
      bg.addColorStop(0.32, '#132736');
      bg.addColorStop(0.65, '#13352D');
      bg.addColorStop(1, '#0B231D');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      // Subtle stars in upper sky
      for (let i = 0; i < 24; i++) {
        const sx = ((i * 73) % 100) * (w / 100);
        const sy = ((i * 41) % 30) * (h / 100);
        const alpha = 0.25 + 0.35 * Math.sin(time * 1.4 + i);
        ctx.fillStyle = `rgba(246, 226, 156, ${Math.max(0.08, alpha)})`;
        ctx.beginPath();
        ctx.arc(sx, sy, i % 3 === 0 ? 1.4 : 0.9, 0, Math.PI * 2);
        ctx.fill();
      }

      // Moon reflection shimmer on water
      const moonGrad = ctx.createRadialGradient(w * 0.8, h * 0.16, 4, w * 0.8, h * 0.16, 52);
      moonGrad.addColorStop(0, 'rgba(250, 245, 235, 0.85)');
      moonGrad.addColorStop(0.35, 'rgba(246, 226, 156, 0.18)');
      moonGrad.addColorStop(1, 'rgba(246, 226, 156, 0)');
      ctx.fillStyle = moonGrad;
      ctx.beginPath();
      ctx.arc(w * 0.8, h * 0.16, 52, 0, Math.PI * 2);
      ctx.fill();

      // Pichwai Lotus pads on water
      const pads = [
        { x: 0.15, y: 0.48, r: 22 },
        { x: 0.84, y: 0.56, r: 24 },
        { x: 0.48, y: 0.78, r: 20 },
        { x: 0.2, y: 0.82, r: 16 },
      ];
      pads.forEach((pad, idx) => {
        const px = pad.x * w + Math.sin(time * 0.6 + idx) * 2;
        const py = pad.y * h;
        ctx.save();
        ctx.translate(px, py);
        ctx.scale(1, 0.45);
        ctx.beginPath();
        ctx.arc(0, 0, pad.r, 0.2, Math.PI * 1.9);
        ctx.lineTo(0, 0);
        ctx.closePath();
        ctx.fillStyle = 'rgba(30, 77, 59, 0.75)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(197, 155, 39, 0.28)';
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.restore();
      });

      // Draw floating Wish Diyas
      const positions = [];
      blessings.forEach((b, idx) => {
        const baseX = (b.x ?? (0.18 + ((idx * 0.23) % 0.68))) * w;
        const baseY = (b.y ?? (0.34 + ((idx * 0.17) % 0.48))) * h;
        const dx = baseX + Math.sin(time * 0.85 + idx * 1.7) * 6;
        const dy = baseY + Math.cos(time * 1.1 + idx * 1.3) * 3.5;

        positions.push({ id: b.id, x: dx, y: dy, blessing: b });

        const isHighlighted = selectedBlessing?.id === b.id || justLitId === b.id;

        // Water ripple rings
        const rippleR = 16 + ((time * 9 + idx * 6) % 14);
        const rippleAlpha = Math.max(0, 0.32 - (rippleR - 16) * 0.022);
        ctx.save();
        ctx.translate(dx, dy + 6);
        ctx.scale(1, 0.38);
        ctx.beginPath();
        ctx.arc(0, 0, rippleR, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(246, 226, 156, ${rippleAlpha})`;
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.restore();

        // Warm aura glow
        const aura = ctx.createRadialGradient(dx, dy - 6, 2, dx, dy - 6, isHighlighted ? 38 : 26);
        aura.addColorStop(0, 'rgba(255, 196, 86, 0.75)');
        aura.addColorStop(0.45, 'rgba(232, 122, 30, 0.28)');
        aura.addColorStop(1, 'rgba(232, 122, 30, 0)');
        ctx.fillStyle = aura;
        ctx.beginPath();
        ctx.arc(dx, dy - 6, isHighlighted ? 38 : 26, 0, Math.PI * 2);
        ctx.fill();

        // Brass Diya Bowl
        ctx.beginPath();
        ctx.moveTo(dx - 13, dy + 1);
        ctx.quadraticCurveTo(dx, dy + 11, dx + 13, dy + 1);
        ctx.quadraticCurveTo(dx, dy + 4, dx - 13, dy + 1);
        ctx.fillStyle = isHighlighted ? '#F6E29C' : '#C59B27';
        ctx.fill();
        ctx.strokeStyle = '#6D4B09';
        ctx.lineWidth = 1;
        ctx.stroke();

        // Procedural flickering flame
        const flicker = Math.sin(time * 9 + idx * 3.1) * 1.4;
        ctx.beginPath();
        ctx.moveTo(dx, dy - 14 - Math.abs(flicker));
        ctx.quadraticCurveTo(dx + 5.5, dy - 4, dx, dy + 1);
        ctx.quadraticCurveTo(dx - 5.5, dy - 4, dx, dy - 14 - Math.abs(flicker));
        const flameGrad = ctx.createLinearGradient(dx, dy - 15, dx, dy + 1);
        flameGrad.addColorStop(0, '#FFFBE0');
        flameGrad.addColorStop(0.5, '#FFB703');
        flameGrad.addColorStop(1, '#E87A1E');
        ctx.fillStyle = flameGrad;
        ctx.fill();
      });

      diyaPositionsRef.current = positions;
      rafId = requestAnimationFrame(drawPond);
    };

    rafId = requestAnimationFrame(drawPond);
    return () => {
      cancelAnimationFrame(rafId);
      if (ro) ro.disconnect();
      window.removeEventListener('resize', resize);
    };
  }, [blessings, selectedBlessing, justLitId]);

  const handleCanvasTap = (e) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const tapX = e.clientX - rect.left;
    const tapY = e.clientY - rect.top;

    let closest = null;
    let minDist = 36;
    for (const pos of diyaPositionsRef.current) {
      const dist = Math.hypot(pos.x - tapX, pos.y - tapY);
      if (dist < minDist) {
        minDist = dist;
        closest = pos.blessing;
      }
    }

    if (closest) {
      haptics.cardAction();
      soundEngine.playPaperRustle();
      setSelectedBlessing(closest);
    }
  };

  const handleLightWish = async (e) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedMsg = message.trim();
    if (!trimmedName || !trimmedMsg) return;

    // Pick a well-spaced water position away from existing diyas
    let bestPos = { x: 0.5, y: 0.5 };
    let bestMinDist = -1;
    for (let i = 0; i < 18; i++) {
      const cx = 0.16 + Math.random() * 0.68;
      const cy = 0.34 + Math.random() * 0.44;
      let nearest = Infinity;
      for (const existing of blessings) {
        const d = Math.hypot((existing.x ?? 0.5) - cx, (existing.y ?? 0.5) - cy);
        if (d < nearest) nearest = d;
      }
      if (nearest > bestMinDist) {
        bestMinDist = nearest;
        bestPos = { x: cx, y: cy };
      }
    }

    const newBlessing = {
      id: `diya-${Date.now()}`,
      name: trimmedName,
      message: trimmedMsg,
      x: bestPos.x,
      y: bestPos.y,
      createdAt: new Date().toISOString().slice(0, 10),
    };

    const updated = [newBlessing, ...blessings];
    setBlessings(updated);
    setSelectedBlessing(newBlessing);
    setJustLitId(newBlessing.id);
    setName('');
    setMessage('');

    soundEngine.playMatchAndHearth();
    haptics.sacredDiya();

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      const isStaticLocal =
        typeof window !== 'undefined' && ['4173', '5173'].includes(window.location.port);
      if (!isStaticLocal) {
        fetch('/api/blessings', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(newBlessing),
        }).catch(() => {});
      }
    } catch {
      // ignore storage quota errors
    }
  };

  return (
    <div className="h-full w-full flex flex-col justify-between overflow-hidden bg-[#0E1B24] text-[#FAF5EB]">
      {/* Header */}
      <div className="px-4 pt-3 pb-2 flex items-center justify-between shrink-0 bg-gradient-to-b from-[#09121A] to-transparent">
        <div>
          <p className="text-[10px] uppercase tracking-[0.26em] text-[#F6E29C] font-semibold">
            Act III • Pichwai Lotus Pond
          </p>
          <h2 className="font-display text-2xl font-semibold text-[#FAF5EB] leading-tight">
            Blessings &amp; Wish Diyas
          </h2>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-[#1E4D3B]/80 border border-[#C59B27]/45 text-[11px] font-semibold text-[#F6E29C] flex items-center gap-1">
          <Flame className="w-3.5 h-3.5 text-[#FFB703]" />
          {blessings.length} Lit
        </div>
      </div>

      {/* Interactive Lotus Pond Canvas */}
      <div className="relative flex-1 min-h-0 mx-3 rounded-2xl overflow-hidden border border-[#C59B27]/40 shadow-[inset_0_0_30px_rgba(0,0,0,0.65)]">
        <canvas
          ref={canvasRef}
          onClick={handleCanvasTap}
          className="w-full h-full cursor-pointer block"
        />

        <div className="pointer-events-none absolute top-2.5 left-3 right-3 flex justify-between items-center">
          <span className="px-2.5 py-1 rounded-full bg-black/45 backdrop-blur-sm text-[10px] text-[#FAF5EB]/85 border border-white/10">
            Tap any floating diya to read a blessing
          </span>
        </div>

        {/* Selected Blessing Popover */}
        <AnimatePresence>
          {selectedBlessing && (
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              className="absolute inset-x-3 bottom-3 rounded-2xl bg-[#FAF5EB]/95 text-[#2A140B] p-3.5 border border-[#C59B27] shadow-2xl"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#8E1616]">
                  <Sparkles className="w-3.5 h-3.5 text-[#E87A1E]" />
                  <span>{selectedBlessing.name}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedBlessing(null)}
                  aria-label="Close blessing"
                  className="p-1 rounded-full hover:bg-black/10 text-[#4A0404] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
              <p className="font-display italic text-[16px] leading-snug text-[#4A0404] mt-1">
                “{selectedBlessing.message}”
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Light a Wish Diya Form */}
      <form
        onSubmit={handleLightWish}
        className="shrink-0 m-3 p-3 rounded-2xl bg-[#FAF5EB] text-[#2A140B] border border-[#C59B27]/60 shadow-lg space-y-2"
      >
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#8E1616]">
            Light a Wish Diya
          </span>
          <button
            type="button"
            onClick={() => {
              haptics.cardAction();
              onNextAct();
            }}
            className="text-[11px] font-semibold text-[#1E4D3B] hover:underline cursor-pointer"
          >
            Entry Pass →
          </button>
        </div>

        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your Name (e.g. Ananya & Vikram)"
          maxLength={45}
          required
          className="w-full px-3 py-1.5 rounded-xl bg-white border border-[#C59B27]/45 text-xs focus:outline-none focus:border-[#8E1616]"
        />

        <div className="flex gap-2">
          <input
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Write a blessing for Sweety & Rattan..."
            maxLength={140}
            required
            className="flex-1 px-3 py-1.5 rounded-xl bg-white border border-[#C59B27]/45 text-xs focus:outline-none focus:border-[#8E1616]"
          />
          <button
            type="submit"
            className="shrink-0 flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-[#8E1616] to-[#4A0404] text-[#F6E29C] text-xs font-semibold shadow-sm active:scale-95 transition-transform cursor-pointer"
          >
            <Send className="w-3.5 h-3.5" />
            Light &amp; Send
          </button>
        </div>
      </form>
    </div>
  );
}
