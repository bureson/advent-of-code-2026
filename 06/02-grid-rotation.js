const tool = require('../tool');

const fn = () => {
  const connectionMap = {};
  const lines = tool.getLines('input.txt');
  const parseLine = line => {
    const [point, connections] = line.split('-');
    const connectionList = connections.split(',');
    const existingConns = connectionMap[point] || [];
    connectionMap[point] = tool.onlyUnique([...existingConns, ...connectionList]);
    for (const connection of connectionList) {
      const existingConns = connectionMap[connection] || [];
      connectionMap[connection] = tool.onlyUnique([...existingConns, point]);
    }
  };
  for (const line of lines) {
    parseLine(line);
  }
  const corners = Object.keys(connectionMap).filter(point => connectionMap[point].length === 2);
  const sides = Object.keys(connectionMap).filter(point => connectionMap[point].length === 3);
  const sideLength = sides.length / 4 + 2;
  
  const grid = Array.from(Array(sideLength).keys()).map(_ => Array.from(Array(sideLength).keys()).map(_ => []));
  for (let i = 0; i < sideLength; i++) {
    for (let j = 0; j < sideLength; j++) {
      if (i === 0 && j === 0) {
        grid[i][j] = corners[0];
        continue;
      }
      const gridList = grid.flatMap(row => row);
      const point = Object.keys(connectionMap).find(point => {
        const connections = connectionMap[point];
        const getExpectedConnectionLength = () => {
          switch (i) {
            case 0:
            case sideLength - 1:
              return j === 0 || j === sideLength - 1 ? 2 : 3;
            default:
              return j === 0 || j === sideLength - 1 ? 3 : 4;
          }
        };
        const exptectedConnectionLength = getExpectedConnectionLength();
        const adjacentPoints = [grid[i - 1]?.[j], grid[i]?.[j - 1]].filter(Boolean);
        const missingInGrid = !gridList.includes(point);
        return missingInGrid && connections.length === exptectedConnectionLength && adjacentPoints.every(adjacentPoint => connections.includes(adjacentPoint));
      });
      grid[i][j] = point;
    }
  }
  // Note: experimenting with grid showed that the Y axis is flipped against the correct orientation
  // and the points are shifted by 20 in the Y axis and 26 in the X axis
  grid.reverse();
  for (let i = 0; i < sideLength; i++) {
    for (let j = 0; j < sideLength; j++) {
      const point = grid[i][j];
      if (['1', '2', '3', '2026'].includes(point)) console.log({ point, i: i + 20, j: j + 26 });
    }
  }
};

fn();