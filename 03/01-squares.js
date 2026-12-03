const tool = require('../tool.js');

const fn = () => {
  let squareCount = 0;
  const matrix = tool.getMatrix('input.txt');
  const rows = matrix.length;
  const cols = matrix[0].length;
  for (let x = 0; x < rows - 1; x++) {
    for (let y = 0; y < cols - 1; y++) {
      for (let i = 1; i < Math.min(rows - x, cols - y); i++) {
        if (matrix[x][y] === '#' && matrix[x][y + i] === '#' && matrix[x + i][y] === '#' && matrix[x + i][y + i] === '#') {
          squareCount++;
        }
      }
    }
  }
  console.log(squareCount);
};

fn();