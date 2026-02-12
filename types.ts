export enum FoamType {
  OpenCell = 'OPEN_CELL',
  ClosedCell = 'CLOSED_CELL'
}

export enum SectionType {
  Wall = 'WALL',
  Gable = 'GABLE',
  Roof = 'ROOF',
  Custom = 'CUSTOM'
}

export interface MaterialSettings {
  yield: number; // Board feet per set
  costPerSet: number; // Currency
}

export interface AppSettings {
  openCell: MaterialSettings;
  closedCell: MaterialSettings;
  currencySymbol: string;
}

export interface Project {
  id: string;
  name: string;
  customerName: string;
  createdAt: string;
  updatedAt: string;
  sections: SectionData[];
  settings: AppSettings;
}

export interface SectionData {
  id: string;
  name: string;
  type: SectionType;
  foamType: FoamType;
  length: number; 
  width: number; 
  height: number; 
  depth: number; 
  pitch: number; 
  isCorrugatedMetal: boolean;
  areaSqFt: number;
  volumeBdFt: number;
}

export interface PitchFactor {
  pitch: number;
  multiplier: number;
}