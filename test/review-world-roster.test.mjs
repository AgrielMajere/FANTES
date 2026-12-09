import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const roster=readFileSync(new URL('../src/roster.js',import.meta.url),'utf8');
const wild=readFileSync(new URL('../src/wild.js',import.meta.url),'utf8');
const rpg=readFileSync(new URL('../src/rpg.js',import.meta.url),'utf8');
test('review: cemetery lich has distinct identity, approved body and cemetery spawn',()=>{
 assert.match(roster,/cemetery_lich: base\(\{[^\n]*boss: true[^\n]*fig\('nm_lich', 2\.2\)/);
 assert.match(roster,/at\('ruins', 'cemetery_lich', 9, -15/);
 assert.match(wild,/type: 'lich'/);
 assert.match(rpg,/target: \['lich'\]/);
});
test('review: dwarf adventurer appears as a northern hostile mob',()=>{
 assert.match(roster,/dwarf_bandit: base\(\{[^\n]*aggro: 12[^\n]*fig\('nm_dwarf_adv', 1\.35\)/);
 assert.match(roster,/ring\('mines', 'dwarf_bandit', 3/);
 assert.doesNotMatch(roster,/ring\('dwarves', 'dwarf_bandit'/);
});
