const fs = require('fs');
const assert = require('assert');

const html = fs.readFileSync('index.html', 'utf8');
const modalStart = html.indexOf('kb-dcm');

assert(modalStart >= 0, 'kahroba discard modal markup should exist');
assert(html.includes('kb-dct'), 'discard modal should explain the extra gems');
assert(html.includes('.kx-me{position:relative}'), 'discard modal should anchor to the player board');
assert(html.includes('.kb-dcm{position:absolute;'), 'discard modal should float above the player board');
assert(!html.includes('kb-dcrsv'), 'discard modal should not duplicate the reserved-card row');

console.log('kahroba discard modal contract: PASS');
