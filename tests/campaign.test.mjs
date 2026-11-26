import assert from 'node:assert/strict';
import {CHAPTER_LETTERS,safeCampaign,taskReady,epilogue} from '../js/campaign.js';
import {ENCOUNTERS} from '../js/journey.js';
import {ROUTES} from '../js/routes.js';
import {STORIES,safeJournal} from '../js/stories.js';
import {createBackup,validateBackup,importBackup,writeJournal,readJournal} from '../js/save.js';
const campaign=safeCampaign();
for(const [route,chapter] of Object.entries(CHAPTER_LETTERS)){
 assert(chapter.at>0&&chapter.at<ROUTES[route].length);
 assert(!taskReady(route,campaign,[]));
 const c=safeCampaign();if(chapter.choice)c.choices[chapter.choice]=chapter.value;if(chapter.second)c.choices[chapter.second]=chapter.secondValue;
 if(!chapter.choice)c.photos.push(route);
 const memories=chapter.memory?[chapter.memory]:[];assert(taskReady(route,c,memories));
 assert(!taskReady(route,c,[])||!chapter.memory);
 if(chapter.memory)assert(Object.entries(STORIES).some(([r,items])=>items.some(x=>r+':'+x.id===chapter.memory)));
}
const endings=Object.keys(ROUTES).map(r=>r+':quiet');assert.equal(epilogue({endings:[],campaign}),null);
assert.match(epilogue({endings,campaign}).title,/postal/);
for(const event of Object.values(ENCOUNTERS).flat())campaign.choices[event.id]=event.options[0][1];
assert.match(epilogue({endings,campaign}).title,/todos/);
const home=safeCampaign();for(const event of Object.values(ENCOUNTERS).flat()){const option=event.options.find(o=>o[1]==='home');if(option)home.choices[event.id]='home';}
assert.match(epilogue({endings,campaign:home}).title,/casa/);
const map=new Map(),storage={getItem:k=>map.get(k)||null,setItem:(k,v)=>map.set(k,v),removeItem:k=>map.delete(k)};
const journal=safeJournal({schemaVersion:1,memories:['coast:faro'],endings,campaign});assert(writeJournal(storage,journal));
const copy=createBackup(storage);assert.equal(copy.schemaVersion,3);assert(validateBackup(copy));assert(importBackup(storage,copy).ok);assert.deepEqual(readJournal(storage),journal);
for(const mutate of [c=>c.data.journal.campaign.photos.push('unknown'),c=>c.data.journal.campaign.choices['bad']='home',c=>c.data.journal.campaign.tasks.push('unknown')]){const invalid=structuredClone(copy);mutate(invalid);assert.equal(validateBackup(invalid),null);}
console.log('PASS: six bespoke tasks, three epilogues, photo and decision validation, campaign backup/restore');
