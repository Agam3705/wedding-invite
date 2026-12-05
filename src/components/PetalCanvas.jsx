import React, { useEffect, useRef, useImperativeHandle, forwardRef } from 'react';

const PETAL_COLORS = [
  { fill: '#E87A1E', edge: '#FFB24A', kind: 'marigold' },
  { fill: '#F59E0B', edge: '#FDE047', kind: 'marigold' },
  { fill: '#B91C1C', edge: '#F87171', kind: 'rose' },
  { fill: '#8E1616', edge: '#E11D48', kind: 'rose' },
  { fill: '#D97706', edge: '#FBBF24', kind: 'marigold' },
];

/**
 * 60fps HTML5 Canvas particle engine for falling Genda Phool (marigold) & rose petals.
 * Petals respond to gravity, air flutter, and settle softly along the bottom border.
 */
export const PetalCanvas = forwardRef(function PetalCanvas({ ambient = true }, ref) {
  const canvasRef = useRef(null);
  const particlesRef = useRef([]);
  const settledRef = useRef([]);

  const spawnPetal = (x, y, burst = false) => {
    const palette = PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)];
    const angle = burst ? Math.random() * Math.PI * 2 : Math.PI * 0.5;
    const speed = burst ? 1.5 + Math.random() * 4.5 : 0.4 + Math.random() * 0.8;
    return {
      x,
      y,
      vx: burst ? Math.cos(angle) * speed : (Math.random() - 0.5) * 0.6,
      vy: burst ? Math.sin(angle) * speed - 1.8 : 0.6 + Math.random() * 1.1,
      size: 6 + Math.random() * 7,
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.09,
      swayPhase: Math.random() * Math.PI * 2,
      swayFreq: 0.025 + Math.random() * 0.03,
      opacity: 0.92,
      ...palette,
    };
  };

  useImperativeHandle(ref, () => ({
    burstAt(clientX, clientY, count = 18) {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;
      for (let i = 0; i < count; i++) {
        particlesRef.current.push(spawnPetal(x, y, true));
      }
      if (particlesRef.current.length > 260) {
        particlesRef.current.splice(0, particlesRef.current.length - 260);
      }
    },
    triggerShower(count = 55) {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const width = canvas.clientWidth;
      for (let i = 0; i < count; i++) {
        const x = Math.random() * width;
        const y = -10 - Math.random() * 140;
        const p = spawnPetal(x, y, false);
        p.vy = 1.4 + Math.random() * 2.1;
        particlesRef.current.push(p);
      }
    },
  }));

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let rafId;
    let ambientTimer = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvas.parentElement?.clientWidth || window.innerWidth;
      const h = canvas.parentElement?.clientHeight || window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const drawPetal = (p) => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.globalAlpha = p.opacity;

      ctx.beginPath();
      if (p.kind === 'marigold') {
        // Ruffled marigold petal
        ctx.moveTo(0, -p.size * 0.7);
        ctx.bezierCurveTo(p.size * 0.7, -p.size * 0.4, p.size * 0.8, p.size * 0.5, 0, p.size * 0.75);
        ctx.bezierCurveTo(-p.size * 0.8, p.size * 0.5, -p.size * 0.7, -p.size * 0.4, 0, -p.size * 0.7);
      } else {
        // Heart-tipped rose petal
        ctx.moveTo(0, p.size * 0.7);
        ctx.bezierCurveTo(p.size * 0.9, p.size * 0.2, p.size * 0.75, -p.size * 0.7, 0, -p.size * 0.45);
        ctx.bezierCurveTo(-p.size * 0.75, -p.size * 0.7, -p.size * 0.9, p.size * 0.2, 0, p.size * 0.7);
      }
      ctx.fillStyle = p.fill;
      ctx.fill();
      ctx.strokeStyle = p.edge;
      ctx.lineWidth = 0.7;
      ctx.stroke();
      ctx.restore();
    };

    const tick = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      ctx.clearRect(0, 0, w, h);

      // Gentle ambient petals
      ambientTimer += 1;
      if (ambient && ambientTimer % 48 === 0 && particlesRef.current.length < 40) {
        particlesRef.current.push(spawnPetal(Math.random() * w, -12, false));
      }

      // Draw settled petals along bottom border
      for (let i = settledRef.current.length - 1; i >= 0; i--) {
        const sp = settledRef.current[i];
        sp.life -= 1;
        if (sp.life < 60) sp.opacity = Math.max(0, sp.life / 60);
        drawPetal(sp);
        if (sp.life <= 0) settledRef.current.splice(i, 1);
      }

      // Update active falling petals
      for (let i = particlesRef.current.length - 1; i >= 0; i--) {
        const p = particlesRef.current[i];
        p.swayPhase += p.swayFreq;
        p.vx += Math.sin(p.swayPhase) * 0.04;
        p.vx *= 0.985;
        p.vy = Math.min(2.6, p.vy + 0.035);
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vRot;

        drawPetal(p);

        const settleY = h - 4 - (i % 6);
        if (p.y >= settleY) {
          settledRef.current.push({ ...p, y: settleY, life: 360 });
          if (settledRef.current.length > 75) settledRef.current.shift();
          particlesRef.current.splice(i, 1);
        } else if (p.x < -30 || p.x > w + 30) {
          particlesRef.current.splice(i, 1);
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [ambient]);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 w-full h-full z-10"
      aria-hidden="true"
    />
  );
});
