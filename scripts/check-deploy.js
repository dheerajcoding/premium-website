/**
 * Pre-deploy checks: broken local asset paths referenced in HTML.
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const htmlFiles = [];

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory() && entry.name !== 'node_modules' && entry.name !== '.git') walk(full);
    else if (entry.isFile() && entry.name.endsWith('.html')) htmlFiles.push(full);
  }
}

walk(ROOT);

const attrRe = /(?:src|href)=["']([^"']+)["']/g;
const errors = [];

for (const file of htmlFiles) {
  const content = fs.readFileSync(file, 'utf8').replace(/<!--[\s\S]*?-->/g, '');
  const baseDir = path.dirname(file);
  let match;
  while ((match = attrRe.exec(content)) !== null) {
    const raw = match[1];
    if (
      raw.startsWith('http') ||
      raw.startsWith('//') ||
      raw.startsWith('data:') ||
      raw.startsWith('tel:') ||
      raw.startsWith('mailto:') ||
      raw.startsWith('#') ||
      raw.startsWith('https://wa.me')
    ) {
      continue;
    }
    const normalized = raw.split('#')[0].split('?')[0];
    if (!normalized || normalized.endsWith('.html')) continue;
    const target = path.resolve(baseDir, normalized);
    if (!fs.existsSync(target)) {
      errors.push(`${path.relative(ROOT, file)} → ${raw}`);
    }
  }
}

if (errors.length) {
  console.error('Deploy check failed. Missing assets:\n');
  errors.forEach((e) => console.error('  -', e));
  process.exit(1);
}

console.log(`Deploy check passed (${htmlFiles.length} HTML files, assets OK).`);
