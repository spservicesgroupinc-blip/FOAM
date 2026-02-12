import { SectionData, SectionType, AppSettings, FoamType } from './types';
import { PITCH_FACTORS, CORRUGATED_FACTOR } from './constants';

export const calculateSection = (data: Partial<SectionData>): { area: number, volume: number } => {
  const { type, length = 0, width = 0, height = 0, pitch = 0, depth = 0, isCorrugatedMetal = false } = data;
  
  let area = 0;

  switch (type) {
    case SectionType.Wall:
      // Simple L x H
      area = length * height;
      break;
      
    case SectionType.Gable:
      // Area of triangle: 0.5 * base * height
      // But usually we know Width and Pitch.
      // Gable Height = (Pitch / 12) * (Width / 2)
      // Area = 0.5 * Width * ((Pitch/12) * (Width/2))
      // Area = (Pitch * Width^2) / 48
      // However, if user provides explicit height, use that.
      if (height > 0) {
        area = 0.5 * width * height;
      } else {
        area = (pitch * Math.pow(width, 2)) / 48;
      }
      break;
      
    case SectionType.Roof:
      // Flat Area = Length * Width
      // Actual Area = Flat Area * Pitch Multiplier
      const factor = PITCH_FACTORS.find(p => p.pitch === pitch)?.multiplier || 1.0;
      area = length * width * factor;
      break;
      
    case SectionType.Custom:
      area = length * width;
      break;
  }

  // Apply Metal Factor
  if (isCorrugatedMetal) {
    area = area * (1 + CORRUGATED_FACTOR);
  }

  // Calculate Volume (Board Feet)
  // Board Feet = Area (sq ft) * Depth (inches)
  const volume = area * depth;

  return { area, volume };
};

export const formatCurrency = (amount: number, symbol: string) => {
  return `${symbol}${amount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
};

export const formatNumber = (num: number) => {
  return num.toLocaleString('en-US', { maximumFractionDigits: 1 });
};

export const calculateTotals = (sections: SectionData[], settings: AppSettings) => {
  let totalOpenVolume = 0;
  let totalClosedVolume = 0;
  let totalArea = 0;

  sections.forEach(s => {
    totalArea += s.areaSqFt;
    if (s.foamType === FoamType.OpenCell) {
      totalOpenVolume += s.volumeBdFt;
    } else {
      totalClosedVolume += s.volumeBdFt;
    }
  });

  const openSets = totalOpenVolume / settings.openCell.yield;
  const closedSets = totalClosedVolume / settings.closedCell.yield;

  const openCost = openSets * settings.openCell.costPerSet;
  const closedCost = closedSets * settings.closedCell.costPerSet;

  return {
    totalArea,
    totalOpenVolume,
    totalClosedVolume,
    openSets,
    closedSets,
    totalCost: openCost + closedCost
  };
};
