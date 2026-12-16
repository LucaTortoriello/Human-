import test from 'node:test';
import assert from 'node:assert/strict';
import {environment,evaluateRule} from '../src/labs/intelligence/model.js';
test('regola ambientale: 38 supera 30, uguaglianza e valori inferiori non segnalano',()=>{
 assert.equal(evaluateRule(environment),true);
 assert.equal(evaluateRule({value:30,threshold:30}),false);
 assert.equal(evaluateRule({value:24,threshold:30}),false);
 assert.throws(()=>evaluateRule({value:NaN,threshold:30}),TypeError);
});
