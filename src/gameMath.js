import {
  HIGH_VALUE_SYMBOLS,
  LINES,
  PAYTABLE,
  SYMBOL_WEIGHTS
} from './gameConfig.js';

export const getWeightedSymbol = (rng = Math.random) => {
  const totalWeight = SYMBOL_WEIGHTS.reduce((sum, item) => sum + item.weight, 0);
  let roll = rng() * totalWeight;

  for (const item of SYMBOL_WEIGHTS) {
    if (roll < item.weight) return item.symbol;
    roll -= item.weight;
  }

  return SYMBOL_WEIGHTS.at(-1).symbol;
};

export const generateGrid = (rng = Math.random) => {
  const grid = Array.from({ length: 3 }, () => (
    Array.from({ length: 3 }, () => getWeightedSymbol(rng))
  ));

  if (rng() < 0.15) {
    const symbolIndex = Math.floor(rng() * HIGH_VALUE_SYMBOLS.length);
    const lineIndex = Math.floor(rng() * LINES.length);
    const missIndex = Math.floor(rng() * 3);
    const symbol = HIGH_VALUE_SYMBOLS[symbolIndex];

    LINES[lineIndex].forEach((pos, index) => {
      if (index !== missIndex) {
        grid[pos.r][pos.c] = symbol;
        return;
      }

      let different = getWeightedSymbol(rng);
      while (different === symbol) {
        different = getWeightedSymbol(rng);
      }
      grid[pos.r][pos.c] = different;
    });
  }

  return grid;
};

export const getSpinMultiplier = (bet, rng = Math.random) => {
  const roll = rng();
  const betFactor = Math.min(bet / 100, 0.1);

  if (roll < 0.05 + betFactor) return 10;
  if (roll < 0.15 + betFactor) return 5;
  if (roll < 0.30 + betFactor) return 2;
  return 1;
};

export const checkWins = (grid, bet, multiplier = 1) => {
  let totalWin = 0;
  const winningLines = [];

  LINES.forEach((line, index) => {
    const symbols = line.map((pos) => grid[pos.r][pos.c]);
    const nonWilds = symbols.filter((symbol) => symbol !== 'onca');

    let winSymbol = null;

    if (nonWilds.length === 0) {
      winSymbol = 'onca';
    } else {
      const firstNonWild = nonWilds[0];
      if (nonWilds.every((symbol) => symbol === firstNonWild)) {
        winSymbol = firstNonWild;
      }
    }

    if (!winSymbol) return;

    const lineWin = bet * PAYTABLE[winSymbol] * multiplier;
    totalWin += lineWin;
    winningLines.push({
      lineIndex: index,
      positions: line,
      symbol: winSymbol,
      amount: lineWin
    });
  });

  return { totalWin, winningLines };
};
