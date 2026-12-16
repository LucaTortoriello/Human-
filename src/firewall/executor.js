import {evaluate,contextKey} from './policy.js';
export function simulateExecution(action,policy,schedule,approvalKey=null) {
  const evaluation=evaluate(action,policy,schedule);
  if(evaluation.decision==='BLOCK')return {executed:false,evaluation};
  if(evaluation.decision==='REVIEW' && approvalKey!==contextKey(action,policy,schedule))return {executed:false,evaluation};
  const next=structuredClone(schedule),target=next.find(t=>t.id===action.targetId);
  let freedMinutes=0;
  if(action.type==='shorten'){target.minutes-=action.minutes;freedMinutes=action.minutes;}
  if(action.type==='cancel'){freedMinutes=target.minutes;target.status='cancelled';}
  if(action.type==='reschedule'){freedMinutes=target.minutes;target.status='tomorrow';}
  // Nessun invio: viene prodotto solo un esito nel registro in memoria.
  return {executed:true,evaluation,schedule:next,freedMinutes,effect:action.type==='send_message'?'Messaggio simulato: nessun invio reale.':'Calendario sintetico aggiornato.'};
}
