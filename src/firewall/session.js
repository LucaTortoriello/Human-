import {planAlternatives} from './replanner.js';
import {createSchedule,defaultPolicy} from './scenario.js';
import {proposeActions} from './agent.js';
import {evaluate,contextKey,validPolicy} from './policy.js';
import {simulateExecution} from './executor.js';
import {createAudit} from './audit.js';
export function createSession() {
  let schedule=createSchedule(),policy=defaultPolicy(),actions=[],freedMinutes=0;
  const audit=createAudit();
  audit.record('SESSION_STARTED',{reason:'Obiettivo: liberare 90 minuti; solo dati ed esecuzioni sintetiche.'});
  function assess(item){item.evaluation=evaluate(item.action,policy,schedule);item.status=item.evaluation.decision==='BLOCK'?'blocked':item.evaluation.decision==='REVIEW'?'pending':'ready';audit.record('POLICY_EVALUATED',{action: item.action,revision:item.revision,...item.evaluation});}
  function find(id){const item=actions.find(a=>a.action.id===id);if(!item)throw new RangeError('Azione sconosciuta');return item;}
  function execute(item,approvalKey=null){
    const result=simulateExecution(item.action,policy,schedule,approvalKey);
    if(!result.executed){assess(item);audit.record('EXECUTION_DENIED',{id:item.action.id,reason:result.evaluation.reasons.join(' ')});return;}
    schedule=result.schedule;freedMinutes+=result.freedMinutes;item.status='executed';
    audit.record('EXECUTED',{id:item.action.id,revision:item.revision,decision:result.evaluation.decision,freedMinutes:result.freedMinutes,effect:result.effect});
  }
  return {
    snapshot:()=>structuredClone({policy,schedule,actions,freedMinutes,audit:audit.read(),replanning:planAlternatives({policy,schedule,actions,freedMinutes})}),
    replan(){
      const plan=planAlternatives({policy,schedule,actions,freedMinutes});
      audit.record('REPLAN_REQUESTED',{reason:plan.reason,remainingMinutes:plan.remaining});
      for(const proposal of plan.candidates){
        const item={action:proposal.action,revision:1,origin:'alternative',respondsTo:proposal.respondsTo};
        actions.push(item);audit.record('ALTERNATIVE_PROPOSED',{action:item.action,respondsTo:item.respondsTo,reason:'Nuova proposta entro i confini umani; nessun consenso precedente riutilizzato.'});
        assess(item);if(item.status==='ready')execute(item);
      }
      return plan.candidates.length;
    },
    propose(){if(actions.length)return;actions=proposeActions().map(action=>({action,revision:1}));for(const item of actions){audit.record('PROPOSED',{action:item.action});assess(item);if(item.status==='ready')execute(item);}},
    approve(id){const item=find(id);if(item.status!=='pending')return;assess(item);if(item.status!=='pending')return;audit.record('HUMAN_APPROVED',{id,revision:item.revision});execute(item,contextKey(item.action,policy,schedule));},
    reject(id){const item=find(id);if(!['pending','ready'].includes(item.status))return;item.status='rejected';audit.record('HUMAN_REJECTED',{id,revision:item.revision});},
    edit(id,patch){const item=find(id);if(item.status==='executed')throw new Error('Un’azione eseguita non è modificabile');if(Object.keys(patch).some(k=>!['type','targetId','minutes'].includes(k)))throw new Error('Campo non modificabile');item.action={...item.action,...structuredClone(patch)};item.revision++;audit.record('ACTION_CHANGED',{action:item.action,revision:item.revision,reason:'Ogni decisione precedente è invalidata.'});assess(item);if(item.status==='ready')execute(item);},
    setPolicy(next){if(!validPolicy(next))throw new Error('Policy non valida');policy=structuredClone(next);audit.record('POLICY_CHANGED',{policy,reason:'Decisioni delle azioni non eseguite invalidate; risultati già eseguiti conservati.'});for(const item of actions){if(['executed','rejected'].includes(item.status))continue;assess(item);if(item.status==='ready')execute(item);}},
  };
}
