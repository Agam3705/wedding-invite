import React, { Suspense, lazy, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { TheatreStageLayout } from './components/TheatreStageLayout';
import { Act0SealedGate } from './components/Act0SealedGate';
import { ActIJharokha } from './components/ActIJharokha';
import { PetalCanvas } from './components/PetalCanvas';
import { useRoyalShimmer } from './utils/deviceTilt';
import { soundEngine } from './utils/soundEngine';
import { haptics } from './utils/haptics';

// Lazy-load Acts II–IV after Act 0 curtains open to keep initial load < 1.2 MB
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
  const { tilt, needsGyroPermission, requestGyroAccess } = useRoyalShimmer();

  const handleToggleMute = () => {
    soundEngine.init();
    const muted = soundEngine.toggleMute();
    setIsMuted(muted);
    haptics.cardAction();
  };

  const handleSelectAct = (actId) => {
    if (actId === currentAct) return;
    haptics.cardAction();
    soundEngine.playPaperRustle();
    setCurrentAct(actId);
  };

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
      onSelectAct={handleSelectAct}
      isMuted={isMuted}
      onToggleMute={handleToggleMute}
    >
      {/* Persistent 60fps Falling Petals Layer (visible once gate opens) */}
      {isGateOpen && <PetalCanvas ref={petalRef} ambient={currentAct === 1} />}

      {/* Act I–IV Theatrical Transitions */}
      <AnimatePresence mode="wait">
        {currentAct === 1 && (
          <motion.section
            key="act-1"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35 }}
            className="h-full w-full"
          >
            <ActIJharokha
              tilt={tilt}
              onPetalBurst={handlePetalBurst}
              onPetalShower={handlePetalShower}
              onNextAct={() => handleSelectAct(2)}
            />
          </motion.section>
        )}

        {currentAct === 2 && (
          <motion.section
            key="act-2"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="h-full w-full"
          >
            <Suspense fallback={<ActLoader />}>
              <ActIICeremoniesDeck onNextAct={() => handleSelectAct(3)} />
            </Suspense>
          </motion.section>
        )}

        {currentAct === 3 && (
          <motion.section
            key="act-3"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="h-full w-full"
          >
            <Suspense fallback={<ActLoader />}>
              <ActIIIBlessingsPond onNextAct={() => handleSelectAct(4)} />
            </Suspense>
          </motion.section>
        )}

        {currentAct === 4 && (
          <motion.section
            key="act-4"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="h-full w-full"
          >
            <Suspense fallback={<ActLoader />}>
              <ActIVRsvpPass onCelebration={handlePetalShower} />
            </Suspense>
          </motion.section>
        )}
      </AnimatePresence>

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
