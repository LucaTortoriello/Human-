import test from 'node:test';
import assert from 'node:assert/strict';
import {createProcess,transition} from '../src/labs/ethics-governance/model.js';
test('la proposta attende una decisione umana e non si approva prima di avviare',()=>{let s=createProcess();assert.deepEqual(transition(s,'approve'),s);s=transition(s,'start');assert.equal(s.decision,null);assert.equal(transition(s,'approve').decision,'approve');assert.equal(transition(s,'reject').decision,'reject');});
test('stop blocca decisioni e avvio fino al reset esplicito',()=>{const stopped=transition(transition(createProcess(),'start'),'stop');for(const a of ['approve','reject','start'])assert.deepEqual(transition(stopped,a),stopped);assert.deepEqual(transition(stopped,'reset'),createProcess());});
test('stop non cancella una decisione precedente',()=>{const s=transition(transition(transition(createProcess(),'start'),'approve'),'stop');assert.equal(s.decision,'approve');});
