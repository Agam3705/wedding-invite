import React, { Suspense, lazy, useEffect, useRef, useState, useCallback } from 'react';
import { TheatreStageLayout } from './components/TheatreStageLayout';
import { Act0SealedGate } from './components/Act0SealedGate';
import { ActIJharokha } from './components/ActIJharokha';
import { PetalCanvas } from './components/PetalCanvas';
import { useRoyalShimmer } from './utils/deviceTilt';
import { soundEngine } from './utils/soundEngine';
import { haptics } from './utils/haptics';

const ActIICeremoniesDeck = lazy(() =>
  import('./components/ActIICeremoniesDeck').then((m) => ({ default: m.ActIICeremoniesDeck }))
);
const ActIIIBlessingsPond = lazy(() =>
  import('./components/ActIIIBlessingsPond').then((m) => ({ default: m.ActIIIBlessingsPond }))
);
const ActIVRsvpPass = lazy(() =>
  import('./components/ActIVRsvpPass').then((m) => ({ default: m.ActIVRsvpPass }))
);

function ActLoader() {
  return (
    <div className="h-full w-full flex flex-col items-center justify-center text-[#4A0404]">
      <div className="w-8 h-8 rounded-full border-2 border-[#C59B27] border-t-transparent animate-spin mb-2" />
      <span className="font-display italic text-sm text-[#8E1616]">Unveiling Royal Act…</span>
    </div>
  );
}

