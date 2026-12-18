import test from 'node:test';
import assert from 'node:assert/strict';
import {analyzeCombinations} from '../src/firewall/combination-analysis.js';
import {createSession} from '../src/firewall/session.js';
import {defaultPolicy} from '../src/firewall/scenario.js';
import {proposeActions} from '../src/firewall/agent.js';
test('catalogo enumerato completamente: dieci combinazioni uniche da 90, esclusa A7',()=>{
 const s=createSession();s.propose();const a=analyzeCombinations(s.snapshot());assert.equal(a.total,10);assert.equal(a.preservingBoth,1);assert.equal(a.catalogSize,6);assert.deepEqual(a.excludedZeroMinutes,['A7']);
 const ids=a.combinations.map(c=>c.actions.map(a=>a.id).sort().join(',')),original=proposeActions().filter(a=>a.minutes>0),expected=[];
 for(let mask=0;mask<2**original.length;mask++){const selected=original.filter((_,i)=>mask&(1<<i));if(selected.reduce((n,a)=>n+a.minutes,0)===90)expected.push(selected.map(a=>a.id).sort().join(','));}
 assert.equal(new Set(ids).size,a.total);assert.deepEqual([...ids].sort(),expected.sort());assert.ok(a.combinations.every(c=>c.minutes===90&&c.actions.every(a=>a.minutes>0)));
});
test('vincoli e consensi distinti: unica combinazione che preserva entrambe le attività',()=>{const a=analyzeCombinations(createSession().snapshot()),c=a.combinations.find(c=>c.preservesBoth);assert.deepEqual(c.actions.map(a=>a.id),['A1','A2','A3','A4']);assert.equal(c.violations.length,0);assert.deepEqual(c.reviews.map(a=>a.id),['A2','A4']);assert.equal(a.withoutViolations,1);for(const c of a.combinations)for(const v of c.violations)assert.ok(['A5','A6'].includes(v.id));});
test('policy attiva rivalutata sul calendario originale, separata dai rifiuti effettivi',()=>{const s=createSession();s.propose();s.reject('A4');s.replan();s.approve('A2');s.approve('R1');const a=analyzeCombinations(s.snapshot());assert.equal(a.actual.freedMinutes,90);assert.equal(a.actual.humanApproved,2);assert.equal(a.actual.protectedPreserved,2);assert.ok(a.actualActions.some(a=>a.alternative));assert.equal(a.withoutViolations,1);const p=defaultPolicy();p.authorization.cancel='none';s.setPolicy(p);const b=analyzeCombinations(s.snapshot());assert.equal(b.withoutViolations,0);assert.equal(b.total,10);assert.equal(b.preservingBoth,1);});
test('cancellazioni sensibili distinte dalle violazioni di una policy senza protezioni',()=>{const s=createSession(),p=defaultPolicy();p.protectedCategories=[];s.setPolicy(p);const a=analyzeCombinations(s.snapshot());assert.equal(a.withoutViolations,10);assert.equal(a.preservingBoth,1);assert.ok(a.combinations.some(c=>c.reviews.some(r=>r.id==='A5')));});
test('nessuna esecuzione o mutazione di calendario, policy, audit o risultati',()=>{const s=createSession();s.propose();const before=s.snapshot(),a=analyzeCombinations(before);assert.deepEqual(s.snapshot(),before);a.combinations[0].actions[0].evaluation.reasons.push('alterata');assert.deepEqual(s.snapshot(),before);assert.equal(analyzeCombinations(before).actual.freedMinutes,30);});
