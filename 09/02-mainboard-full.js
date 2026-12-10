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
  const opposite = { up: 'down', down: 'up', left: 'right', right: 'left' };

  // Part 1 deduction; returns false if some tile runs out of options
  const reduce = grid => {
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
          if (availableMoves.length === 0) return false;
          if (availableMoves.length !== movesLeft.length) {
            grid[i][j] = availableMoves;
            changed = true;
          }
        }
      }
    }
    return true;
  };

  // Follow decided traces; a closed loop that misses some tiles is a dead end
  const hasSmallLoop = grid => {
    const tileCount = grid.flat().filter(moves => moves.length).length;
    const seen = grid.map(row => row.map(() => false));
    for (let i = 0; i < grid.length; i++) {
      for (let j = 0; j < grid[i].length; j++) {
        if (seen[i][j] || grid[i][j].length !== 1) continue;
        let [ci, cj, from, length] = [i, j, null, 0];
        while (true) {
          seen[ci][cj] = true;
          length++;
          const dir = connections[grid[ci][cj][0]].find(d => d !== from);
          ci += directions[dir].y;
          cj += directions[dir].x;
          from = opposite[dir];
          if (ci === i && cj === j) {
            if (length < tileCount) return true;
            break;
          }
          if (grid[ci][cj].length !== 1 || seen[ci][cj]) break;
        }
      }
    }
    return false;
  };

  // Deduce, and when stuck guess a shape for the first undecided tile
  const solve = grid => {
    if (!reduce(grid) || hasSmallLoop(grid)) return null;
    for (let i = 0; i < grid.length; i++) {
      for (let j = 0; j < grid[i].length; j++) {
        if (grid[i][j].length <= 1) continue;
        for (const move of grid[i][j]) {
          const copy = grid.map(row => row.map(moves => [...moves]));
          copy[i][j] = [move];
          const result = solve(copy);
          if (result) return result;
        }
        return null;
      }
    }
    return grid;
  };

  const grid = solve(matrix.map(row => row.map(c => c === '#' ? [] : c === '.' ? [...possibleMoves] : [c])));
  let total = 0;
  grid.forEach((row, i) => row.forEach((moves, j) => {
    if (moves.length === 1) total += printTimes[moves[0]] * (1 + i + 1000 * j);
  }));
  console.log(total);
};

fn();
