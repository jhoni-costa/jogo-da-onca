import { useState, useCallback } from 'react';

const SYMBOLS = ['onca', 'mico', 'arara', 'boto', 'tucano', 'jacare', 'capivara', 'tatu', 'vitoria_regia'];

const PAYTABLE = {
  'onca': 500,        // Jackpot (Alto Valor)
  'mico': 100,        // Alto Valor
  'arara': 50,        // Alto Valor
  'boto': 25,         // Médio/Alto Valor
  'tucano': 10,       // Médio Valor
  'jacare': 5,        // Médio Valor
  'capivara': 2,      // Médio/Baixo Valor
  'tatu': 1,          // Baixo Valor
  'vitoria_regia': 0.5 // Baixo Valor (Small Win/Retention)
};

const LINES = [
  [{r: 0, c: 0}, {r: 0, c: 1}, {r: 0, c: 2}], // Top row
  [{r: 1, c: 0}, {r: 1, c: 1}, {r: 1, c: 2}], // Middle row
  [{r: 2, c: 0}, {r: 2, c: 1}, {r: 2, c: 2}], // Bottom row
  [{r: 0, c: 0}, {r: 1, c: 1}, {r: 2, c: 2}], // Diagonal \
  [{r: 2, c: 0}, {r: 1, c: 1}, {r: 0, c: 2}]  // Diagonal /
];

// Helper to generate a random symbol based on professional weights
const getRandomSymbol = () => {
  const weights = [
    { s: 'onca', w: 1 },          // Raríssima
    { s: 'mico', w: 3 },          // Muito Baixa
    { s: 'arara', w: 10 },        // Baixa
    { s: 'boto', w: 25 },         // Média/Baixa
    { s: 'tucano', w: 50 },       // Média
    { s: 'jacare', w: 100 },      // Média/Alta
    { s: 'capivara', w: 200 },    // Alta
    { s: 'tatu', w: 300 },        // Muito Alta
    { s: 'vitoria_regia', w: 400 } // Extremamente Alta
  ];
  const totalWeight = weights.reduce((sum, item) => sum + item.w, 0);
  let random = Math.random() * totalWeight;
  for (let item of weights) {
    if (random < item.w) return item.s;
    random -= item.w;
  }
  return 'vitoria_regia';
};

const generateGrid = () => {
  const grid = [
    [getRandomSymbol(), getRandomSymbol(), getRandomSymbol()],
    [getRandomSymbol(), getRandomSymbol(), getRandomSymbol()],
    [getRandomSymbol(), getRandomSymbol(), getRandomSymbol()]
  ];

  // Retention Logic: "Near Miss" (15% chance)
  // Shows 2 high-value symbols but misses the 3rd to create "almost won" feeling
  if (Math.random() < 0.15) {
    const highValueSymbols = ['onca', 'mico', 'arara', 'boto', 'tucano'];
    const symbol = highValueSymbols[Math.floor(Math.random() * highValueSymbols.length)];
    const line = LINES[Math.floor(Math.random() * LINES.length)];
    
    // Set 2 positions to high value, 3rd to something else
    const missPos = Math.floor(Math.random() * 3);
    line.forEach((pos, i) => {
      if (i !== missPos) {
        grid[pos.r][pos.c] = symbol;
      } else {
        // Ensure the 3rd is different
        let different = getRandomSymbol();
        while(different === symbol) different = getRandomSymbol();
        grid[pos.r][pos.c] = different;
      }
    });
  }

  return grid;
};

export const useGameEngine = (initialBalance = 1000) => {
  const [balance, setBalance] = useState(initialBalance);
  const [bet, setBet] = useState(10);
  const [grid, setGrid] = useState(generateGrid());
  const [isSpinning, setIsSpinning] = useState(false);
  const [winInfo, setWinInfo] = useState({ 
    totalWin: 0, 
    lines: [], 
    isBigWin: false, 
    multiplier: 1 
  });

  const increaseBet = () => setBet(b => Math.min(b + 10, 1000));
  const decreaseBet = () => setBet(b => Math.max(b - 10, 10));

  const checkWins = (newGrid, currentMultiplier) => {
    let totalWin = 0;
    let winningLines = [];

    LINES.forEach((line, index) => {
      const s1 = newGrid[line[0].r][line[0].c];
      const s2 = newGrid[line[1].r][line[1].c];
      const s3 = newGrid[line[2].r][line[2].c];

      const symbols = [s1, s2, s3];
      const nonWilds = symbols.filter(s => s !== 'onca');
      
      let isWin = false;
      let winSymbol = null;

      if (nonWilds.length === 0) {
        isWin = true;
        winSymbol = 'onca';
      } else {
        const firstNonWild = nonWilds[0];
        if (nonWilds.every(s => s === firstNonWild)) {
          isWin = true;
          winSymbol = firstNonWild;
        }
      }

      if (isWin && winSymbol) {
        // Multiplier from paytable * bet * random global multiplier
        const lineWin = bet * PAYTABLE[winSymbol] * currentMultiplier;
        totalWin += lineWin;
        winningLines.push({
          lineIndex: index,
          positions: line,
          symbol: winSymbol,
          amount: lineWin
        });
      }
    });

    return { totalWin, winningLines };
  };

  const spin = useCallback(() => {
    if (isSpinning || balance < bet) return;

    setBalance(b => b - bet);
    setIsSpinning(true);
    
    // Calculate Global Multiplier (Engagement Feature)
    // Higher bets slightly increase chance of high multipliers
    let multiplier = 1;
    const multiRoll = Math.random();
    const betFactor = Math.min(bet / 100, 0.1); // Max 10% boost to luck for high bets
    
    if (multiRoll < (0.05 + betFactor)) multiplier = 10;
    else if (multiRoll < (0.15 + betFactor)) multiplier = 5;
    else if (multiRoll < (0.30 + betFactor)) multiplier = 2;

    setWinInfo({ totalWin: 0, lines: [], isBigWin: false, multiplier });

    setTimeout(() => {
      const newGrid = generateGrid();
      setGrid(newGrid);
      
      const { totalWin, winningLines } = checkWins(newGrid, multiplier);
      
      if (totalWin > 0) {
        setBalance(b => b + totalWin);
      }

      setWinInfo({
        totalWin,
        lines: winningLines,
        isBigWin: totalWin >= bet * 20,
        multiplier
      });
      
      setIsSpinning(false);
    }, 2000);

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
