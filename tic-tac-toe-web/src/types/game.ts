export type Player = 'X' | 'O' | null;

export type Difficulty = 'Easy' | 'Medium' | 'Hard';

export type GameMode = 'Single' | 'Multi';

export interface ScoreStats {
  wins: number;
  losses: number;
  draws: number;
}

export interface PvPStats {
  p1Wins: number;
  p2Wins: number;
  draws: number;
}

export interface GameState {
  board: Player[];
  isXNext: boolean;
  winner: Player | 'Draw';
  winningLine: number[] | null;
  singlePlayerScores: ScoreStats;
  multiPlayerScores: PvPStats;
  playerNames: {
    single: string;
    pvp1: string;
    pvp2: string;
  };
}
