const fs = require('fs');
const content = fs.readFileSync('brisa_dump.html', 'utf8');

const divs = content.match(/data-framer-name="([^"]+)"/g);
console.log('Framer names:', divs ? [...new Set(divs)].slice(0, 40) : 'none');

// Find all img tags and their context
const imgMatches = [];
const imgRegex = /<img[^>]+src="([^"]+)"[^>]*alt="([^"]*)"[^>]*>/gi;
let m;
while ((m = imgRegex.exec(content)) !== null) {
  imgMatches.push({ src: m[1], alt: m[2] });
}
console.log('Images found:', imgMatches.length);
console.log(imgMatches.slice(0, 20));
