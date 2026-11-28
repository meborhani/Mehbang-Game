const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');

const root = path.resolve(__dirname, '..');
const script = fs.readFileSync(path.join(root, 'kahroba-power-save.js'), 'utf8');
const index = fs.readFileSync(path.join(root, 'index.html'), 'utf8');

assert.match(index, /kahroba-power-save\.js/, 'power-save script must be loaded by the hub');
assert.match(script, /kb_poll/, 'poll responses must be throttled');
assert.match(script, /payload\.op\s*===\s*['"]tick['"]/, 'tick requests must be throttled');
assert.match(script, /document\.hidden/, 'background tabs must use a lower activity budget');
assert.match(script, /2500/, 'visible Kahroba polling must not run faster than 2.5 seconds');
assert.match(script, /6000/, 'hidden Kahroba polling must use a slower budget');
assert.match(script, /mb-kb-low-power/, 'decorative animations must have a low-power mode');
assert.match(script, /delay === 200 \|\| delay === 400/, 'high-frequency UI timers must be capped');

console.log('kahroba online power budget contract: PASS');
