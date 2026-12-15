import test from 'node:test';
import assert from 'node:assert/strict';
import { getScenario, scenarios } from '../src/labs/intelligence/scenarios.js';
import { evaluateRule, decisionFeedback } from '../src/labs/intelligence/decision.js';
import { DEFAULT_INPUTS, DEFAULT_WEIGHTS, normalizeWeights, scoreModel, counterfactual } from '../src/labs/intelligence/scoring.js';
import { IntelligenceSession } from '../src/labs/intelligence/session.js';
import { toyMessages, manualResponse, imitationResponses, revealToy, revealImitation, templateResponse, templateData, inspectClaim, demoDocuments } from '../src/labs/intelligence/text-experiments.js';

const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-9,`${a} ≠ ${b}`);

test('regole effettive e soglie: 38 > 30, uguaglianza e sufficienza accademica',()=>{
  assert.equal(evaluateRule(getScenario('environment').initial),true);
  assert.equal(evaluateRule({value:30,threshold:30,operator:'>'}),false);
  assert.equal(evaluateRule({value:29,threshold:30,operator:'>'}),false);
  assert.equal(evaluateRule(getScenario('academic').initial),true);
  assert.equal(evaluateRule(getScenario('network').initial),true);
  assert.throws(()=>evaluateRule({value:NaN,threshold:30,operator:'>'}),TypeError);
  assert.throws(()=>evaluateRule({value:1,threshold:2,operator:'?'}),RangeError);
});

test('scenari riproducibili, contesto separato e rivelazione senza modifica del risultato',()=>{
  const session=new IntelligenceSession(), initial=JSON.stringify(scenarios);
  assert.equal(session.contexts.size,0);
  const before=scoreModel(DEFAULT_INPUTS);
  for(let i=0;i<3;i++)session.revealContext(i);
  session.revealContext(0); assert.equal(session.contexts.size,3);
  assert.equal(evaluateRule(getScenario(session.scenarioId).initial),true);
  assert.equal(JSON.stringify(scenarios),initial);
  assert.deepEqual(scoreModel(DEFAULT_INPUTS),before);
  session.selectScenario('network'); assert.equal(session.contexts.size,0);
  session.selectScenario('environment'); assert.equal(session.contexts.size,0);
  assert.deepEqual(getScenario('environment').initial,{label:'Temperatura del sensore S1',value:38,unit:'°C',threshold:30,operator:'>'});
  assert.throws(()=>getScenario('missing'),RangeError);
});

test('feedback distinti senza imporre una causa o un punteggio umano',()=>{
  const messages=['accept','verify','reject','hypothesis'].map(choice=>decisionFeedback(choice,0));
  assert.equal(new Set(messages).size,4);
  assert.ok(messages.every(message=>message.includes('0 note di contesto')));
  assert.ok(decisionFeedback('verify',3).includes('3 note di contesto'));
  const session=new IntelligenceSession();session.chooseHypothesis(1);
  assert.equal(session.decision,'hypothesis');assert.equal(session.hypothesis,1);
});

test('punteggio ponderato e contributi calcolati, non probabilità',()=>{
  const result=scoreModel([80,50,20],[50,30,20],60);
  assert.deepEqual(result.weights,[.5,.3,.2]);assert.deepEqual(result.contributions,[40,15,4]);
  near(result.score,59);assert.equal(result.recommend,false);
  near(scoreModel([100,100,100]).score,100);near(scoreModel([0,0,0]).score,0);
});

test('normalizzazione anche dopo variazione dei pesi e fallback a somma nulla',()=>{
  const w=normalizeWeights([80,30,20]);near(w.reduce((a,b)=>a+b,0),1);
  near(w[0],80/130);assert.deepEqual(normalizeWeights([0,0,0]),[.5,.3,.2]);
  assert.deepEqual(normalizeWeights([-20,50,50]),[0,.5,.5]);
});

test('dominio intero, valori limite e rifiuto di input non finiti o incompleti',()=>{
  const r=scoreModel([-3,105,19.6],DEFAULT_WEIGHTS,200);
  assert.deepEqual(r.inputs,[0,100,20]);assert.equal(r.threshold,100);
  assert.equal(scoreModel([0,0,0],DEFAULT_WEIGHTS,0).recommend,true);
  assert.equal(scoreModel([100,100,100],DEFAULT_WEIGHTS,100).recommend,true);
  assert.throws(()=>scoreModel([1,2]),RangeError);
  assert.throws(()=>scoreModel([Infinity,2,3]),TypeError);
  assert.throws(()=>normalizeWeights([1,NaN,3]),TypeError);
});

