const assert=require('node:assert/strict');
const {createGame,hasCanvas}=require('./runtime-harness.cjs');
if(!hasCanvas)throw Error('Completion regression tests require @napi-rs/canvas');
(async()=>{
 const game=await createGame();game.click('start');
 for(const route of ['mountain','vineyards','carmelo','mooncoast','olivepass']){
  game.qa.teleport({route,distance:3000,speed:0});assert.equal(game.qa.snapshot().state.route,route);
  assert(game.elements.get('stop').classList.contains('hidden'),'coastal postcard must not appear on other roads');
 }
 game.qa.teleport({route:'coast',distance:2900,speed:0});
 assert(!game.elements.get('stop').classList.contains('hidden'));
 game.click('postcard');assert(game.qa.snapshot().state.postcard);
 game.qa.teleport({distance:7000});assert(game.elements.get('stop').classList.contains('hidden'));
 game.storage.setItem=()=>{throw Error('quota')};
 game.qa.teleport({distance:1030,speed:0});game.click('collectMemory');
 assert.equal(game.qa.snapshot().journal.memories.length,1);
 game.click('journal');game.click('backupExport');
 const backup=JSON.parse(await game.downloads.at(-1).blob.text());assert.equal(backup.data.journal.memories.length,1);
 game.click('closeJournal');game.qa.teleport({distance:8000});
 assert.match(game.elements.get('finishAtlas').textContent,/1 \/ 6/);
 game.click('nextRoute');assert.equal(game.qa.snapshot().state.route,'mountain');
 game.click('routeMenu');assert.match(game.elements.get('routeCards').children[0].querySelector('small').textContent,/RECORRIDA/);
 console.log('PASS: postcard location, rescue backup, global progression and next unvisited route (simulated DOM/WebGL)');
})().catch(error=>{console.error(error);process.exitCode=1});
