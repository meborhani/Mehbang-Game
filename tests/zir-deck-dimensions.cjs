const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');

const css = fs.readFileSync(path.join(__dirname, '..', 'games', 'zir-khaki', 'styles.css'), 'utf8');

assert.match(css, /\.deck-card,\.last-draw\{width:clamp\(86px,15vw,126px\);aspect-ratio:\.63\}/,
  'deck cards must share the base dimensions with the revealed card');
assert.match(css, /@media\(min-width:760px\)\{\.deck-card,\.last-draw\{width:130px;aspect-ratio:\.63\}\}/,
  'deck cards must share the desktop dimensions with the revealed card');
assert.match(css, /@media\(max-width:650px\)\{\.deck-card,\.last-draw\{width:clamp\(58px,17vw,69px\);height:106px;aspect-ratio:auto\}\}/,
  'deck cards must share the mobile dimensions with the revealed card');
assert.match(css, /@media\(max-width:380px\)\{\.deck-card,\.last-draw\{width:clamp\(58px,17vw,69px\);height:94px;aspect-ratio:auto\}\}/,
  'deck cards must share the narrow-mobile dimensions with the revealed card');

console.log('zir deck dimensions contract: PASS');
