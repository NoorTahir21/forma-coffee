const fs = require('fs');

let code = fs.readFileSync('sablemoor_scene.js', 'utf8');

// Replace Brand name to FORMA
code = code.replace(/name:\s*"Sablemoor"/g, 'name: "FORMA"');
code = code.replace('"Sablemoor Black Oat Latte Vanilla Cream SLOW."', '"FORMA Black Oat Latte Vanilla Cream SLOW."');
code = code.replace('window.SABLEMOOR_TEXTURES', '(window.FORMA_TEXTURES || window.SABLEMOOR_TEXTURES)');

// Ensure THREE import supports window.THREE or dynamic import
code = code.replace('THREE = await import("three");', 'THREE = window.THREE || (await import("three"));');

// Support both textures/ and fallback
fs.writeFileSync('js/three-scene.js', code);
console.log('Successfully wrote js/three-scene.js, total length:', code.length);
