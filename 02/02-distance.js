const tool = require('../tool.js');

const fn = () => {
  const colors = 'roygbv';
  const program = tool.readFile('input.txt').trim();

  // Order doesn't matter in part 2, only how many of each color we have.
  const counts = [0, 0, 0, 0, 0, 0];
  program.split('').forEach(step => counts[colors.indexOf(step)]++);

  // Distance from color `from` to the next waypoint of color `to` (same color = 6).
  const dist = (from, to) => ((to - from + 5) % 6) + 1;

  let position = 0;
  let distance = 0;
  for (let i = 0; i < program.length; i++) {
    // Greedily pick the remaining color that moves the robot furthest.
    let best = -1;
    let bestDist = 0;
    for (let color = 0; color < 6; color++) {
      if (counts[color] > 0 && dist(position, color) > bestDist) {
        best = color;
        bestDist = dist(position, color);
      }
    }
    counts[best]--;
    distance += bestDist;
    position = best;
  }
  console.log(distance);
};

fn();
