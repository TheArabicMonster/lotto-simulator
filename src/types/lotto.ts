export interface LottoNumber {
  value: number;
  isSpecial: boolean;
  isSelected: boolean;
  isWinning: boolean;
}

export interface LottoTicket {
  id: string;
  numbers: number[];
  specialNumber: number | null;
  date: Date;
  price: number;
}

export interface LottoResult {
  winningNumbers: number[];
  specialNumber: number;
  ticket: LottoTicket;
  matchedNumbers: number;
  matchedSpecial: boolean;
  prize: number;
  rank: string;
}

export type GameState = 'idle' | 'selecting' | 'drawing' | 'revealing' | 'finished';

export interface GameStats {
  totalSpent: number;
  totalWon: number;
  ticketsPlayed: number;
  bestWin: number;
}
