const tool = require('../tool.js');

const fn = () => {
  const grid = tool.getMatrix('input.txt');
  const rows = grid.length, cols = grid[0].length;
  const at = (r, c) => r >= 0 && r < rows && c >= 0 && c < cols && grid[r][c] === '#';

  const trees = [];
  for (let r = 0; r < rows; r++)
    for (let c = 0; c < cols; c++)
      if (grid[r][c] === '#') trees.push([r, c]);

  let squareCount = 0;
  for (const [r1, c1] of trees) {
    for (const [r2, c2] of trees) {
      const dr = r2 - r1, dc = c2 - c1;
      if (dc <= 0 || dr < 0) continue;   // only count the one side per square that points this way
      if (at(r2 + dc, c2 - dr) && at(r1 + dc, c1 - dr)) squareCount++;
    }
  }
  console.log(squareCount);
};

fn();
