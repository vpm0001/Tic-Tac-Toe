import { useState, useCallback, useEffect } from 'react';
import { Player, Difficulty, GameMode, ScoreStats, PvPStats } from '@/types/game';
import { checkWinner, getBestMove, getRandomMove } from '@/lib/gameLogic';

export function useGame() {
  const [board, setBoard] = useState<Player[]>(Array(9).fill(null));
  const [isXNext, setIsXNext] = useState(true);
  const [winner, setWinner] = useState<Player | 'Draw'>(null);
  const [winningLine, setWinningLine] = useState<number[] | null>(null);
  const [gameMode, setGameMode] = useState<GameMode>('Single');
  const [difficulty, setDifficulty] = useState<Difficulty>('Hard');
  const [playerSymbol, setPlayerSymbol] = useState<'X' | 'O'>('X');
  const [isAiThinking, setIsAiThinking] = useState(false);

  // Advanced Scoreboard State
  const [singlePlayerScores, setSinglePlayerScores] = useState<ScoreStats>({ wins: 0, losses: 0, draws: 0 });
  const [multiPlayerScores, setMultiPlayerScores] = useState<PvPStats>({ p1Wins: 0, p2Wins: 0, draws: 0 });

  // Player Names State
  const [playerNames, setPlayerNames] = useState({
    single: 'Player',
    pvp1: 'Player 1',
    pvp2: 'Player 2'
  });

  // Load from localStorage on mount
  useEffect(() => {
    const savedSingleScores = localStorage.getItem('tictactoe_single_scores');
    const savedMultiScores = localStorage.getItem('tictactoe_multi_scores');
    const savedNames = localStorage.getItem('tictactoe_player_names');

    if (savedSingleScores) setSinglePlayerScores(JSON.parse(savedSingleScores));
    if (savedMultiScores) setMultiPlayerScores(JSON.parse(savedMultiScores));
    if (savedNames) setPlayerNames(JSON.parse(savedNames));
  }, []);

  // Save to localStorage when changed
  useEffect(() => {
    localStorage.setItem('tictactoe_single_scores', JSON.stringify(singlePlayerScores));
  }, [singlePlayerScores]);

  useEffect(() => {
    localStorage.setItem('tictactoe_multi_scores', JSON.stringify(multiPlayerScores));
  }, [multiPlayerScores]);

  useEffect(() => {
    localStorage.setItem('tictactoe_player_names', JSON.stringify(playerNames));
  }, [playerNames]);

  const resetGame = useCallback(() => {
    setBoard(Array(9).fill(null));
    setIsXNext(true);
    setWinner(null);
    setWinningLine(null);
    setIsAiThinking(false);
  }, []);

  const resetScores = useCallback(() => {
    setSinglePlayerScores({ wins: 0, losses: 0, draws: 0 });
    setMultiPlayerScores({ p1Wins: 0, p2Wins: 0, draws: 0 });
    localStorage.removeItem('tictactoe_single_scores');
    localStorage.removeItem('tictactoe_multi_scores');
  }, []);

  const handleMove = useCallback((index: number) => {
    // BUG FIX: Removed isAiThinking check here because the AI call needs to pass through, 
    // and the UI already prevents user clicks via 'disabled' prop on the board.
    setBoard((currentBoard) => {
      if (currentBoard[index] || winner) return currentBoard;

      const newBoard = [...currentBoard];
      const currentPlayer = isXNext ? 'X' : 'O';
      newBoard[index] = currentPlayer;

      const result = checkWinner(newBoard);
      if (result.winner) {
        setWinner(result.winner);
        setWinningLine(result.line);
        
        // Update scores
        if (gameMode === 'Single') {
          setSinglePlayerScores(prev => {
            const aiSymbol = playerSymbol === 'X' ? 'O' : 'X';
            if (result.winner === playerSymbol) return { ...prev, wins: prev.wins + 1 };
            if (result.winner === aiSymbol) return { ...prev, losses: prev.losses + 1 };
            return { ...prev, draws: prev.draws + 1 };
          });
        } else {
          setMultiPlayerScores(prev => {
            if (result.winner === 'X') return { ...prev, p1Wins: prev.p1Wins + 1 };
            if (result.winner === 'O') return { ...prev, p2Wins: prev.p2Wins + 1 };
            return { ...prev, draws: prev.draws + 1 };
          });
        }
      } else {
        setIsXNext(!isXNext);
      }
      return newBoard;
    });
  }, [winner, isXNext, gameMode, playerSymbol]);

  // AI Logic Effect
  useEffect(() => {
    const aiSymbol = playerSymbol === 'X' ? 'O' : 'X';
    const isAiTurn = gameMode === 'Single' && !winner && 
                     ((isXNext && aiSymbol === 'X') || (!isXNext && aiSymbol === 'O'));

    if (isAiTurn) {
      setIsAiThinking(true);
      const timer = setTimeout(() => {
        let move: number;
        // Need to use latest board state for AI calculation
        setBoard((currentBoard) => {
          if (difficulty === 'Easy') {
            move = getRandomMove(currentBoard);
          } else if (difficulty === 'Medium') {
            move = Math.random() > 0.5 ? getBestMove(currentBoard, aiSymbol) : getRandomMove(currentBoard);
          } else {
            move = getBestMove(currentBoard, aiSymbol);
          }

          if (move !== -1) {
            // We call handleMove inside a microtask or just use the same logic
            // Since we are in setBoard, we should be careful.
            // Better to calculate move then trigger handleMove in the next tick or just execute logic.
            return currentBoard; // return unchanged, we'll trigger move outside
          }
          return currentBoard;
        });

        // Trigger move outside setBoard to avoid state update conflicts
        const triggerAiMove = () => {
          setBoard(currentBoard => {
             let calculatedMove: number;
             if (difficulty === 'Easy') {
               calculatedMove = getRandomMove(currentBoard);
             } else if (difficulty === 'Medium') {
               calculatedMove = Math.random() > 0.5 ? getBestMove(currentBoard, aiSymbol) : getRandomMove(currentBoard);
             } else {
               calculatedMove = getBestMove(currentBoard, aiSymbol);
             }
             
             if (calculatedMove !== -1) {
                // Execute move logic
                const newBoard = [...currentBoard];
                newBoard[calculatedMove] = aiSymbol;
                
                const result = checkWinner(newBoard);
                if (result.winner) {
                  setWinner(result.winner);
                  setWinningLine(result.line);
                  setSinglePlayerScores(prev => {
                    if (result.winner === playerSymbol) return { ...prev, wins: prev.wins + 1 };
                    if (result.winner === aiSymbol) return { ...prev, losses: prev.losses + 1 };
                    return { ...prev, draws: prev.draws + 1 };
                  });
                } else {
                  setIsXNext(!isXNext);
                }
                return newBoard;
             }
             return currentBoard;
          });
          setIsAiThinking(false);
        };
        
        triggerAiMove();
      }, 600);
      return () => clearTimeout(timer);
    }
  }, [winner, gameMode, difficulty, playerSymbol, isXNext]);

  return {
    board,
    isXNext,
    winner,
    winningLine,
    gameMode,
    difficulty,
    playerSymbol,
    singlePlayerScores,
    multiPlayerScores,
    playerNames,
    isAiThinking,
    setGameMode,
    setDifficulty,
    setPlayerSymbol,
    setPlayerNames,
    handleMove,
    resetGame,
    resetScores
  };
}
