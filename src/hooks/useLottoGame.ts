import { useState, useCallback, useEffect } from 'react';
import { LottoTicket, LottoResult, GameState, GameStats } from '../types/lotto';
import { generateRandomNumbers, checkResult } from '../utils/lottoLogic';

const TICKET_PRICE = 2;

export const useLottoGame = () => {
  const [gameState, setGameState] = useState<GameState>('idle');
  const [selectedNumbers, setSelectedNumbers] = useState<number[]>([]);
  const [specialNumber, setSpecialNumber] = useState<number | null>(null);
  const [currentResult, setCurrentResult] = useState<LottoResult | null>(null);
  const [stats, setStats] = useState<GameStats>({
    totalSpent: 0,
    totalWon: 0,
    ticketsPlayed: 0,
    bestWin: 0
  });

  const toggleNumber = useCallback((num: number) => {
    if (gameState !== 'selecting' && gameState !== 'idle') return;
    
    setSelectedNumbers(prev => {
      if (prev.includes(num)) {
        return prev.filter(n => n !== num);
      }
      if (prev.length >= 5) return prev;
      return [...prev, num].sort((a, b) => a - b);
    });
    setGameState('selecting');
  }, [gameState]);

  const setSpecial = useCallback((num: number) => {
    if (gameState !== 'selecting' && gameState !== 'idle') return;
    setSpecialNumber(num);
  }, [gameState]);

  const playQuickPick = useCallback(() => {
    const numbers = generateRandomNumbers(5, 49);
    const special = Math.floor(Math.random() * 10) + 1;
    
    setSelectedNumbers(numbers);
    setSpecialNumber(special);
    setGameState('selecting');
  }, []);

  const play = useCallback(async () => {
    if (selectedNumbers.length !== 5 || specialNumber === null) return;
    
    setGameState('drawing');
    
    const ticket: LottoTicket = {
      id: Date.now().toString(),
      numbers: selectedNumbers,
      specialNumber,
      date: new Date(),
      price: TICKET_PRICE
    };
    
    // Simulation du tirage avec animation
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setGameState('revealing');
    const result = checkResult(ticket);
    setCurrentResult(result);
    
    // Mise à jour des stats
    setStats(prev => ({
      totalSpent: prev.totalSpent + TICKET_PRICE,
      totalWon: prev.totalWon + result.prize,
      ticketsPlayed: prev.ticketsPlayed + 1,
      bestWin: Math.max(prev.bestWin, result.prize)
    }));
    
    await new Promise(resolve => setTimeout(resolve, 1000));
    setGameState('finished');
  }, [selectedNumbers, specialNumber]);

  const reset = useCallback(() => {
    setSelectedNumbers([]);
    setSpecialNumber(null);
    setCurrentResult(null);
    setGameState('idle');
  }, []);

  const canPlay = selectedNumbers.length === 5 && specialNumber !== null;

  return {
    gameState,
    selectedNumbers,
    specialNumber,
    currentResult,
    stats,
    canPlay,
    toggleNumber,
    setSpecial,
    playQuickPick,
    play,
    reset
  };
};
