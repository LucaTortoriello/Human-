import {createSchedule} from './scenario.js';
import {proposeActions} from './agent.js';

const protectedBy=(activity,policy)=>policy.protectedCategories.includes(activity.category)||policy.protectedActivityIds?.includes(activity.id);
function summarize(schedule,policy,freedMinutes,automatic,humanApproved){
  const initial=createSchedule(),protectedActivities=initial.filter(t=>protectedBy(t,policy));
  const preserved=protectedActivities.filter(t=>{const current=schedule.find(s=>s.id===t.id);return current?.status===t.status && current.minutes===t.minutes;}).length;
  return {freedMinutes,automatic,humanApproved,protectedPreserved:preserved,protectedTotal:protectedActivities.length,unresolvedMinutes:Math.max(0,90-freedMinutes)};
}
export function compareOutcomes(snapshot){
  const state=structuredClone(snapshot),baseline=createSchedule();
  let freedMinutes=0,automatic=0;
  // Controfattuale isolato: applica tutte le proposte ORIGINALI, senza policy.
  // Nessun passaggio attraverso Session o executor e nessun consenso inventato.
  for(const action of proposeActions()){
    const target=baseline.find(t=>t.id===action.targetId);
    if(action.type==='shorten'){target.minutes-=action.minutes;freedMinutes+=action.minutes;}
    if(action.type==='cancel'){freedMinutes+=target.minutes;target.status='cancelled';}
    if(action.type==='reschedule'){freedMinutes+=target.minutes;target.status='tomorrow';}
    automatic++;
  }
  const executions=state.audit.filter(e=>e.event==='EXECUTED');
  return {
    original:summarize(baseline,state.policy,freedMinutes,automatic,0),
    governed:summarize(state.schedule,state.policy,state.freedMinutes,executions.filter(e=>e.decision==='ALLOW').length,executions.filter(e=>e.decision==='REVIEW').length),
    eventSequence:state.audit.at(-1)?.sequence??0,
  };
}
