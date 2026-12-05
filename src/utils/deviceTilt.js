import { useEffect, useState, useCallback } from 'react';

/**
 * Tracks device gyroscope (DeviceOrientationEvent), pointer tilt (desktop theatre),
 * and scroll velocity to drive CSS custom properties for gold foil shimmer & wax seal specular light.
 */
export function useRoyalShimmer() {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [needsGyroPermission, setNeedsGyroPermission] = useState(() => {
    return (
      typeof window !== 'undefined' &&
      typeof window.DeviceOrientationEvent !== 'undefined' &&
      typeof window.DeviceOrientationEvent.requestPermission === 'function'
    );
  });

  const applyShimmerVars = useCallback((nx, ny, vel = 0) => {
    const clampedX = Math.max(-1, Math.min(1, nx));
    const clampedY = Math.max(-1, Math.min(1, ny));
    setTilt({ x: clampedX, y: clampedY });

    const root = document.documentElement;
    const angle = 135 + clampedX * 38 + vel * 12;
    const shift = 50 + clampedX * 32 + clampedY * 14;
    root.style.setProperty('--foil-angle', `${angle.toFixed(1)}deg`);
    root.style.setProperty('--foil-shift', `${Math.max(10, Math.min(90, shift)).toFixed(1)}%`);
    root.style.setProperty('--tilt-x', clampedX.toFixed(3));
    root.style.setProperty('--tilt-y', clampedY.toFixed(3));
  }, []);

  const requestGyroAccess = useCallback(async () => {
    if (
      typeof window !== 'undefined' &&
      typeof window.DeviceOrientationEvent !== 'undefined' &&
      typeof window.DeviceOrientationEvent.requestPermission === 'function'
    ) {
      try {
        const res = await window.DeviceOrientationEvent.requestPermission();
        if (res === 'granted') {
          setNeedsGyroPermission(false);
          return true;
        }
      } catch {
        // Fallback to pointer/scroll
      }
    }
    return false;
  }, []);

  useEffect(() => {
    const handleOrientation = (e) => {
      if (e.gamma == null || e.beta == null) return;
      const nx = Math.max(-45, Math.min(45, e.gamma)) / 45;
      const ny = Math.max(-45, Math.min(45, e.beta - 35)) / 45;
      applyShimmerVars(nx, ny);
    };

    const handlePointer = (e) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      applyShimmerVars(nx * 0.85, ny * 0.85);
    };

    window.addEventListener('deviceorientation', handleOrientation, { passive: true });
    window.addEventListener('pointermove', handlePointer, { passive: true });

    return () => {
      window.removeEventListener('deviceorientation', handleOrientation);
      window.removeEventListener('pointermove', handlePointer);
    };
  }, [applyShimmerVars]);

  const notifyScrollVelocity = useCallback(
    (velocity) => {
      const clampedVel = Math.max(-2, Math.min(2, velocity / 600));
      applyShimmerVars(tilt.x, tilt.y, clampedVel);
    },
    [applyShimmerVars, tilt.x, tilt.y]
  );

  return { tilt, needsGyroPermission, requestGyroAccess, notifyScrollVelocity };
}