export default function App() {
  const [isGateOpen, setIsGateOpen] = useState(false);
  const [currentAct, setCurrentAct] = useState(1);
  const [isMuted, setIsMuted] = useState(false);

  const petalRef = useRef(null);
  const scrollContainerRef = useRef(null);
  const sectionRefs = useRef({});
  const { tilt, needsGyroPermission, requestGyroAccess, notifyScrollVelocity } = useRoyalShimmer();

  // Lock body scroll only while Act 0 curtain gate is closed; unlock on mobile so scrolling hides URL bar
  useEffect(() => {
    document.body.classList.toggle('gate-locked', !isGateOpen);
    return () => document.body.classList.remove('gate-locked');
  }, [isGateOpen]);

  const handleToggleMute = () => {
    soundEngine.init();
    const muted = soundEngine.toggleMute();
    setIsMuted(muted);
    haptics.cardAction();
  };

  const scrollToAct = useCallback((actId) => {
    const target = sectionRefs.current[actId];
    if (!target) return;
    haptics.cardAction();
    soundEngine.playPaperRustle();
    setCurrentAct(actId);
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  // Automatically sync bottom navigation tab on both mobile window scroll and desktop theatre scroll
  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!isGateOpen) return;

    const isDesktop = window.matchMedia('(min-width: 768px)').matches;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.5) {
            const actNum = Number(entry.target.getAttribute('data-act'));
            if (actNum) {
              setCurrentAct((prev) => (prev !== actNum ? actNum : prev));
            }
          }
        }
      },
      {
        root: isDesktop ? container : null,
        threshold: [0.5],
      }
    );

    [1, 2, 3, 4].forEach((id) => {
      const el = sectionRefs.current[id];
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [isGateOpen]);

  // Gold-foil shimmer response to scroll velocity (desktop inner scroll + mobile window scroll)
  useEffect(() => {
    const container = scrollContainerRef.current;
    let lastDesktopTop = container ? container.scrollTop : 0;
    let lastWindowY = window.scrollY;
    let lastTime = performance.now();

    const onDesktopScroll = () => {
      if (!container) return;
      const now = performance.now();
      const dt = Math.max(16, now - lastTime);
      const velocity = ((container.scrollTop - lastDesktopTop) / dt) * 16;
      lastDesktopTop = container.scrollTop;
      lastTime = now;
      notifyScrollVelocity(velocity);
    };

    const onWindowScroll = () => {
      const now = performance.now();
      const dt = Math.max(16, now - lastTime);
      const velocity = ((window.scrollY - lastWindowY) / dt) * 16;
      lastWindowY = window.scrollY;
      lastTime = now;
      notifyScrollVelocity(velocity);
    };

    if (container) container.addEventListener('scroll', onDesktopScroll, { passive: true });
    window.addEventListener('scroll', onWindowScroll, { passive: true });
    return () => {
      if (container) container.removeEventListener('scroll', onDesktopScroll);
      window.removeEventListener('scroll', onWindowScroll);
    };
  }, [notifyScrollVelocity]);

  const handlePetalBurst = (x, y) => {
    petalRef.current?.burstAt(x, y, 20);
  };

  const handlePetalShower = () => {
    petalRef.current?.triggerShower(65);
  };

  return (
    <TheatreStageLayout
      tilt={tilt}
      isGateOpen={isGateOpen}
      currentAct={currentAct}
      onSelectAct={scrollToAct}
      isMuted={isMuted}
      onToggleMute={handleToggleMute}
    >
      {/* Persistent 60fps Falling Petals Layer (fixed to viewport on mobile, absolute on desktop stage) */}
      {isGateOpen && (
        <div className="pointer-events-none fixed md:absolute inset-0 z-10 flex justify-center">
          <div className="relative w-full max-w-[430px] h-full">
            <PetalCanvas ref={petalRef} ambient={currentAct === 1} />
          </div>
        </div>
      )}

      {/* Vertical Scroll-Snap 4-Act Stage */}
      <div
        ref={scrollContainerRef}
        className="w-full md:h-full md:overflow-y-auto md:snap-y md:snap-mandatory scroll-smooth darbar-scroll"
      >
        <section
          ref={(el) => {
            sectionRefs.current[1] = el;
          }}
          data-act="1"
          className="h-[calc(100dvh-108px)] md:h-full w-full shrink-0 md:snap-start md:snap-always scroll-mt-12"
        >
          <ActIJharokha
            tilt={tilt}
            onPetalBurst={handlePetalBurst}
            onPetalShower={handlePetalShower}
            onNextAct={() => scrollToAct(2)}
          />
        </section>

        <section
          ref={(el) => {
            sectionRefs.current[2] = el;
          }}
          data-act="2"
          className="h-[calc(100dvh-108px)] md:h-full w-full shrink-0 md:snap-start md:snap-always scroll-mt-12"
        >
          <Suspense fallback={<ActLoader />}>
            <ActIICeremoniesDeck onNextAct={() => scrollToAct(3)} />
          </Suspense>
        </section>

        <section
          ref={(el) => {
            sectionRefs.current[3] = el;
          }}
          data-act="3"
          className="h-[calc(100dvh-108px)] md:h-full w-full shrink-0 md:snap-start md:snap-always scroll-mt-12"
        >
          <Suspense fallback={<ActLoader />}>
            <ActIIIBlessingsPond onNextAct={() => scrollToAct(4)} />
          </Suspense>
        </section>

        <section
          ref={(el) => {
            sectionRefs.current[4] = el;
          }}
          data-act="4"
          className="h-[calc(100dvh-108px)] md:h-full w-full shrink-0 md:snap-start md:snap-always scroll-mt-12"
        >
          <Suspense fallback={<ActLoader />}>
            <ActIVRsvpPass onCelebration={handlePetalShower} />
          </Suspense>
        </section>
      </div>

      {/* Act 0: The Sealed Royal Envelope (Pre-Entry Gate) */}
      {!isGateOpen && (
        <Act0SealedGate
          tilt={tilt}
          needsGyroPermission={needsGyroPermission}
          requestGyroAccess={requestGyroAccess}
          onOpened={() => {
            setIsGateOpen(true);
            setTimeout(() => handlePetalShower(), 200);
          }}
        />
      )}
    </TheatreStageLayout>
  );
}
