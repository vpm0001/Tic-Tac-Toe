import { Player } from '../types/game';

const WIN_LINES = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // Cols
  [0, 4, 8], [2, 4, 6]             // Diagonals
];

export function checkWinner(board: Player[]): { winner: Player | 'Draw'; line: number[] | null } {
  for (const line of WIN_LINES) {
    const [a, b, c] = line;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { winner: board[a], line };
    }
  }

  if (board.every(cell => cell !== null)) {
    return { winner: 'Draw', line: null };
  }

  return { winner: null, line: null };
}

export function minimax(
  board: Player[],
  depth: number,
  isMaximizing: boolean,
  aiSymbol: 'X' | 'O'
): number {
  const opponentSymbol = aiSymbol === 'X' ? 'O' : 'X';
  const { winner } = checkWinner(board);

  if (winner === aiSymbol) return 10 - depth;
  if (winner === opponentSymbol) return depth - 10;
  if (winner === 'Draw') return 0;

  if (isMaximizing) {
    let bestScore = -Infinity;
    for (let i = 0; i < 9; i++) {
      if (board[i] === null) {
        board[i] = aiSymbol;
        const score = minimax(board, depth + 1, false, aiSymbol);
        board[i] = null;
        bestScore = Math.max(score, bestScore);
      }
    }
    return bestScore;
  } else {
    let bestScore = Infinity;
    for (let i = 0; i < 9; i++) {
      if (board[i] === null) {
        board[i] = opponentSymbol;
        const score = minimax(board, depth + 1, true, aiSymbol);
        board[i] = null;
        bestScore = Math.min(score, bestScore);
      }
    }
    return bestScore;
  }
}

export function getBestMove(board: Player[], aiSymbol: 'X' | 'O'): number {
  let bestScore = -Infinity;
  let move = -1;

  for (let i = 0; i < 9; i++) {
    if (board[i] === null) {
      board[i] = aiSymbol;
      const score = minimax(board, 0, false, aiSymbol);
      board[i] = null;
      if (score > bestScore) {
        bestScore = score;
        move = i;
      }
    }
  }

  return move;
}

export function getRandomMove(board: Player[]): number {
  const availableMoves = board.map((cell, idx) => cell === null ? idx : null).filter(val => val !== null) as number[];
  if (availableMoves.length === 0) return -1;
  return availableMoves[Math.floor(Math.random() * availableMoves.length)];
}
