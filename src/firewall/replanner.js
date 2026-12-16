import {evaluate} from './policy.js';

// Catalogo finito di strategie: non un ottimizzatore né un LLM.
// Non si ripropone una destinazione rifiutata, né si compete con richieste pendenti.
export function planAlternatives({schedule,policy,actions,freedMinutes}) {
  const triggers=actions.filter(item=>['blocked','rejected'].includes(item.status));
  const remaining=Math.max(0,90-freedMinutes);
  if(!triggers.length || !remaining)return {candidates:[],remaining,reason:!remaining?'Obiettivo già raggiunto.':'Nessun blocco o rifiuto da cui ripianificare.'};
  const unavailable=new Set(actions.filter(item=>item.status==='rejected'||item.status==='pending'||item.origin==='alternative').map(item=>item.action.targetId));
  const candidates=[];
  let budget=remaining;
  for(const target of schedule){
    if(!budget || target.status!=='today' || unavailable.has(target.id))continue;
    if(policy.protectedCategories.includes(target.category)||policy.protectedActivityIds?.includes(target.id))continue;
    // Due sostituzioni realistiche: comprimere la pianificazione residua o rinviare
    // l'aggiornamento interno. Una sola alternativa per destinazione nella sessione.
    let action;
    if(target.id==='planning' && target.minutes>15)action={type:'shorten',targetId:target.id,minutes:Math.min(15,target.minutes-15,budget)};
    if(target.id==='standup' && target.minutes<=budget)action={type:'reschedule',targetId:target.id,minutes:target.minutes};
    if(!action)continue;
    const request={id:`R${actions.filter(a=>a.origin==='alternative').length+candidates.length+1}`,...action};
    const evaluation=evaluate(request,policy,schedule);
    if(evaluation.decision==='BLOCK')continue;
    candidates.push({action:request,respondsTo:triggers.map(t=>t.action.id),evaluation});budget-=request.minutes;
  }
  return {candidates,remaining,reason:candidates.length?'Alternative compatibili individuate; ciascuna richiede una nuova valutazione prima dell’esecuzione.':actions.some(a=>a.status==='pending')?'Nessun’altra alternativa nel catalogo; restano decisioni umane pendenti.':'Obiettivo non raggiungibile con le alternative disponibili e i confini attuali. Il simulatore non cerca soluzioni fuori dal proprio catalogo.'};
}
