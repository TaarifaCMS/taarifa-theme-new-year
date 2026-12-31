const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

test('theme.json conforms to Taarifa CMS Theme Engine contract', () => {
  const manifestPath = path.join(__dirname, '..', 'theme.json');
  const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));

  assert.equal(manifest.name, 'new-year');
  assert.equal(manifest.version, '1.0.3');
  assert.equal(manifest.fallbackTheme, 'default');
  assert.ok(Array.isArray(manifest.layoutRows) && manifest.layoutRows.length > 0);
  assert.match(manifest.primaryColor, /^#[0-9a-fA-F]{6}$/);
  assert.match(manifest.accentColor, /^#[0-9a-fA-F]{6}$/);
});

test('header override partial exists and is non-empty', () => {
  const headerPath = path.join(__dirname, '..', 'partials', 'header.ejs');
  const content = fs.readFileSync(headerPath, 'utf8');
  assert.ok(content.includes('ny-ribbon'));
});
