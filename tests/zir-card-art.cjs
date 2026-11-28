const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');

const root = path.resolve(__dirname, '..');
const app = fs.readFileSync(path.join(root, 'games', 'zir-khaki', 'app.js'), 'utf8');

const cardStart = app.indexOf('function cardMarkup(');
const cardEnd = app.indexOf('function log(', cardStart);
assert.ok(cardStart >= 0 && cardEnd > cardStart, 'cardMarkup should remain a named rendering function');
const cardMarkup = app.slice(cardStart, cardEnd);
assert.doesNotMatch(cardMarkup, /mini-name/, 'cardMarkup must not add a duplicate printed card name');
assert.match(cardMarkup, /assets\/cards\/\$\{card\.type\}\.webp/, 'cardMarkup must keep rendering the card artwork');

console.log('zir card artwork name contract: PASS');
