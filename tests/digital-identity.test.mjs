import test from 'node:test';
import assert from 'node:assert/strict';
import {activities,createEvent,healthRecords} from '../src/labs/digital-identity/data.js';
import {buildProfile,advertising} from '../src/labs/digital-identity/profiling.js';
import {Preferences} from '../src/labs/digital-identity/preferences.js';
import {IdentitySession} from '../src/labs/digital-identity/session.js';
import {TwinModel,movingEstimate,syntheticObservation} from '../src/labs/digital-identity/twin.js';
import {pseudonymize,generalize,aggregate} from '../src/labs/digital-identity/transformations.js';
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-10);

test('eventi sintetici riproducibili, timestamp simulato e nessuna dipendenza dal tempo reale',()=>{
 assert.deepEqual(createEvent('tech',1,true),createEvent('tech',1,true));
 const e=createEvent('tech',2,false);assert.equal(e.timestamp,'T+010 min');assert.equal(e.person,'P-001');assert.equal(e.eligible,false);
 assert.throws(()=>createEvent('missing',1,true),RangeError);
});
test('nessuna preferenza o profilazione preselezionata; eventi osservati non diventano retroattivamente eleggibili',()=>{
 const s=new IdentitySession();assert.equal(s.preferences.mode,null);assert.equal(s.preferences.profiling,false);
 s.addActivity('tech');assert.deepEqual(s.profile.scores,[0,0,0,0,0]);
 s.selectAccess('personalized');assert.deepEqual(s.profile.scores,[0,0,0,0,0]);
 s.addActivity('tech');assert.deepEqual(s.profile.scores,[3,0,0,0,1]);assert.equal(s.events.length,2);
});
test('motore deterministico con formula additiva e contributi effettivi',()=>{
 const events=[createEvent('tech',1,true),createEvent('flights',2,true),createEvent('sport',3,false)];
 const p=buildProfile(events);assert.deepEqual(p.raw,[3,0,4,1,1]);assert.equal(p.contributions.length,2);
 assert.deepEqual(p.contributions[0].weights,activities[0].weights);
});
test('ricalcolo dopo eliminazione usa solo eventi ancora presenti, anche quando il motore è fermo',()=>{
 const s=new IdentitySession();s.selectAccess('personalized');s.addActivity('tech');s.addActivity('flights');s.toggleProfiling(false);
 s.removeEvent('EV-001');assert.deepEqual(s.profile.scores,[0,0,4,1,0]);assert.equal(s.events.length,1);
 s.removeEvent('EV-002');assert.deepEqual(s.profile.scores,[0,0,0,0,0]);
});
test('interrompere raccolta impedisce nuovi eventi e non cancella il profilo',()=>{
 const s=new IdentitySession();s.selectAccess('personalized');s.addActivity('tech');s.collecting=false;const before=JSON.stringify(s.profile);
 assert.equal(s.addActivity('flights'),false);assert.equal(s.sequence,1);assert.equal(s.events.length,1);assert.equal(JSON.stringify(s.profile),before);
});
test('profilazione interrotta: nuovi eventi nel registro, nessun aggiornamento o annuncio personalizzato',()=>{
 const s=new IdentitySession();s.selectAccess('personalized');s.addActivity('tech');s.toggleProfiling(false);const before=JSON.stringify(s.profile);
 s.addActivity('flights');assert.equal(s.events.length,2);assert.equal(JSON.stringify(s.profile),before);
 assert.match(advertising(s.preferences,s.profile),/sospesa/);s.toggleProfiling(true);assert.deepEqual(s.profile.scores,[3,0,0,0,1]);
});
test('correzione delle inferenze non cancella tracce ed è reversibile',()=>{
 const s=new IdentitySession();s.selectAccess('personalized');s.addActivity('flights');s.correct(2,true);
 assert.equal(s.events.length,1);assert.equal(s.profile.raw[2],4);assert.equal(s.profile.scores[2],0);
 s.correct(2,false);assert.equal(s.profile.scores[2],4);
});
test('tre modalità coerenti, revoca senza cancellazione e pubblicità contestuale indipendente dallo storico',()=>{
 const s=new IdentitySession();s.selectAccess('personalized');s.addActivity('flights');
 assert.match(advertising(s.preferences,s.profile),/Demo-V/);
 for(const mode of ['subscription','contextual']){s.selectAccess(mode);const before=JSON.stringify(s.profile);s.addActivity('tech');assert.equal(JSON.stringify(s.profile),before);assert.equal(s.preferences.profiling,false);}
 assert.match(advertising(s.preferences,s.profile,1),/Demo-S/);
 s.preferences.revoke();assert.equal(s.preferences.mode,null);assert.equal(s.events.length,3);assert.ok(s.profile.scores[2]>0);
 const p=new Preferences();assert.throws(()=>p.select('real-service'),RangeError);
});
test('cancellazione distinta da stop: elimina tracce e correzioni, revoca e ferma raccolta',()=>{
 const s=new IdentitySession();s.selectAccess('personalized');s.presetEvents();s.correct(0,true);s.clearProfile();
 assert.equal(s.events.length,0);assert.deepEqual(s.profile.scores,[0,0,0,0,0]);assert.deepEqual(s.corrections,{});assert.equal(s.preferences.mode,null);assert.equal(s.collecting,false);
});
test('Twin: generazione riproducibile e media mobile sugli ultimi tre giorni ricevuti',()=>{
 assert.deepEqual(syntheticObservation(2),syntheticObservation(2));
 const t=new TwinModel();t.advance();t.advance();const e=t.estimate();
 near(e.values.activity,(30+45+20)/3);assert.equal(e.asOf,2);assert.equal(e.counts.activity,3);assert.equal(e.stale,false);
});
test('Twin fermo: tempo avanza, stima congelata e nessun recupero automatico',()=>{
 const t=new TwinModel();t.preset();const before=t.estimate();t.flow=false;t.advance();t.advance();
 assert.equal(t.day,6);assert.equal(t.estimate().asOf,4);assert.deepEqual(t.estimate().values,before.values);assert.equal(t.estimate().stale,true);
 t.flow=true;t.advance();assert.deepEqual(t.observations.map(o=>o.day),[0,1,2,3,4,7]);assert.equal(t.estimate().counts.activity,1);assert.equal(t.estimate().stale,false);
});
test('dati mancanti: denominatori separati, mai zeri sostitutivi o NaN',()=>{
 const t=new TwinModel();t.preset();const e=t.estimate();assert.equal(e.counts.rest,2);near(e.values.rest,7.75);
 const empty=movingEstimate([]);assert.equal(empty.values.activity,null);assert.equal(empty.counts.activity,0);
 const missing=movingEstimate([{day:0,activity:null,rest:null,steps:null}]);assert.equal(missing.values.rest,null);
});
test('pseudonimizzazione con mappa separata: nessun identificativo diretto nei record trasformati',()=>{
 const before=JSON.stringify(healthRecords), p=pseudonymize(healthRecords);assert.equal(p.data.length,6);assert.equal(p.mapping.length,6);
 assert.ok(p.data.every(r=>!('id' in r)&&!('name' in r)));assert.deepEqual(p.mapping[0],{code:'PS-01',id:'F-001',name:'Persona Alfa'});
 assert.equal(p.data[0].code,p.mapping[0].code);assert.equal(JSON.stringify(healthRecords),before);
});
test('generalizzazione applicata realmente, rimozione di variabili e mantenimento del numero di righe',()=>{
 const g=generalize(healthRecords);assert.equal(g.length,6);assert.deepEqual(Object.keys(g[0]),['ageBand','activityBand','stepsBand']);
 assert.equal(g[0].ageBand,'20–39');assert.equal(g[0].activityBand,'20–39 min');assert.equal(g[4].ageBand,'60–79');
 const missing=generalize([{ageBand:'20–29',activity:null,steps:null}])[0];assert.equal(missing.activityBand,'Mancante');assert.equal(missing.stepsBand,'Mancante');
});
test('aggregati esatti con n e denominatori per i valori mancanti',()=>{
 const rows=aggregate(healthRecords);assert.equal(rows.length,2);const young=rows[0];assert.equal(young.n,4);near(young.activity,35);near(young.rest,7);assert.equal(young.restN,3);near(young.steps,4500);
 assert.deepEqual(aggregate([]),[]);const missing=aggregate([{ageBand:'20–29',activity:null,rest:null,steps:null}]);assert.equal(missing[0].rest,null);assert.equal(missing[0].restN,0);
});
test('reset completo ripristina preferenze, tracce, profilo, Twin e viste senza stato persistente',()=>{
 const s=new IdentitySession();s.selectAccess('personalized');s.presetEvents();s.correct(0,true);s.twin.preset();s.twin.flow=false;s.tab='twin';s.dataView='pseudo';s.ehds='secondary';s.reset();assert.deepEqual(s,new IdentitySession());
});
