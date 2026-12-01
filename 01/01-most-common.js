const tool = require('../tool.js');

const fn = () => {
  const map = {};
  const lines = tool.getLines('input.txt');
  for (const line of lines) {
    const count = map[line] || 0;
    map[line] = count + 1;
  }
  const sorted = Object.entries(map).sort((a, b) => b[1] - a[1]);
  const result = Number(sorted[0][0]) * Number(sorted[1][0]) * Number(sorted[2][0]);
  console.log(result);
};

fn();