const fs = require('fs');
const content = fs.readFileSync('textures.pack.js', 'utf8');
console.log('textures.pack.js length:', content.length);
// Check keys or variable names defined
const vars = content.match(/(?:window\.[a-zA-Z0-9_]+|var [a-zA-Z0-9_]+|const [a-zA-Z0-9_]+)/g);
console.log('Vars:', vars ? [...new Set(vars)].slice(0, 10) : 'none');

// Look for data URLs or image names
const keys = content.match(/["'][a-zA-Z0-9_\-\.\/]+\.(?:png|webp|jpg)["']/g);
console.log('Keys:', keys ? [...new Set(keys)] : 'none');
