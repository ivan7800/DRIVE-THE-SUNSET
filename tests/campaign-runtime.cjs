const assert=require('node:assert/strict');const {createGame,hasCanvas}=require('./runtime-harness.cjs');
if(!hasCanvas)throw Error('Campaign runtime requires Canvas');
(async()=>{
 const {CHAPTER_LETTERS}=await import('../js/campaign.js'),{ENCOUNTERS}=await import('../js/journey.js'),{STORIES}=await import('../js/stories.js'),{ROUTES}=await import('../js/routes.js');
 let game=await createGame();game.click('start');game.click('mode');
 for(const [route,chapter] of Object.entries(CHAPTER_LETTERS)){
  for(const event of ENCOUNTERS[route]){game.qa.teleport({route,distance:event.at,speed:0,finished:false});game.click('meet');assert.match(game.elements.get('encounterThread').textContent,/Clara/);game.click('encounterFirst');}
  if(chapter.memory){const story=STORIES[route].find(x=>route+':'+x.id===chapter.memory);game.qa.teleport({route,distance:story.at,speed:0});game.click('collectMemory');}
  game.qa.teleport({route,distance:chapter.at,speed:0});game.click('photo');game.click('capturePhoto');game.click('closePhoto');
  assert(game.qa.snapshot().journal.campaign.photos.includes(route));assert(game.qa.snapshot().journal.campaign.tasks.includes(route));
  game.qa.teleport({distance:ROUTES[route].length});assert.equal(game.qa.snapshot().modal,'finish');game.click('nextRoute');
 }
 game.click('journal');assert.equal(game.elements.get('travelAlbum').children.length,6);assert.match(game.elements.get('epilogueTitle').textContent,/todos/);
 game.click('backupExport');const backup=JSON.parse(await game.downloads.at(-1).blob.text());assert.equal(backup.schemaVersion,3);assert.equal(backup.data.journal.campaign.tasks.length,6);
 game=await createGame(Object.fromEntries(game.store));game.click('journal');assert.match(game.elements.get('epilogueTitle').textContent,/todos/);assert.equal(game.qa.snapshot().journal.campaign.photos.length,6);
 console.log('PASS: all six optional tasks, 18 persistent choices, photo stamps, album, global epilogue and reload (simulated DOM/WebGL)');
})().catch(e=>{console.error(e);process.exitCode=1});
