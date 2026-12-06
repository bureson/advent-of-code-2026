const fs = require('fs');

const readFile = fileName => {
  const res = fs.readFileSync(fileName, { encoding: 'utf-8' });
  return res;
};

const getLines = fileName => {
  const res = readFile(fileName);
  return res.split('\r\n').filter(line => line.length > 0);
};

const getMatrix = fileName => {
  const lines = getLines(fileName);
  return lines.map(line => line.split(''));
}

const onlyUnique = list => {
  return list.filter((value, index, self) => self.indexOf(value) === index);
};

module.exports = {
  getLines,
  readFile,
  getMatrix,
  onlyUnique
};