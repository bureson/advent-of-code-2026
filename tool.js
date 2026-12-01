const fs = require('fs');

const readFile = fileName => {
  const res = fs.readFileSync(fileName, { encoding: 'utf-8' });
  return res;
};

const getLines = fileName => {
  const res = readFile(fileName);
  return res.split('\r\n').filter(line => line.length > 0);
};

module.exports = {
  getLines,
  readFile
};