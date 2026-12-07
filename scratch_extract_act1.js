const fs = require('fs');
const content = fs.readFileSync('brisa_dump.html', 'utf8');

const startStr = 'data-framer-name="HomeAct1"';
const idx = content.indexOf(startStr);
if (idx !== -1) {
  // find closing section
  const endIdx = content.indexOf('</section>', idx);
  console.log('HomeAct1 length:', endIdx - idx);
  const snippet = content.slice(idx, endIdx + 10);
  fs.writeFileSync('scratch_brisa_act1.html', snippet);
  console.log('Saved to scratch_brisa_act1.html');
}
