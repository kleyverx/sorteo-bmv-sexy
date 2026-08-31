export interface RaffleItem {
  id: number;
  value: number | string;
  isWinner: boolean;
  isDrawn: boolean;
  isEliminated: boolean;
}

export interface RaffleConfig {
  totalNumbers: number;
  startNumber: number;
  customList: string[];
  isCustomMode: boolean;
  title: string;
  subtitle: string;
  footerText: string;
  spinDuration: number;
  excludeDrawn: boolean;
  soundEnabled: boolean;
}

export interface WinnerRecord {
  id: string;
  item: RaffleItem;
  timestamp: string;
  order: number;
}

export type RaffleStatus = 'idle' | 'spinning' | 'revealing' | 'won';

