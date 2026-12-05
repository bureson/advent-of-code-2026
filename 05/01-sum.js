const tool = require('../tool');

const append = (num, addend) => {
  if (num === 0) return addend;
  return Number(num.toString() + addend.toString());
}

const bksp = (num) => {
  if (num === 0) return 0;
  if (num.toString().length === 1) return 0;
  return Number(num.toString().slice(0, -1));
};

const div = (num, divisor) => {
  return Math.floor(num / divisor);
};

const multi = (num, multiplier) => {
  return num * multiplier;
}

const oct = (num) => {
  return Number(num.toString(8));
};

const replace = (num, from, to) => {
  return Number(num.toString().replaceAll(from, to));
}

const possibleCombinations = (list, maxLength =3) => {
  const combinations = [[]];
  let current = [[]];
  for (let len = 1; len <= maxLength; len++) {
    current = current.flatMap((prefix) => list.map((item) => [...prefix, item]));
    combinations.push(...current);
  }
  return combinations;
}

const fn = () => {
  const input = tool.readFile('./input.txt').trim().split(' ');
  const combinations = possibleCombinations(input);
  const reachable = new Set();
  combinations.forEach((combination) => {
    const num = combination.reduce((num, operation) => {
      const op = operation.replace('[', '').replace(']', '');
      if (op.includes('->')) return replace(num, op.split('->')[0], op.split('->')[1]);
      if (op === 'bksp') return bksp(num);
      if (op.startsWith('/')) return div(num, Number(op.replace('/', '')));
      if (op.startsWith('*')) return multi(num, Number(op.replace('*', '')));
      if (op === 'oct') return oct(num);
      return append(num, Number(op));
    }, 0);
    reachable.add(num);
  });
  const result = [...reachable].reduce((sum, num) => sum + num, 0);
  console.log(result);
};

fn();