export const SYMBOLS = [
  'onca',
  'mico',
  'arara',
  'boto',
  'tucano',
  'jacare',
  'capivara',
  'tatu',
  'vitoria_regia'
];

export const SYMBOL_IMAGES = {
  onca: '/img/onca.png',
  mico: '/img/mico.png',
  arara: '/img/arara.png',
  boto: '/img/boto.png',
  tucano: '/img/tucano.png',
  jacare: '/img/jacare.png',
  capivara: '/img/capivara.png',
  tatu: '/img/tatu.png',
  vitoria_regia: '/img/vitoria_regia.png'
};

export const SYMBOL_LABELS = {
  onca: 'Onca-pintada',
  mico: 'Mico',
  arara: 'Arara',
  boto: 'Boto',
  tucano: 'Tucano',
  jacare: 'Jacare',
  capivara: 'Capivara',
  tatu: 'Tatu',
  vitoria_regia: 'Vitoria-regia'
};

export const SYMBOL_FALLBACKS = {
  onca: { emoji: '🐆', color: '#ffd700' },
  mico: { emoji: '🐒', color: '#ff8c00' },
  arara: { emoji: '🦜', color: '#ff4500' },
  boto: { emoji: '🐬', color: '#ff69b4' },
  tucano: { emoji: '🦤', color: '#00ced1' },
  jacare: { emoji: '🐊', color: '#32cd32' },
  capivara: { emoji: '🦦', color: '#8b4513' },
  tatu: { emoji: '🦔', color: '#a0522d' },
  vitoria_regia: { emoji: '🪷', color: '#2e8b57' }
};

export const PAYTABLE = {
  onca: 500,
  mico: 100,
  arara: 50,
  boto: 25,
  tucano: 10,
  jacare: 5,
  capivara: 2,
  tatu: 1,
  vitoria_regia: 0.5
};

export const SYMBOL_WEIGHTS = [
  { symbol: 'onca', weight: 1 },
  { symbol: 'mico', weight: 3 },
  { symbol: 'arara', weight: 10 },
  { symbol: 'boto', weight: 25 },
  { symbol: 'tucano', weight: 50 },
  { symbol: 'jacare', weight: 100 },
  { symbol: 'capivara', weight: 200 },
  { symbol: 'tatu', weight: 300 },
  { symbol: 'vitoria_regia', weight: 400 }
];

export const HIGH_VALUE_SYMBOLS = ['onca', 'mico', 'arara', 'boto', 'tucano'];

export const LINES = [
  [{ r: 0, c: 0 }, { r: 0, c: 1 }, { r: 0, c: 2 }],
  [{ r: 1, c: 0 }, { r: 1, c: 1 }, { r: 1, c: 2 }],
  [{ r: 2, c: 0 }, { r: 2, c: 1 }, { r: 2, c: 2 }],
  [{ r: 0, c: 0 }, { r: 1, c: 1 }, { r: 2, c: 2 }],
  [{ r: 2, c: 0 }, { r: 1, c: 1 }, { r: 0, c: 2 }]
];

export const MIN_BET = 5;
export const MAX_BET = 1000;
export const BET_STEP = 5;
export const SPIN_DURATION_MS = 2000;
