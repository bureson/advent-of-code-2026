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

  // The grid built above has the right shape, but it starts from an arbitrary corner, so it can be
  // rotated, mirrored and shifted compared to the correct placement.
  //
  // A square grid has only 8 orientations (4 rotations, each optionally mirrored), so we can try them all:
  // 1. Transform the positions with one of the orientations.
  // 2. Calculate the shift that puts light 1 on its target.
  // 3. If the same shift also puts lights 2 and 3 on their targets, the orientation is correct.
  //
  // Exactly one orientation matches, because the three targets don't lie on a single line. If they did,
  // mirroring the grid along that line would keep all three lights in place.
  const targets = { 1: [47, 30], 2: [29, 59], 3: [56, 35] };

  const positions = {};
  grid.forEach((row, i) => row.forEach((point, j) => { positions[point] = [i, j]; }));

  // All sign combinations, without and with swapped axes. Negative coordinates are fine, the shift corrects them.
  const flips = [
    ([x, y]) => [x, y],
    ([x, y]) => [-x, y],
    ([x, y]) => [x, -y],
    ([x, y]) => [-x, -y],
    ([x, y]) => [y, x],
    ([x, y]) => [-y, x],
    ([x, y]) => [y, -x],
    ([x, y]) => [-y, -x]
  ];

  for (const flip of flips) {
    const [x, y] = flip(positions[1]);
    // Rotating and mirroring keep distances, so one light is enough to determine the shift of the whole grid
    const [dx, dy] = [targets[1][0] - x, targets[1][1] - y];
    const place = point => {
      const [x, y] = flip(positions[point]);
      return [x + dx, y + dy];
    };
    const matches = Object.keys(targets).every(point => place(point).join() === targets[point].join());
    if (matches) console.log(place(2026).join());
  }
};

fn();
