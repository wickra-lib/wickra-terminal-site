// Every indicator count this site states, checked against the repository that
// owns it.
//
// The site restates a number it does not own: how many of the Wickra indicators
// the terminal reaches. Nothing checked it, and it drifted -- it went stale twice
// over, sat at 460 while the repository said 457, and was only ever noticed by hand.
//
// The terminal guards its own copies with a marker and a test; this is the same
// idea across a repository boundary. The marker is the source here too, so the
// terminal's README stays the single place the number is decided.
//
// Run: node scripts/check-indicator-counts.mjs

const TERMINAL_README =
  'https://raw.githubusercontent.com/wickra-lib/wickra-terminal/main/README.md';

// A three-digit number on a line that mentions an indicator. Deliberately not a
// list of line numbers: the wording here changes more often than the fact does.
const COUNT = /\b(\d{3})\b(?=[^\n]*indicator)/gi;

// The files that state the terminal's count.
const FILES = ['.vitepress/config.ts', 'about.md', 'index.md'];

async function text(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${url} -> HTTP ${res.status}`);
  return res.text();
}

const readme = await text(TERMINAL_README);

const marker = readme.match(/<!--indicator-count-->(\d+)<!--\/indicator-count-->/);
if (!marker) {
  throw new Error('the terminal README no longer carries an indicator-count marker');
}
const expected = marker[1];
console.log(`terminal: ${expected}`);

const { readFileSync } = await import('node:fs');
let checked = 0;
const wrong = [];

for (const path of FILES) {
  const lines = readFileSync(path, 'utf8').split('\n');
  lines.forEach((line, i) => {
    for (const m of line.matchAll(COUNT)) {
      checked += 1;
      if (m[1] !== expected) {
        wrong.push(`${path}:${i + 1} says ${m[1]}, the terminal has ${expected}`);
      }
    }
  });
}

if (checked === 0) {
  throw new Error('no indicator counts found to check; the phrasing moved');
}
console.log(`checked ${checked} stated counts`);
if (wrong.length) {
  console.error('\n' + wrong.join('\n'));
  process.exit(1);
}
