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

const press = (num, op) => {
  if (op.includes('->')) return replace(num, op.split('->')[0], op.split('->')[1]);
  if (op === 'bksp') return bksp(num);
  if (op.startsWith('/')) return div(num, Number(op.slice(1)));
  if (op.startsWith('*')) return multi(num, Number(op.slice(1)));
  if (op === 'oct') return oct(num);
  return append(num, Number(op));
};

const fn = () => {
  const ops = tool.readFile('./input.txt').trim().split(' ').map((b) => b.slice(1, -1));
  const seen = new Set([0]);
  const queue = [0];
  while (queue.length) {
    const num = queue.shift();
    for (const op of ops) {
      const next = press(num, op);
      if (next > 9999 || seen.has(next)) continue;
      seen.add(next);
      queue.push(next);
    }
  }
  const result = [...seen].reduce((sum, num) => sum + num, 0);
  console.log(result);
};

fn();