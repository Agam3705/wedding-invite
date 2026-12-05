import React from 'react';
import { motion } from 'framer-motion';

/** Custom SVG Devanagari Calligraphic Flourish: शुभ विवाह */
export function ShubhVivahFlourish({ className = 'w-48 h-12', color = '#C59B27', text = '॥ शुभ विवाह ॥' }) {
  return (
    <svg viewBox="0 0 280 64" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Shubh Vivah">
      <path
        d="M16 34 C34 34, 42 20, 58 24 C66 26, 66 38, 56 40 C48 41, 44 33, 52 28"
        stroke={color}
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.85"
      />
      <path
        d="M264 34 C246 34, 238 20, 222 24 C214 26, 214 38, 224 40 C232 41, 236 33, 228 28"
        stroke={color}
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.85"
      />
      <circle cx="12" cy="34" r="2.2" fill={color} />
      <circle cx="268" cy="34" r="2.2" fill={color} />
      <path d="M74 12 Q140 2 206 12" stroke={color} strokeWidth="1" strokeDasharray="3 3" opacity="0.65" />
      <text
        x="140"
        y="40"
        textAnchor="middle"
        className="font-devanagari"
        fontSize="22"
        fontWeight="700"
        fill={color}
        letterSpacing="1.5"
      >
        {text}
      </text>
      <path d="M90 52 Q140 58 190 52" stroke={color} strokeWidth="1.1" opacity="0.6" />
      <polygon points="140,51 144,55 140,59 136,55" fill={color} opacity="0.85" />
    </svg>
  );
}

/** Crisp Gold Swastik SVG Icon */
export function SwastikGlyph({ className = 'w-4 h-4', color = '#C59B27' }) {
  return (
    <svg viewBox="0 0 32 32" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path
        d="M16 5 V27 M5 16 H27 M16 5 H24 M27 16 V24 M16 27 H8 M5 16 V8"
        stroke={color}
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="11" cy="11" r="1.4" fill={color} />
      <circle cx="21" cy="11" r="1.4" fill={color} />
      <circle cx="11" cy="21" r="1.4" fill={color} />
      <circle cx="21" cy="21" r="1.4" fill={color} />
    </svg>
  );
}

/** Marigold & Mango-Leaf Bandhanwar Toran for Act 0 Top Curtain Border */
export function MarigoldToran({ className = 'w-full h-9' }) {
  return (
    <svg viewBox="0 0 420 44" className={className} fill="none" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      {[0, 70, 140, 210, 280, 350].map((x) => (
        <g key={x} transform={`translate(${x}, 0)`}>
          <path d="M0 0 Q35 28 70 0" stroke="#C59B27" strokeWidth="1.5" fill="none" />
          {[14, 28, 42, 56].map((mx, i) => (
            <circle
              key={mx}
              cx={mx}
              cy={i === 1 || i === 2 ? 14 : 9}
              r={i === 1 || i === 2 ? 5.5 : 4.2}
              fill={i % 2 === 0 ? '#E87A1E' : '#F59E0B'}
              stroke="#F6E29C"
              strokeWidth="0.8"
            />
          ))}
          <circle cx="35" cy="20" r="3" fill="#8E1616" stroke="#F6E29C" strokeWidth="0.9" />
        </g>
      ))}
    </svg>
  );
}

