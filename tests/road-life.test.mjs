import assert from 'node:assert/strict';
import {ROAD_LIFE,approachingLife,soundscape,validateLife} from '../js/road-life.js';
import {ROUTES} from '../js/routes.js';
assert(validateLife());assert.equal(Object.keys(ROAD_LIFE).length,6);
for(const [route,events] of Object.entries(ROAD_LIFE)){
 assert.equal(events.length,3);
 for(const [label,at] of events){
  assert(label&&at<ROUTES[route].length);
  assert.equal(approachingLife(route,at-100)?.[0],label);
  assert.equal(approachingLife(route,at+1)?.[0]===label,false);
 }
 for(const section of ROUTES[route].sections){
  const at=(section.from+section.to)/2;
  assert(['tunnel','town','sea','forest','fields','grove'].includes(soundscape(route,at)));
 }
}
assert.equal(soundscape('coast',4050),'tunnel');
assert.equal(soundscape('carmelo',950),'town');
assert.equal(soundscape('mountain',2850),'forest');
console.log('PASS: 18 bounded roadside cues and section-specific soundscapes');
