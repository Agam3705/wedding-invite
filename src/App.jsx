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

  // Automatically sync bottom navigation tab as user scrolls between Acts I–IV
  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container || !isGateOpen) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.55) {
            const actNum = Number(entry.target.getAttribute('data-act'));
            if (actNum) {
              setCurrentAct((prev) => (prev !== actNum ? actNum : prev));
            }
          }
        }
      },
      {
        root: container,
        threshold: [0.55],
      }
    );

    [1, 2, 3, 4].forEach((id) => {
      const el = sectionRefs.current[id];
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [isGateOpen]);

  // Subtle gold-foil shimmer response to scroll velocity
  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;
    let lastTop = container.scrollTop;
    let lastTime = performance.now();

    const onScroll = () => {
      const now = performance.now();
      const dt = Math.max(16, now - lastTime);
      const velocity = ((container.scrollTop - lastTop) / dt) * 16;
      lastTop = container.scrollTop;
      lastTime = now;
      notifyScrollVelocity(velocity);
    };

    container.addEventListener('scroll', onScroll, { passive: true });
    return () => container.removeEventListener('scroll', onScroll);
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
      {/* Persistent 60fps Falling Petals Layer (visible once gate opens) */}
      {isGateOpen && <PetalCanvas ref={petalRef} ambient={currentAct === 1} />}

      {/* Vertical Scroll-Snap 4-Act Stage (scrolling automatically updates the active nav tab) */}
      <div
        ref={scrollContainerRef}
        className="h-full w-full overflow-y-auto snap-y snap-mandatory scroll-smooth darbar-scroll"
      >
        <section
          ref={(el) => {
            sectionRefs.current[1] = el;
          }}
          data-act="1"
          className="h-full w-full shrink-0 snap-start snap-always"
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
          className="h-full w-full shrink-0 snap-start snap-always"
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
          className="h-full w-full shrink-0 snap-start snap-always"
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
          className="h-full w-full shrink-0 snap-start snap-always"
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
