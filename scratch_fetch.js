const https = require('https');
const fs = require('fs');

function fetch(url) {
  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      // Handle redirects
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        let redirectUrl = res.headers.location;
        if (!redirectUrl.startsWith('http')) {
          const u = new URL(url);
          redirectUrl = u.origin + redirectUrl;
        }
        return resolve(fetch(redirectUrl));
      }
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => resolve({ status: res.statusCode, data, headers: res.headers }));
    }).on('error', reject);
  });
}

async function run() {
  try {
    const res = await fetch('https://limeduo.com/3d/sablemoor');
    console.log('HTTP Status:', res.status);
    fs.writeFileSync('sablemoor.html', res.data);
    console.log('Saved sablemoor.html. Length:', res.data.length);
  } catch (err) {
    console.error('Error fetching:', err);
  }
}

run();
