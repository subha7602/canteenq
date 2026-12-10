// Stand-in for a real frontend build: copies public/ into dist/
// and writes build info, so the pipeline has a build step to run.
const fs = require('node:fs');
const path = require('node:path');
const { version } = require('../package.json');

const root = path.join(__dirname, '..');
const dist = path.join(root, 'dist');

fs.rmSync(dist, { recursive: true, force: true });
fs.cpSync(path.join(root, 'public'), dist, { recursive: true });
fs.writeFileSync(
  path.join(dist, 'build-info.json'),
  JSON.stringify({ version, builtAt: new Date().toISOString() }, null, 2),
);

console.log(`Build complete: dist/ (version ${version})`);
