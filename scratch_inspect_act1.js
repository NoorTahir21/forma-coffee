const fs = require('fs');
const content = fs.readFileSync('brisa_dump.html', 'utf8');

// Find text around HomeAct1
const idx = content.indexOf('HomeAct1');
if (idx !== -1) {
  console.log('Snippet around HomeAct1:');
  console.log(content.slice(idx - 200, idx + 1000).replace(/<style[\s\S]*?<\/style>/gi, ''));
} else {
  console.log('HomeAct1 not found');
}
