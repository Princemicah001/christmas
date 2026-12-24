const fs = require('node:fs');
const path = require('node:path');
const zlib = require('node:zlib');

const root = path.resolve(__dirname, '..');
const output = path.join(root, 'dist');
const source = path.join(root, 'assets-src');

function encodedParts(prefix) {
  const parts = fs.readdirSync(source)
    .filter((name) => name.startsWith(prefix) && name.endsWith('.b64'))
    .sort((a, b) => a.localeCompare(b, 'en', { numeric: true }));
  if (!parts.length) throw new Error(`No asset parts found for ${prefix}`);
  return parts.map((name) => fs.readFileSync(path.join(source, name), 'utf8').trim()).join('');
}

fs.rmSync(output, { recursive: true, force: true });
fs.mkdirSync(output, { recursive: true });

const htmlGzip = Buffer.from(encodedParts('index-'), 'base64');
fs.writeFileSync(path.join(output, 'index.html'), zlib.gunzipSync(htmlGzip));
fs.writeFileSync(path.join(output, 'joy-to-the-world.mp3'), Buffer.from(encodedParts('audio-'), 'base64'));
fs.writeFileSync(path.join(output, 'preview.png'), Buffer.from(encodedParts('preview-'), 'base64'));

console.log('Built Christmas greeting into dist/');
