import { useState, useEffect } from 'react';
import { useGameEngine } from './useGameEngine';
import './App.css';

// Symbol Image Mapping
const SYMBOL_IMAGES = {
  'onca': '/img/onca.png',
  'mico': '/img/mico.png',
  'arara': '/img/arara.png',
  'boto': '/img/boto.png',
  'tucano': '/img/tucano.png',
  'jacare': '/img/jacare.png',
  'capivara': '/img/capivara.png',
  'tatu': '/img/tatu.png',
  'vitoria_regia': '/img/vitoria_regia.png'
};

const Symbol = ({ name, isWin }) => {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [name]);

  const emojiMap = {
    'onca': '🐆', 'mico': '🐒', 'arara': '🦜', 'boto': '🐬', 
    'tucano': '🦤', 'jacare': '🐊', 'capivara': '🦦', 'tatu': '🦔', 'vitoria_regia': '🪷'
  };

  const bgMap = {
    'onca': '#ffd700', 'mico': '#ff8c00', 'arara': '#ff4500', 'boto': '#ff69b4', 
    'tucano': '#00ced1', 'jacare': '#32cd32', 'capivara': '#8b4513', 'tatu': '#a0522d', 'vitoria_regia': '#2e8b57'
  };

  return (
    <div className={`symbol ${isWin ? 'win-symbol' : ''}`}>
      {name && SYMBOL_IMAGES[name] && !imgError ? (
        <img 
          src={SYMBOL_IMAGES[name]} 
          alt={name} 
          onError={() => setImgError(true)}
        />
      ) : (
        <div style={{ 
          width: '90%', 
          height: '90%', 
          background: bgMap[name] || 'grey', 
          borderRadius: '50%',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          fontSize: '4rem',
          boxShadow: 'inset 0 0 15px rgba(0,0,0,0.5)',
          textShadow: '0 4px 8px rgba(0,0,0,0.5)'
        }}>
          {emojiMap[name] || '❓'}
        </div>
      )}
    </div>
  );
};

const Reel = ({ column, isSpinning, winningPositions, colIndex }) => {
  // Determine if a cell in this column is part of a win
  const isWin = (rowIndex) => {
    return winningPositions.some(pos => pos.r === rowIndex && pos.c === colIndex);
  };

  return (
    <div className={`reel ${isSpinning ? 'spinning' : ''}`}>
      <div className="reel-content">
        {/* We display the 3 symbols */}
        <Symbol name={column[0]} isWin={isWin(0)} />
        <Symbol name={column[1]} isWin={isWin(1)} />
        <Symbol name={column[2]} isWin={isWin(2)} />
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

  const [displayWin, setDisplayWin] = useState(false);
  const [displayLoss, setDisplayLoss] = useState(false);

  const [hasSpun, setHasSpun] = useState(false);

  useEffect(() => {
    if (isSpinning) {
      setHasSpun(true);
      setDisplayWin(false);
      setDisplayLoss(false);
    }
  }, [isSpinning]);

  useEffect(() => {
    if (!isSpinning && hasSpun) {
      if (winInfo.totalWin > 0) {
        setDisplayWin(true);
        const timer = setTimeout(() => setDisplayWin(false), 3000);
        return () => clearTimeout(timer);
      } else {
        setDisplayLoss(true);
        const timer = setTimeout(() => setDisplayLoss(false), 2000);
        return () => clearTimeout(timer);
      }
    }
  }, [winInfo, isSpinning, hasSpun]);

  // Transpose grid to get columns for the reels
  // grid is [row][col] -> we need [col][row]
  const columns = [
    [grid[0][0], grid[1][0], grid[2][0]],
    [grid[0][1], grid[1][1], grid[2][1]],
    [grid[0][2], grid[1][2], grid[2][2]]
  ];

  const allWinningPositions = winInfo.lines.flatMap(line => line.positions);

  return (
    <div className="app-container">
      <h1 className="game-title">Jogo da Onça</h1>
      
      <div className="glass-panel slot-machine-container">
        
        {displayWin && (
          <div className="win-overlay">
            <div className={`win-text ${winInfo.isBigWin ? 'big-win-text' : ''}`}>
              {winInfo.isBigWin ? 'BIG WIN!' : 'GANHOU!'}
            </div>
            <div className="win-amount">R$ {winInfo.totalWin.toFixed(2)}</div>
          </div>
        )}

        {displayLoss && (
          <div className="loss-overlay">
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
            <button className="bet-btn" onClick={decreaseBet} disabled={isSpinning || bet <= 10}>-</button>
            <span className="info-value">R$ {bet.toFixed(2)}</span>
            <button className="bet-btn" onClick={increaseBet} disabled={isSpinning || bet >= balance || bet >= 1000}>+</button>
          </div>
        </div>

        <button 
          className="btn btn-primary spin-btn" 
          onClick={spin}
          disabled={isSpinning || balance < bet}
        >
          {isSpinning ? '...' : 'GIRAR'}
        </button>
      </div>
    </div>
  );
}

export default App;
