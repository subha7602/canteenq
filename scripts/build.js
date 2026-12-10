// Frontend build: copies public/ into dist/, adds the browser copy
// of the menu and bill code, and writes build info. dist/ is a
// complete static site, which CD publishes to GitHub Pages.
const fs = require('node:fs');
const path = require('node:path');
const { version } = require('../package.json');
const { browserScript } = require('../src/bundle');

const root = path.join(__dirname, '..');
const dist = path.join(root, 'dist');

fs.rmSync(dist, { recursive: true, force: true });
fs.cpSync(path.join(root, 'public'), dist, { recursive: true });
fs.writeFileSync(path.join(dist, 'canteenq.js'), browserScript());
fs.writeFileSync(
  path.join(dist, 'build-info.json'),
  JSON.stringify({ version, builtAt: new Date().toISOString() }, null, 2),
);

console.log(`Build complete: dist/ (version ${version})`);
