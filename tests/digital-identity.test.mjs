import test from 'node:test';
import assert from 'node:assert/strict';
import {activities,createEvent} from '../src/labs/digital-identity/data.js';
import {buildProfile} from '../src/labs/digital-identity/profiling.js';
test('eventi sintetici riproducibili, timestamp simulato e nessuna dipendenza dal tempo reale',()=>{
 assert.deepEqual(createEvent('tech',1,true),createEvent('tech',1,true));
 const e=createEvent('tech',2,false);assert.equal(e.timestamp,'T+010 min');assert.equal(e.person,'P-001');assert.equal(e.eligible,false);
 assert.throws(()=>createEvent('missing',1,true),RangeError);
});
test('motore deterministico con formula additiva e contributi effettivi',()=>{
 const events=[createEvent('tech',1,true),createEvent('flights',2,true),createEvent('sport',3,false)];
 const p=buildProfile(events);assert.deepEqual(p.raw,[3,0,4,1,1]);assert.equal(p.contributions.length,2);
 assert.deepEqual(p.contributions[0].weights,activities[0].weights);
});
test('correzione delle inferenze non cancella tracce ed è reversibile',()=>{
 const events=[createEvent('flights',1,true)];
 assert.equal(buildProfile(events,{2:true}).raw[2],4);
 assert.equal(buildProfile(events,{2:true}).scores[2],0);
 assert.equal(events.length,1);
 assert.equal(buildProfile(events,{2:false}).scores[2],4);
});
test('eventi creati a profilazione spenta restano esclusi dal profilo',()=>{
 const events=[createEvent('sport',1,false),createEvent('tech',2,true)];
 assert.deepEqual(buildProfile(events).scores,[3,0,0,0,1]);
});
