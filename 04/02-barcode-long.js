const tool = require('../tool.js');

const fits = (barcode, p) => {
  const slots = new Array(p).fill('?');
  for (let i = 0; i < barcode.length; i++) {
    const color = barcode[i];
    if (color === '?') continue;
    const slot = i % p;
    if (slots[slot] === '?') {
      slots[slot] = color;
    } else if (slots[slot] !== color) {
      return false;
    }
  }
  return true;
};

const shortestPattern = barcode => {
  for (let p = 1; p < barcode.length; p++) {
    if (fits(barcode, p)) return p;
  }
  return barcode.length;
};

const fn = () => {
  const barcode = tool.getLines('input.txt').map(line => line.trim()).join('');
  const total = shortestPattern(barcode);
  console.log(total);
};

fn();
