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

const main=readFileSync(new URL('../src/main.js',import.meta.url),'utf8');
test('review: Uriel and priest are distinct boss encounters',()=>{
 assert.match(roster,/uriel_boss: base\(\{[^\n]*boss: true[^\n]*fig\('nm_mx_uriel',/);
 assert.match(roster,/priest_boss: base\(\{[^\n]*boss: true[^\n]*fig\('nm_priest',/);
 assert.match(roster,/at\('mines', 'uriel_boss'/);
 assert.match(roster,/at\('darkwood', 'priest_boss'/);
});
test('review: pirate NPC survives density filtering and zombie names follow review',()=>{
 assert.match(roster,/T\('r_pirate', 'nm_mx_pirate'[^\n]*essential: true/);
 assert.match(main,/d\.statue \|\| d\.essential/);
 for(const name of ['Однорукий зомбі','Зомбі-турист','Мутант-зомбі'])assert.ok(roster.includes("n: '"+name+"'"));
});

test('review: veteran is hostile in Darkwood and mutant retains quest identity',()=>{assert.match(roster,/veteran_bandit: base\(\{[^\n]*aggro: 12[^\n]*fig\('nm_mx_ch05',1\.85\)/);assert.match(roster,/at\('darkwood', 'veteran_bandit'/);assert.doesNotMatch(roster,/T\('r_ch05'/);assert.match(rpg,/ghoul: \{ n: 'Мутант'/);assert.match(rpg,/id: 'q_dghoul'[^\n]*target: \['ghoul', 'wraith'\]/);});
