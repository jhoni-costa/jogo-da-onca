import { useState } from 'react';
import {
  MAX_BET,
  MIN_BET,
  SYMBOL_FALLBACKS,
  SYMBOL_IMAGES,
  SYMBOL_LABELS
} from './gameConfig.js';
import { useGameEngine } from './useGameEngine';
import './App.css';

const Symbol = ({ name, isWin }) => {
  const [failedImageName, setFailedImageName] = useState(null);
  const fallback = SYMBOL_FALLBACKS[name] ?? { emoji: '?', color: 'grey' };
  const hasImageError = failedImageName === name;

  return (
    <div className={`symbol ${isWin ? 'win-symbol' : ''}`}>
      {name && SYMBOL_IMAGES[name] && !hasImageError ? (
        <img 
          src={SYMBOL_IMAGES[name]} 
          alt={SYMBOL_LABELS[name] ?? name}
          onError={() => setFailedImageName(name)}
        />
      ) : (
        <div
          className="symbol-fallback"
          style={{ background: fallback.color }}
          aria-label={SYMBOL_LABELS[name] ?? 'Simbolo desconhecido'}
        >
          {fallback.emoji}
        </div>
      )}
    </div>
  );
};

const Reel = ({ column, isSpinning, winningPositions, colIndex }) => {
  const isWin = (rowIndex) => {
    return winningPositions.some(pos => pos.r === rowIndex && pos.c === colIndex);
  };

  return (
    <div className={`reel ${isSpinning ? 'spinning' : ''}`}>
      <div className="reel-content">
        {column.map((symbol, rowIndex) => (
          <Symbol key={`${rowIndex}-${symbol}`} name={symbol} isWin={isWin(rowIndex)} />
        ))}
      </div>
    </div>
  );
};

function App() {
  const {
    balance,
    bet,
    grid,
    isSpinning,
    winInfo,
    spin,
    increaseBet,
    decreaseBet
  } = useGameEngine(100); // 100 initial balance

  const columns = grid[0].map((_, colIndex) => grid.map((row) => row[colIndex]));

  const allWinningPositions = winInfo.lines.flatMap(line => line.positions);

  return (
    <div className="app-container">
      <h1 className="game-title">Jogo da Onça</h1>
      
      <div className="glass-panel slot-machine-container">
        
        {winInfo.status === 'won' && (
          <div className="win-overlay" key={`win-${winInfo.spinId}`} role="status" aria-live="polite">
            <div className={`win-text ${winInfo.isBigWin ? 'big-win-text' : ''}`}>
              {winInfo.isBigWin ? 'BIG WIN!' : 'GANHOU!'}
            </div>
            <div className="win-amount">R$ {winInfo.totalWin.toFixed(2)}</div>
          </div>
        )}

        {winInfo.status === 'lost' && (
          <div className="loss-overlay" key={`loss-${winInfo.spinId}`} role="status" aria-live="polite">
            <div className="loss-text">NÃO FOI DESSA VEZ</div>
            <div className="loss-subtext">Tente novamente!</div>
          </div>
        )}

        <div className="slot-grid">
          {winInfo.multiplier > 1 && (
            <div className={`multiplier-tag ${isSpinning ? 'pulse-fast' : ''}`}>
              MODO MULTIPLICADOR: x{winInfo.multiplier}
            </div>
          )}
          {columns.map((col, i) => (
            <Reel 
              key={i} 
              colIndex={i}
              column={col} 
              isSpinning={isSpinning} 
              winningPositions={allWinningPositions} 
            />
          ))}
        </div>
      </div>

      <div className="glass-panel control-panel">
        <div className="info-box">
          <span className="info-label">Saldo</span>
          <span className="info-value glow-text">R$ {balance.toFixed(2)}</span>
        </div>

        <div className="info-box">
          <span className="info-label">Aposta</span>
          <div className="bet-controls">
            <button
              className="bet-btn"
              onClick={decreaseBet}
              disabled={isSpinning || bet <= MIN_BET}
              aria-label="Diminuir aposta"
            >
              -
            </button>
            <span className="info-value">R$ {bet.toFixed(2)}</span>
            <button
              className="bet-btn"
              onClick={increaseBet}
              disabled={isSpinning || bet >= balance || bet >= MAX_BET}
              aria-label="Aumentar aposta"
            >
              +
            </button>
          </div>
        </div>

        <button 
          className="btn btn-primary spin-btn" 
          onClick={spin}
          disabled={isSpinning || balance < bet}
          aria-label="Girar rolos"
        >
          {isSpinning ? '...' : 'GIRAR'}
        </button>
      </div>
    </div>
  );
}

export default App;
