import test from 'node:test';
import assert from 'node:assert/strict';
import {createSession} from '../src/firewall/session.js';
import {defaultPolicy} from '../src/firewall/scenario.js';
import {compareOutcomes} from '../src/firewall/comparison.js';

test('blocchi identificano alternative senza mutare policy o calendario durante la ricerca',()=>{const s=createSession();s.propose();const before=s.snapshot(),next=s.snapshot();assert.deepEqual(next,before);assert.equal(before.replanning.candidates.length,2);assert.ok(before.replanning.candidates.every(c=>!['lunch','family'].includes(c.action.targetId)));});
test('ripianificazione sottopone nuove richieste al firewall e mantiene REVIEW pendente',()=>{const s=createSession();s.propose();const policy=s.snapshot().policy;s.replan();const state=s.snapshot(),r=state.actions.filter(a=>a.origin==='alternative');assert.equal(r.length,2);assert.deepEqual(state.policy,policy);assert.equal(state.freedMinutes,45);assert.deepEqual(r.map(a=>a.status),['pending','executed']);assert.ok(r.every(a=>a.action.id.startsWith('R')&&a.revision===1));assert.ok(r.every(a=>state.audit.some(e=>e.event==='POLICY_EVALUATED'&&e.action.id===a.action.id)));});
test('rifiuto cliente produce sostituzioni senza forzare il cliente e raggiunge 90 con nuovi consensi',()=>{const s=createSession();s.propose();s.reject('A4');s.replan();s.approve('A2');s.approve('R1');const state=s.snapshot();assert.equal(state.freedMinutes,90);assert.equal(state.schedule.find(t=>t.id==='client').status,'today');assert.equal(state.actions.find(a=>a.action.id==='A4').status,'rejected');assert.ok(state.audit.some(e=>e.event==='HUMAN_APPROVED'&&e.id==='R1'));});
test('destinazioni rifiutate o pendenti non sono riproposte',()=>{const s=createSession();s.propose();s.reject('A2');s.reject('A4');const plan=s.snapshot().replanning;assert.ok(plan.candidates.every(c=>!['webinar','client'].includes(c.action.targetId)));});
test('alternative esaurite: nessuna cascata, nessun bypass, limite esplicito',()=>{const s=createSession();s.propose();s.reject('A2');s.reject('A4');s.reject('A7');s.replan();s.reject('R1');s.replan();const state=s.snapshot();assert.equal(state.freedMinutes,45);assert.equal(state.replanning.candidates.length,0);assert.match(state.replanning.reason,/non raggiungibile/);assert.equal(state.actions.filter(a=>a.origin==='alternative').length,2);for(const id of ['lunch','family'])assert.equal(state.schedule.find(t=>t.id===id).status,'today');});
test('nuovi confini bloccano alternativa pendente, impossibile riutilizzare consenso',()=>{const s=createSession();s.propose();s.replan();const p=defaultPolicy();p.protectedActivityIds=['standup'];s.setPolicy(p);s.approve('R1');assert.equal(s.snapshot().actions.find(a=>a.action.id==='R1').status,'blocked');assert.equal(s.snapshot().freedMinutes,45);});
test('tutto protetto o non autorizzato: nessuna alternativa e nessuna policy modificata',()=>{const s=createSession(),p=defaultPolicy();p.protectedCategories=['health','personal','work','optional'];s.setPolicy(p);s.propose();s.replan();assert.equal(s.snapshot().freedMinutes,0);assert.equal(s.snapshot().replanning.candidates.length,0);assert.deepEqual(s.snapshot().policy,p);assert.match(s.snapshot().replanning.reason,/non raggiungibile/);});
test('obiettivo raggiunto: nessuna alternativa o duplicazione',()=>{const s=createSession();s.propose();s.approve('A2');s.approve('A4');s.replan();assert.equal(s.snapshot().actions.length,7);assert.equal(s.snapshot().replanning.remaining,0);});
test('confronto isolato: valori calcolati e nessuna mutazione della sessione',()=>{const s=createSession();s.propose();const before=s.snapshot(),result=compareOutcomes(before);assert.deepEqual(result.original,{freedMinutes:150,automatic:7,humanApproved:0,protectedPreserved:0,protectedTotal:2,unresolvedMinutes:0});assert.deepEqual(result.governed,{freedMinutes:30,automatic:2,humanApproved:0,protectedPreserved:2,protectedTotal:2,unresolvedMinutes:60});assert.deepEqual(s.snapshot(),before);result.original.freedMinutes=0;assert.equal(compareOutcomes(s.snapshot()).original.freedMinutes,150);});
test('confronto distingue esecuzioni automatiche e consensi su alternative',()=>{const s=createSession();s.propose();s.reject('A4');s.replan();s.approve('A2');s.approve('R1');const c=compareOutcomes(s.snapshot());assert.equal(c.governed.freedMinutes,90);assert.equal(c.governed.automatic,3);assert.equal(c.governed.humanApproved,2);assert.equal(c.governed.protectedPreserved,2);assert.equal(c.governed.unresolvedMinutes,0);});

test('reset ripetuto dopo demo e cambio policy riproduce esattamente lo stato iniziale',()=>{
 const initial=createSession().snapshot();
 for(let attempt=0;attempt<3;attempt++){
  let s=createSession();s.propose();s.reject('A4');s.replan();s.approve('A2');s.approve('R1');
  compareOutcomes(s.snapshot());const p=defaultPolicy();p.protectedActivityIds=['client'];s.setPolicy(p);
  s=createSession();assert.deepEqual(s.snapshot(),initial);
  s.propose();assert.equal(s.snapshot().freedMinutes,30);
  assert.equal(s.snapshot().actions.find(a=>a.action.id==='A2').status,'pending');
  assert.equal(s.snapshot().audit.filter(e=>e.event==='HUMAN_APPROVED').length,0);
 }
});
