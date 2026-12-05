// Subtle mobile haptic patterns mapped to Royal Darbar rituals

function safeVibrate(pattern) {
  try {
    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      navigator.vibrate(pattern);
    }
  } catch {
    // Ignore on unsupported browsers
  }
}

export const haptics = {
  /** Act 0: Tap Wax Seal / Open Curtains */
  sealBreak: () => safeVibrate([30, 50, 30]),
  /** Act II / III: Lighting the Sacred Diya */
  sacredDiya: () => safeVibrate([40]),
  /** Act II: Event Card Flip / Swipe */
  cardAction: () => safeVibrate([15]),
  /** Act I / IV: Flower Shower Celebration */
  flowerShower: () => safeVibrate([20, 40, 20, 40, 60]),
};
