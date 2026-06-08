// ========================================
// Helper Utilities
// ========================================

/** Generate random array of given size with values between min and max */
export function generateRandomArray(size: number, min = 5, max = 100): number[] {
  return Array.from({ length: size }, () => 
    Math.floor(Math.random() * (max - min + 1)) + min
  );
}

/** Generate a sorted array */
export function generateSortedArray(size: number, min = 5, max = 100): number[] {
  const step = Math.floor((max - min) / size);
  return Array.from({ length: size }, (_, i) => min + i * step + Math.floor(Math.random() * Math.max(1, step / 2)));
}

/** Delay function for animations */
export function delay(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}

/** Get speed in ms from slider value (1-100) */
export function getSpeedMs(speed: number): number {
  // speed 1 = 1000ms (slow), speed 100 = 5ms (fast)
  return Math.max(5, 1000 - (speed * 10));
}

/** Play a tone (for sound effects) */
export function playTone(frequency: number, duration: number = 50, volume: number = 0.05): void {
  try {
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    oscillator.frequency.value = frequency;
    oscillator.type = 'sine';
    gainNode.gain.value = volume;
    gainNode.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + duration / 1000);
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + duration / 1000);
  } catch (e) {
    // Silently fail if audio context is not available
  }
}

/** Map a value to a frequency for sound */
export function valueToFrequency(value: number, min: number = 5, max: number = 100): number {
  const normalized = (value - min) / (max - min);
  return 200 + normalized * 800; // 200Hz to 1000Hz
}
