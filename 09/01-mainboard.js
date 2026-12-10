const tool = require('../tool');

const fn = () => {
  const matrix = tool.getMatrix('input.txt');
  const possibleMoves = ['|', '-', 'F', '7', 'L', 'J'];
  const printTimes = { '|': 2, '-': 3, 'F': 5, '7': 7, 'L': 11, 'J': 13 };
  const connections = {
    '|': ['up', 'down'],
    '-': ['left', 'right'],
    'F': ['down', 'right'],
    '7': ['down', 'left'],
    'L': ['up', 'right'],
    'J': ['up', 'left']
  };
  const directions = {
    up: { x: 0, y: -1, targets: ['|', 'F', '7'] },
    down: { x: 0, y: 1, targets: ['|', 'L', 'J'] },
    left: { x: -1, y: 0, targets: ['-', 'F', 'L'] },
    right: { x: 1, y: 0, targets: ['-', '7', 'J'] }
  };

  const grid = matrix.map(row => row.map(c => c === '#' ? [] : c === '.' ? [...possibleMoves] : [c]));
  const getCandidates = (i, j) => (grid[i] && grid[i][j]) || [];

  let changed = true;
  while (changed) {
    changed = false;
    for (let i = 0; i < grid.length; i++) {
      for (let j = 0; j < grid[i].length; j++) {
        const movesLeft = grid[i][j];
        if (movesLeft.length <= 1) continue;
        const availableMoves = movesLeft.filter(move =>
          Object.entries(directions).every(([name, { x, y, targets }]) => {
            const neighbour = getCandidates(i + y, j + x);
            const connects = connections[move].includes(name);
            return neighbour.some(n => targets.includes(n) === connects) || (!connects && neighbour.length === 0);
          })
        );
        if (availableMoves.length !== movesLeft.length) {
          grid[i][j] = availableMoves;
          changed = true;
        }
      }
    }
  }

  let total = 0;
  grid.forEach((row, i) => row.forEach((moves, j) => {
    if (moves.length === 1) total += printTimes[moves[0]] * (1 + i + 1000 * j);
  }));
  console.log(total);
};

fn();
