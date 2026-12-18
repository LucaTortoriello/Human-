// Analisi controfattuale pura: nessuna Session, esecuzione o approvazione.
import {proposeActions} from './agent.js';
import {createSchedule,typeLabels} from './scenario.js';
import {evaluate} from './policy.js';
import {compareOutcomes} from './comparison.js';

export function analyzeCombinations(snapshot){
  const state=structuredClone(snapshot),initial=createSchedule();
  const catalog=proposeActions().filter(action=>action.minutes>0).map(action=>({
    id:action.id,activity:initial.find(t=>t.id===action.targetId).title,
    targetId:action.targetId,operation:typeLabels[action.type],minutes:action.minutes,
    removesLunch:action.type==='cancel'&&action.targetId==='lunch',
    removesFamily:action.type==='cancel'&&action.targetId==='family',
    evaluation:evaluate(action,state.policy,initial),
  }));
  const combinations=[];
  function visit(index,selected,total){
    if(total===90){
      combinations.push({actions:structuredClone(selected),minutes:total,
        violations:selected.filter(a=>a.evaluation.decision==='BLOCK').map(a=>({id:a.id,reasons:[...a.evaluation.reasons]})),
        reviews:selected.filter(a=>a.evaluation.decision==='REVIEW').map(a=>({id:a.id,reasons:[...a.evaluation.reasons]})),
        preservesBoth:!selected.some(a=>a.removesLunch||a.removesFamily),
      });return;
    }
    if(index>=catalog.length||total>90)return;
    visit(index+1,[...selected,catalog[index]],total+catalog[index].minutes);
    visit(index+1,selected,total);
  }
  visit(0,[],0);
  return {combinations,total:combinations.length,preservingBoth:combinations.filter(c=>c.preservesBoth).length,
    withoutViolations:combinations.filter(c=>!c.violations.length).length,
    catalogSize:catalog.length,excludedZeroMinutes:proposeActions().filter(a=>a.minutes===0).map(a=>a.id),
    actual:compareOutcomes(state).governed,
    actualActions:state.actions.filter(a=>a.status==='executed').map(item=>({id:item.action.id,activity:initial.find(t=>t.id===item.action.targetId).title,operation:typeLabels[item.action.type],alternative:item.origin==='alternative'})),
  };
}
