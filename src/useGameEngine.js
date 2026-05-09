import { useCallback, useState } from 'react';
import { BET_STEP, MAX_BET, MIN_BET, SPIN_DURATION_MS } from './gameConfig.js';
import { checkWins, generateGrid, getSpinMultiplier } from './gameMath.js';

export const useGameEngine = (initialBalance = 1000) => {
  const [balance, setBalance] = useState(initialBalance);
  const [bet, setBet] = useState(10);
  const [grid, setGrid] = useState(generateGrid());
  const [isSpinning, setIsSpinning] = useState(false);
  const [winInfo, setWinInfo] = useState({ 
    totalWin: 0, 
    lines: [], 
    isBigWin: false, 
    multiplier: 1,
    status: 'idle',
    spinId: 0
  });

  const increaseBet = () => setBet((currentBet) => Math.min(currentBet + BET_STEP, MAX_BET));
  const decreaseBet = () => setBet((currentBet) => Math.max(currentBet - BET_STEP, MIN_BET));

  const spin = useCallback(() => {
    if (isSpinning || balance < bet) return;

    setBalance((currentBalance) => currentBalance - bet);
    setIsSpinning(true);
    
    const multiplier = getSpinMultiplier(bet);

    setWinInfo((currentWinInfo) => ({
      totalWin: 0,
      lines: [],
      isBigWin: false,
      multiplier,
      status: 'spinning',
      spinId: currentWinInfo.spinId + 1
    }));

    setTimeout(() => {
      const newGrid = generateGrid();
      setGrid(newGrid);
      
      const { totalWin, winningLines } = checkWins(newGrid, bet, multiplier);
      
      if (totalWin > 0) {
        setBalance((currentBalance) => currentBalance + totalWin);
      }

      setWinInfo((currentWinInfo) => ({
        totalWin,
        lines: winningLines,
        isBigWin: totalWin >= bet * 20,
        multiplier,
        status: totalWin > 0 ? 'won' : 'lost',
        spinId: currentWinInfo.spinId
      }));
      
      setIsSpinning(false);
    }, SPIN_DURATION_MS);

  }, [balance, bet, isSpinning]);

  return {
    balance,
    bet,
    grid,
    isSpinning,
    winInfo,
    spin,
    increaseBet,
    decreaseBet
  };
};
