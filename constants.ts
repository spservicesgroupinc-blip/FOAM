import { AppSettings, FoamType, PitchFactor } from './types';

export const DEFAULT_SETTINGS: AppSettings = {
  openCell: {
    yield: 16000, // Approx board feet per set (High yield open cell)
    costPerSet: 2500,
  },
  closedCell: {
    yield: 4500, // Approx board feet per set
    costPerSet: 3200,
  },
  currencySymbol: '$',
};

// Multipliers for roof pitch (slope factor)
// sqrt(1 + (pitch/12)^2)
export const PITCH_FACTORS: PitchFactor[] = [
  { pitch: 0, multiplier: 1.000 },
  { pitch: 1, multiplier: 1.003 },
  { pitch: 2, multiplier: 1.014 },
  { pitch: 3, multiplier: 1.031 },
  { pitch: 4, multiplier: 1.054 },
  { pitch: 5, multiplier: 1.083 },
  { pitch: 6, multiplier: 1.118 },
  { pitch: 7, multiplier: 1.158 },
  { pitch: 8, multiplier: 1.202 },
  { pitch: 9, multiplier: 1.250 },
  { pitch: 10, multiplier: 1.302 },
  { pitch: 11, multiplier: 1.357 },
  { pitch: 12, multiplier: 1.414 },
  { pitch: 14, multiplier: 1.537 },
  { pitch: 16, multiplier: 1.667 },
  { pitch: 18, multiplier: 1.803 },
];

export const CORRUGATED_FACTOR = 0.15; // 15% extra