test('Black Box e White Box mantengono esattamente input, algoritmo e risultato',()=>{
  const session=new IntelligenceSession();
  const black=scoreModel(session.inputs,session.rawWeights,session.threshold);
  session.box='white';const white=scoreModel(session.inputs,session.rawWeights,session.threshold);
  assert.deepEqual(white,black);
  session.box='black';assert.deepEqual(scoreModel(session.inputs,session.rawWeights,session.threshold),black);
});

test('controfattuale minimo ottenibile nel dominio e gestione dell’uguaglianza',()=>{
  const cf=counterfactual([80,50,20],[50,30,20],60,0);
  assert.deepEqual(cf,{index:0,from:80,value:82,delta:2,score:60,recommend:true});
  assert.equal(scoreModel([81,50,20],[50,30,20],60).recommend,false);
  const down=counterfactual([100,100,100],[50,30,20],100,0);
  assert.equal(down.value,99);assert.equal(down.delta,-1);assert.equal(down.recommend,false);
});

test('controfattuali impossibili: peso nullo, soglia zero e massimi insufficienti',()=>{
  assert.equal(counterfactual([80,50,20],[0,30,20],60,0),null);
  assert.equal(counterfactual([80,50,20],[50,30,20],0,0),null);
  assert.equal(counterfactual([0,0,0],[50,30,20],100,0),null);
  assert.throws(()=>counterfactual([0,0,0],[50,30,20],60,4),RangeError);
});

test('ogni controfattuale restituito cambia davvero la classe e non ne esiste uno più vicino',()=>{
  const cases=[[[22,91,16],[70,20,10],50],[[90,60,30],[2,5,7],48],[[80,50,20],[50,30,20],60]];
  for(const [inputs,weights,threshold] of cases)for(let index=0;index<3;index++){
    const current=scoreModel(inputs,weights,threshold), cf=counterfactual(inputs,weights,threshold,index);
    for(let value=0;value<=100;value++){
      const changed=[...inputs];changed[index]=value;
      const flips=scoreModel(changed,weights,threshold).recommend!==current.recommend;
      if(cf && Math.abs(value-inputs[index])<Math.abs(cf.delta))assert.equal(flips,false);
      if(!cf)assert.equal(flips,false);
    }
    if(cf){const changed=[...inputs];changed[index]=cf.value;assert.notEqual(scoreModel(changed,weights,threshold).recommend,current.recommend);}
  }
});

test('origini testuali effettive: stringa manuale e composizione da template',()=>{
  const responses=imitationResponses();assert.equal(responses[0],manualResponse);
  assert.equal(responses[1],templateResponse(templateData));
  assert.notEqual(templateResponse({sensor:'S2',temperature:24}),responses[1]);
  for(const choice of ['a','b','unknown']){
    const reveal=revealImitation(choice);assert.equal(reveal.manual,'A');assert.equal(reveal.template,'B');
    assert.ok(reveal.code.includes('${sensor}'));assert.deepEqual(reveal.data,templateData);
  }
  assert.deepEqual(imitationResponses(),responses);
});

test('Toy Story: entrambe stringhe memorizzate, rivelazione senza valutazione psicologica',()=>{
  assert.equal(toyMessages.length,2);
  for(const choice of ['a','b','same'])assert.ok(revealToy(choice).includes('stringhe predefinite'));
  const session=new IntelligenceSession();assert.equal(session.toyChoice,null);session.chooseToy('b');assert.equal(session.toyChoice,'b');
});

test('fonti locali fittizie e distinzione fra supporto documentale e causa non verificata',()=>{
  assert.equal(demoDocuments.length,2);
  assert.equal(inspectClaim(0).supported,true);assert.equal(inspectClaim(1).supported,false);assert.equal(inspectClaim(2).supported,true);
  assert.ok(inspectClaim(1).feedback.includes('Non supportato'));
  assert.throws(()=>inspectClaim(99),RangeError);
});

test('reset completo: scelte, contesti, ipotesi e parametri tornano al preset',()=>{
  const session=new IntelligenceSession();session.selectScenario('network');session.revealContext(1);
  session.chooseDecision('verify');session.chooseHypothesis(2);session.chooseToy('b');session.chooseImitation('unknown');session.chooseClaim(1);
  session.tab='texts';session.box='white';session.inputs[0]=4;session.rawWeights[1]=80;session.threshold=10;session.cfIndex=2;
  session.reset();assert.deepEqual(session,new IntelligenceSession());
  assert.deepEqual(session.inputs,DEFAULT_INPUTS);assert.deepEqual(session.rawWeights,DEFAULT_WEIGHTS);
  assert.equal(session.contexts.size,0);assert.equal(session.imitationChoice,null);
});
