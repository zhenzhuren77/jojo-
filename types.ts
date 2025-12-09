export interface StandStats {
  power: string;
  speed: string;
  range: string;
  durability: string;
  precision: string;
  potential: string;
}

export interface StandData {
  name: string;
  abilityName: string;
  description: string;
  stats: StandStats;
}

export interface GenerationResult {
  imageUrl: string | null;
  standData: StandData | null;
}

export enum GenerationStatus {
  IDLE = 'IDLE',
  GENERATING = 'GENERATING',
  COMPLETE = 'COMPLETE',
  ERROR = 'ERROR',
}