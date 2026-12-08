const tool = require('../tool');

// Finds the letter at pos (counting from 1) by tracing it back to the seed
const letterAt = (seed, pos) => {
  while (pos > seed.length) {
    let k = pos - seed.length; // k-th added letter
    let n = 1;
    while (k > n) { // skip whole steps until we find the one that added it
      k -= n;
      n++;
    }
    pos = 2 * n - k; // step n copied letters n to 2n-1 backwards
  }
  return seed[pos - 1];
};

const fn = () => {
  const instructions = tool.getLines('input.txt');
  const seed = instructions[0].split(': ')[1];
  const start = Number(instructions[1].split(': ')[1]) + 100000000000000;
  const length = Number(instructions[2].split(': ')[1]);
  let password = '';
  for (let i = 0; i < length; i++) {
    password += letterAt(seed, start + i);
  }
  console.log(password);
};

fn();
