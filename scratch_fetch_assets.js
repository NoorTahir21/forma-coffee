const https = require('https');
const fs = require('fs');

function fetch(url, dest) {
  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        let redirectUrl = res.headers.location;
        if (!redirectUrl.startsWith('http')) {
          const u = new URL(url);
          redirectUrl = u.origin + redirectUrl;
        }
        return resolve(fetch(redirectUrl, dest));
      }
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        fs.writeFileSync(dest, data);
        console.log('Saved ' + dest + ', length: ' + data.length);
        resolve(data);
      });
    }).on('error', reject);
  });
}

async function run() {
  await fetch('https://limeduo.com/3d/sablemoor/scene.js', 'sablemoor_scene.js');
  await fetch('https://limeduo.com/3d/sablemoor/scene.css', 'sablemoor_scene.css');
}

run();
