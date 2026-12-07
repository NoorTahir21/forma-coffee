const fs = require('fs');
const code = fs.readFileSync('js/three-scene.js', 'utf8');

// Find where bottle mesh or geometry is created
const lines = code.split('\n');
lines.forEach((line, i) => {
  if (line.includes('LatheGeometry') || line.includes('createBottle') || line.includes('makeBottle') || line.includes('buildBottle') || line.includes('bottleMesh')) {
    console.log(`Line ${i+1}: ${line.slice(0, 100)}`);
  }
});
