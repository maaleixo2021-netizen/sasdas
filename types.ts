// types.ts

/**
 * Interface for a nature sound object.
 */
export interface NatureSound {
  name: string;
  src: string;
  icon: string; // Tailwind CSS class for an icon (e.g., 'fa-leaf')
}

/**
 * Represents the current phase of the breathing exercise.
 */
export enum BreathingPhase {
  IDLE = 'IDLE',
  INHALE = 'INHALE',
  HOLD = 'HOLD',
  EXHALE = 'EXHALE',
}
