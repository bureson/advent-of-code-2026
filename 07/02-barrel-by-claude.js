const tool = require('../tool');

// Every line is an equation:
//   A is at 5,7            =>  A = 5,7          =>  { A: 1, x: 5, y: 7 }
//   B is +1,-2 from A      =>  B - A = +1,-2    =>  { B: 1, A: -1, x: 1, y: -2 }
//   C is between A and B   =>  2C - A - B = 0,0 =>  { C: 2, A: -1, B: -1, x: 0, y: 0 }
//
// We keep removing points from the equations until we get one where only X is left.
const parseLine = line => {
  if (line.includes(' is at ')) {
    const [point, coords] = line.split(' is at ');
    const [x, y] = coords.split(',').map(Number);
    return { [point]: 1, x, y };
  } else if (line.includes(' from ')) {
    const [point, instructions] = line.split(' is ');
    const [distance, target] = instructions.split(' from ');
    const [x, y] = distance.split(',').map(Number);
    return { [point]: 1, [target]: -1, x, y };
  } else if (line.includes(' between ')) {
    const [point, instructions] = line.split(' is between ');
    const [target1, target2] = instructions.split(' and ');
    return { [point]: 2, [target1]: -1, [target2]: -1, x: 0, y: 0 };
  } else {
    throw new Error(`Unknown instruction: ${line}`);
  }
};

const getPoints = equation => Object.keys(equation).filter(key => key !== 'x' && key !== 'y');

// Subtracts the other equation as many times as needed for the point to disappear
const removePoint = (equation, point, otherEquation) => {
  const times = equation[point] / otherEquation[point];
  for (const key of Object.keys(otherEquation)) {
    equation[key] = (equation[key] || 0) - times * otherEquation[key];
  }
  for (const key of getPoints(equation)) {
    if (Math.abs(equation[key]) < 1e-9) delete equation[key]; // Not exactly 0 because of rounding
  }
};

const fn = () => {
  const equations = {}; // For each point, the equation we use to remove it
  const lines = tool.getLines('input.txt');

  for (const line of lines) {
    const equation = parseLine(line);

    let point = getPoints(equation).find(p => equations[p]);
    while (point) {
      removePoint(equation, point, equations[point]);
      point = getPoints(equation).find(p => equations[p]);
    }

    const newPoint = getPoints(equation).find(p => p !== 'X');
    if (newPoint) {
      equations[newPoint] = equation;
    } else if (equation.X) {
      console.log(`X is at (${equation.x / equation.X}, ${equation.y / equation.X})`);
      return;
    }
  }
};

fn();
