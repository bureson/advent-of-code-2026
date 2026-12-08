const tool = require('../tool');

const fn = () => {
  const points = {};
  const lines = tool.getLines('input.txt');

  const traverse = (line) => {
    if (line.includes('is at')) {
      const [point, coords] = line.split(' is at ');
      const [x, y] = coords.split(',').map(Number);
      points[point] = { x, y };
    } else if (line.includes('from')) {
      const [point, instructions] = line.split(' is ');
      const [distance, target] = instructions.split(' from ');
      const targetLine = lines.find(l => l.startsWith(`${target} is`));
      traverse(targetLine);
      const [dx, dy] = distance.split(',').map(Number);
      points[point] = { x: points[target].x + dx, y: points[target].y + dy };
    } else if (line.includes('between')) {
      const [point, instructions] = line.split(' is between ');
      const [target1, target2] = instructions.split(' and ');
      const targetLine1 = lines.find(l => l.startsWith(`${target1} is`));
      const targetLine2 = lines.find(l => l.startsWith(`${target2} is`));
      traverse(targetLine1);
      traverse(targetLine2);
      points[point] = {
        x: (points[target1].x + points[target2].x) / 2,
        y: (points[target1].y + points[target2].y) / 2
      };
    } else {
      throw new Error(`Unknown instruction: ${line}`);
    }
  };
  const shovel = lines.find(line => line.startsWith('SHOVEL'));
  traverse(shovel);
  console.log(`SHOVEL is at (${points['SHOVEL'].x}, ${points['SHOVEL'].y})`);
};

fn();