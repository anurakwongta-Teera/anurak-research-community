import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import assert from 'node:assert/strict';
import './check-statlab.mjs';
const base = '/anurak-research-community/';
const routes = [
  '',
  'about/',
  'research/',
  'laboratory/',
  'community/',
  'publications/',
  'news/',
  'learning/',
  'statlab/',
  'contact/',
];
const bilingualRoutes=routes.filter(r=>r!=='statlab/').map(r=>'th/'+r);
for (const route of [...routes,...bilingualRoutes])
  assert(
    existsSync(join('dist', route, 'index.html')),
    `Missing route: ${route}`,
  );
function walk(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((f) =>
    f.isDirectory() ? walk(join(dir, f.name)) : [join(dir, f.name)],
  );
}
// Google's verification document is a static ownership token, not a rendered page.
// Verify its exact content separately; retain all checks for actual HTML pages.
const verificationFile = join('dist', 'google48644f5f0489ffe7.html');
assert.equal(
  readFileSync(verificationFile, 'utf8').trim(),
  'google-site-verification: google48644f5f0489ffe7.html',
  'Google Search Console verification token must match',
);
// StatLab is a Thai-first standalone application with dynamic headings; check-statlab.mjs verifies it separately.
const statlabFile = join('dist', 'statlab', 'index.html');
const files = walk('dist').filter((f) => f.endsWith('.html') && f !== verificationFile && f !== statlabFile);
for (const file of files) {
  const html = readFileSync(file, 'utf8');
  assert.equal(
    (html.match(/<h1[ >]/g) || []).length,
    1,
    `${file}: exactly one h1`,
  );
  assert(html.includes(file.startsWith('dist/th/')?'lang="th"':'lang="en"'), `${file}: language`);
  if(!file.includes('404')) {
    const paired = file.startsWith('dist/th/')?file.replace('dist/th/','dist/') : file.replace('dist/','dist/th/');
    assert(existsSync(paired), `${file}: translation route missing ${paired}`);
    assert(html.includes('hreflang="th"')&&html.includes('hreflang="en"'), `${file}: language alternates`);
  }
  assert(
    !html.includes('Replace with a verified publication title'),
    'Draft content leaked',
  );
  assert(!html.includes('undefined'), `${file}: undefined output`);
  for (const [tag] of html.matchAll(/<img\b[^>]*>/g)) {
    assert(
      /alt="[^"]+"/.test(tag),
      `${file}: image needs descriptive alt text`,
    );
    const source = tag.match(/src="([^"]+)"/)?.[1];
    assert(source?.startsWith(base), `${file}: images must be hosted locally`);
    const image = readFileSync(join('dist', source.slice(base.length)));
    assert(image.length > 100, `${file}: empty image: ${source}`);
    if (source.endsWith('.jpg'))
      assert(
        image[0] === 255 && image[1] === 216,
        `${file}: invalid JPEG: ${source}`,
      );
  }
  for (const [, value] of html.matchAll(/(?:href|src)="([^"#]+)"/g)) {
    if (/^(https?:|mailto:|data:)/.test(value)) continue;
    assert(value.startsWith(base), `${file}: missing base prefix: ${value}`);
    const path = decodeURIComponent(value.split(/[?#]/)[0].slice(base.length));
    assert(
      existsSync(
        join('dist', path, path.endsWith('/') || !path ? 'index.html' : ''),
      ),
      `${file}: broken link ${value}`,
    );
  }
}
assert(
  !existsSync('dist/publications/example-draft/index.html'),
  'Draft detail page leaked',
);
console.log(
  `Passed: ${routes.length+bilingualRoutes.length} required routes; ${files.length} pages checked for links, headings, language, and draft exclusion.`,
);
