import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import site from '../config/site.config.json' with { type: 'json' };

const read = (path) => readFileSync(new URL('../' + path, import.meta.url), 'utf8');

test('only the three pages exist', () => {
  assert.deepEqual(readdirSync(new URL('../src/pages/', import.meta.url)).sort(), ['here.astro', 'hi.astro', 'policy.astro']);
});

test('/hi only asks to open /here in the phone browser', () => {
  const hi = read('src/pages/hi.astro');
  assert.match(hi, /'\/here'/);
  assert.match(hi, /data-target=\{next\}/);
  assert.match(hi, /inApp=\{false\}/);
  assert.match(hi, /canonicalPath="\/hi"/);
  assert.match(hi, /privacyHref="\/policy"/);
  assert.doesNotMatch(hi, /bouncy|ProfileCard|destination/i);
  const bridge = read('public/bridge.js');
  assert.match(bridge, /location\.replace\(target\)/);
  assert.match(bridge, /intent:\/\//);
  assert.match(bridge, /instagram:\/\/extbrowser/);
});

test('/here shows the photo and leads to the test video', () => {
  const here = read('src/pages/here.astro');
  assert.match(here, /ProfileCard second=\{true\}/);
  assert.match(here, /const destination = 'https:\/\/www\.youtube\.com\/watch\?v=dQw4w9WgXcQ';/);
  assert.match(here, /href=\{destination\}/);
  assert.match(here, /canonicalPath="\/here"/);
  assert.match(here, /privacyHref="\/policy"/);
  assert.match(read('src/pages/policy.astro'), /canonicalPath="\/policy" backHref="\/hi"/);
});

test('pages and privacy page name no platform', () => {
  const text = ['src/pages/hi.astro', 'src/pages/here.astro', 'src/pages/policy.astro', 'src/components/NeutralPrivacy.astro', 'src/components/ProfileCard.astro', 'src/components/Layout.astro', 'src/components/Footer.astro'].map(read).join('\n')
    .replaceAll('https://www.youtube.com/watch?v=dQw4w9WgXcQ', '');
  assert.doesNotMatch(text, /SocialIcons|instagram|tiktok|snapchat|bouncy|fanvue|vercel\b(?!\/insights)|youtube/i);
});

test('config and headers', () => {
  assert.equal(site.dominio, 'https://lucry.online');
  assert.equal(site.foto_a, '/lucrezia.jpg');
  const v = JSON.parse(read('vercel.json'));
  assert.deepEqual(v.redirects, [{ source: '/', destination: '/hi', permanent: false }]);
  assert.match(JSON.stringify(v.headers), /script-src 'self';/);
  assert.match(read('astro.config.mjs'), /_astro\/_slug_\.\[hash\]\[extname\]/);
});
