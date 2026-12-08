const tool = require('../tool');

const fn = () => {
  const instructions = tool.getLines('input.txt');
  let seed = instructions[0].split(': ')[1];
  let step = 0;
  const start = Number(instructions[1].split(': ')[1]);
  const length = Number(instructions[2].split(': ')[1]);
  while (seed.length < start + length) {
    const add = seed.slice(step, step + step + 1).split('').reverse().join('');
    step++;
    seed = seed + add;
  }
  console.log(seed.slice(start - 1, start - 1 + length));
};

fn();