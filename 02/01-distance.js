const tool = require('../tool.js');

const fn = () => {
  let position = 0;
  const initialInstruction = 'roygbv';
  const program = tool.readFile('input.txt').trim();
  const steps = program.split('');
  const instruction = Array.from(Array(program.length + 1).keys()).map(i => initialInstruction).join('');
  const distance = steps.reduce((sum, step) => {
    const instructionLeft = instruction.slice(position + 1);
    const stepIndex = instructionLeft.indexOf(step);
    position = position + 1 + stepIndex;
    return sum + stepIndex + 1;
  }, 0);
  console.log(distance);
};

fn();