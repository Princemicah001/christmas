const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const output = path.join(root, 'dist');
const required = ['index.html', 'joy-to-the-world.mp3', 'preview.png'];

for (const file of required) {
  const source = path.join(root, file);
  if (!fs.existsSync(source)) {
    throw new Error(`Missing required static asset: ${file}. Add the complete site files before deploying.`);
  }
}

fs.rmSync(output, { recursive: true, force: true });
fs.mkdirSync(output, { recursive: true });

for (const file of required) {
  fs.copyFileSync(path.join(root, file), path.join(output, file));
}

console.log('Built Christmas greeting into dist/');
