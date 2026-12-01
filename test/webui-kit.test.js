import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const web = new URL('../web/', import.meta.url);
const read = name => readFile(new URL(name, web), 'utf8');
const html = await read('index.html');
const script = await read('admin.js');
const sprite = await read('kit/icons.js');

test("the admin page loads Snille's WebUI Kit and its icon sprite", async () => {
  assert.match(html, /<html lang="en" data-skin="snille">/);
  assert.match(html, /<script src="\/kit\/snille-theme\.js"><\/script>/);
  assert.match(html, /<link rel="stylesheet" href="\/kit\/snille\.css">\s*<link rel="stylesheet" href="style\.css">/);
  assert.match(html, /<script src="\/kit\/icons\.js"><\/script>/);
  assert.match(await read('kit/VERSION'), /^\d+\.\d+\.\d+\s*$/);
});

test("the favicons are the kit's printer on the accent plate", async () => {
  assert.match(html, /<link rel="icon" href="\/favicon\.ico" sizes="48x48">/);
  assert.match(html, /<link rel="icon" href="\/favicon\.svg" type="image\/svg\+xml">/);
  assert.match(html, /<link rel="apple-touch-icon" href="\/apple-touch-icon\.png">/);
  assert.match(await read('favicon.svg'), /<svg [^>]*viewBox="0 0 32 32"/);
});

// A missing icon draws nothing and raises no error, so check every name used.
test('every icon the page uses is in the kit sprite', () => {
  const used = new Set([...html.matchAll(/#lucide-([a-z0-9-]+)/g), ...script.matchAll(/#lucide-([a-z0-9-]+)/g)].map(m => m[1]));
  assert.ok(used.size > 0);
  assert.deepEqual([...used].filter(name => !sprite.includes(`id=\\"lucide-${name}\\"`)), []);
});

test('the page keeps no colours of its own', async () => {
  const css = await read('style.css');
  assert.doesNotMatch(css, /:root|--bg:|prefers-color-scheme/);
  // Only the label preview may be white: it shows the paper.
  assert.deepEqual(css.match(/#[0-9a-f]{3,6}\b/gi), ['#fff']);
});
