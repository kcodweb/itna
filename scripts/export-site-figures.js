// Export the example figures used on the project site (assets/img/) from the real builder.
// Only the builder's built-in synthetic sample is used.
// Usage: node scripts/export-site-figures.js
const { JSDOM } = require('jsdom');
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'app', 'index.html'), 'utf8');
const out = path.join(root, 'assets', 'img');
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

(async () => {
  const dom = new JSDOM(html, { runScripts: 'dangerously', pretendToBeVisual: true, url: 'https://example.org/' });
  const w = dom.window, d = w.document;
  w.scrollTo = () => {};
  let blob = null;
  w.HTMLAnchorElement.prototype.click = function () {};
  w.URL.createObjectURL = (b) => { blob = b; return 'blob:site'; };
  const read = (b) => new Promise((res) => { const fr = new w.FileReader(); fr.onload = () => res(fr.result); fr.readAsText(b); });
  fs.mkdirSync(out, { recursive: true });
  // The builder's own SVG export: literal colours, tooltips as <title>. The font import is dropped because
  // a figure shown as an image cannot load web fonts anyway.
  const save = async (name) => {
    blob = null;
    d.querySelector('#dl-svg').click();
    await wait(80);
    // jsdom's serialiser writes xmlns twice on each <svg> tag; keep the first copy of each attribute so the
    // file is valid XML (browsers refuse to show an invalid SVG as an image).
    const svg = (await read(blob))
      .replace(/<style>@import[^<]*<\/style>/, '')
      .replace(/<svg\b[^>]*>/g, (tag) => { const seen = new Set(); return tag.replace(/\s([\w:-]+)="[^"]*"/g, (a, n) => (seen.has(n) ? '' : (seen.add(n), a))); });
    fs.writeFileSync(path.join(out, name + '.svg'), svg);
    console.log('wrote assets/img/' + name + '.svg');
  };
  const mode = async (m) => { d.querySelector(`.arrows [data-e="${m}"]`).click(); await wait(100); };
  const frame = async (f) => { d.querySelector(`#frames [data-f="${f}"]`).click(); await wait(100); };

  await wait(400);
  d.querySelector('#sample').click();
  await wait(300);
  await mode('swell');
  await save('sample-timeline');
  d.querySelector('#kp').click(); await wait(100);
  await save('sample-keypoints');
  d.querySelector('#kp').click(); await wait(100);
  for (const f of [0, 2, 5]) { await frame(f); await save('sample-frame-' + (f + 1)); }
  await frame(-1);
  await mode('colour'); await save('sample-colour'); await mode('swell');

  process.exit(0);
})();