/** Layered Rajasthani Scalloped Jharokha Arch Frame */
export function JharokhaArchFrame({ className = '' }) {
  return (
    <svg
      viewBox="0 0 380 560"
      className={`pointer-events-none select-none ${className}`}
      fill="none"
      preserveAspectRatio="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="jharokhaGold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F6E29C" />
          <stop offset="45%" stopColor="#C59B27" />
          <stop offset="100%" stopColor="#8A6414" />
        </linearGradient>
      </defs>
      <rect x="8" y="8" width="364" height="544" rx="14" stroke="url(#jharokhaGold)" strokeWidth="1.4" strokeOpacity="0.55" />
      <path
        d="M 28 548 L 28 175 C 28 152, 42 135, 58 128 C 56 108, 72 92, 92 92 C 96 70, 118 54, 140 60 C 150 38, 174 28, 190 22 C 206 28, 230 38, 240 60 C 262 54, 284 70, 288 92 C 308 92, 324 108, 322 128 C 338 135, 352 152, 352 175 L 352 548"
        stroke="url(#jharokhaGold)"
        strokeWidth="2.2"
        strokeOpacity="0.8"
      />
      <path
        d="M 38 542 L 38 178 C 38 145, 76 90, 190 38 C 304 90, 342 145, 342 178 L 342 542"
        stroke="url(#jharokhaGold)"
        strokeWidth="1"
        strokeDasharray="4 4"
        strokeOpacity="0.45"
      />
      <circle cx="28" cy="28" r="7" stroke="url(#jharokhaGold)" strokeWidth="1.2" strokeOpacity="0.65" />
      <circle cx="352" cy="28" r="7" stroke="url(#jharokhaGold)" strokeWidth="1.2" strokeOpacity="0.65" />
      <circle cx="190" cy="18" r="4" fill="#C59B27" fillOpacity="0.8" />
    </svg>
  );
}

/** Fixed Animated Henna Mandala Overlay (nested <g> so Framer Motion never overrides SVG rotation) */
export function HennaMandalaArt({ revealed }) {
  return (
    <svg viewBox="0 0 220 220" className="w-36 h-36 mx-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
      {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg, idx) => (
        <g key={deg} transform={`rotate(${deg} 110 110)`}>
          <motion.g
            initial={false}
            animate={{ opacity: revealed ? 1 : 0.28, scale: revealed ? 1 : 0.92 }}
            transition={{ duration: 0.45, delay: revealed ? idx * 0.025 : 0 }}
            style={{ transformOrigin: '110px 110px' }}
          >
            <path
              d="M110 110 C102 82, 104 54, 110 34 C116 54, 118 82, 110 110 Z"
              stroke="#8E1616"
              strokeWidth="1.4"
              fill={revealed ? 'rgba(232,122,30,0.2)' : 'transparent'}
            />
            <circle cx="110" cy="24" r="3" fill={revealed ? '#1E4D3B' : '#C59B27'} />
          </motion.g>
        </g>
      ))}
      <circle cx="110" cy="110" r="54" stroke="#1E4D3B" strokeWidth="1.5" strokeDasharray="4 4" opacity={revealed ? 0.9 : 0.35} />
      <circle cx="110" cy="110" r="18" fill="#8E1616" fillOpacity={revealed ? 0.92 : 0.45} stroke="#F6E29C" strokeWidth="1.5" />
      <text x="110" y="114" textAnchor="middle" fill="#FAF5EB" fontSize="11" fontWeight="700" fontFamily="Cormorant Garamond, serif">
        S♥R
      </text>
    </svg>
  );
}

/** Subtle drifting temple incense smoke wisps */
export function IncenseSmokeWisps({ className = '' }) {
  return (
    <div className={`pointer-events-none overflow-hidden ${className}`}>
      <svg viewBox="0 0 120 160" className="w-24 h-32 opacity-60" fill="none">
        <path
          d="M60 150 C45 120, 75 95, 55 65 C40 42, 68 22, 58 4"
          stroke="url(#smokeGrad)"
          strokeWidth="4"
          strokeLinecap="round"
          className="animate-smoke"
        />
        <path
          d="M72 152 C85 124, 54 102, 74 72 C88 50, 62 28, 72 10"
          stroke="url(#smokeGrad)"
          strokeWidth="3"
          strokeLinecap="round"
          className="animate-smoke"
          style={{ animationDelay: '2.1s' }}
        />
        <defs>
          <linearGradient id="smokeGrad" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" stopColor="#FAF5EB" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#FAF5EB" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}
