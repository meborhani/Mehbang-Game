const fs = require('fs');
const assert = require('assert');

const app = fs.readFileSync('games/zir-khaki/app.js', 'utf8');
const match = app.match(/const playerVault = actorIndex === 0 && \[([^\]]+)\]\.includes\(title\)/);

assert(match, 'player vault modal condition should exist');
const titles = match[1].match(/'[^']+'/g).map(value => value.slice(1, -1));
assert.deepStrictEqual(titles, ['خنجر', 'نعل', 'رند و نعل', 'نقشه'], 'map should show the active player vault');

console.log('zir map modal vault contract: PASS');
