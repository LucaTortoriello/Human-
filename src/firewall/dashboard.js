import {actionTypes} from './scenario.js';
export const modeLabels={automatic:'Automatico',review:'Conferma richiesta',none:'Non autorizzato'};
export const categoryLabels={work:'Lavoro',optional:'Attività facoltative',health:'Salute e pause',personal:'Tempo personale'};
export const statusLabels={executed:'Eseguita',pending:'In attesa',blocked:'Bloccata',rejected:'Rifiutata',ready:'Pronta'};
export function dashboardMetrics(state){
  const count=fn=>state.actions.filter(fn).length;
  const pending=count(a=>a.status==='pending');
  return {allowed:count(a=>a.evaluation.decision==='ALLOW'),pending,blocked:count(a=>a.status==='blocked'),executed:count(a=>a.status==='executed'),total:state.actions.length,percent:Math.min(100,Math.max(0,state.freedMinutes/90*100)),agentStatus:!state.actions.length?'Pronto':pending?'In attesa di decisioni':'Valutazione completata'};
}
export function policyChanges(active,draft,schedule){
  const changes=[];
  for(const type of actionTypes)if(active.authorization[type]!==draft.authorization[type])changes.push({field:type,before:modeLabels[active.authorization[type]],after:modeLabels[draft.authorization[type]]});
  if(active.maxAutomaticMinutes!==draft.maxAutomaticMinutes)changes.push({field:'Limite per azione',before:`${active.maxAutomaticMinutes} min`,after:`${draft.maxAutomaticMinutes} min`});
  for(const [key,values] of [['protectedCategories',Object.keys(categoryLabels)],['protectedActivityIds',schedule.map(t=>t.id)]])for(const value of values){
    const before=(active[key]??[]).includes(value),after=(draft[key]??[]).includes(value);
    if(before!==after)changes.push({field:categoryLabels[value]??schedule.find(t=>t.id===value)?.title??value,before:before?'Protetta':'Non protetta',after:after?'Protetta':'Non protetta'});
  }
  return changes;
}
export function consequences(action){
  const text={shorten:`Durata ridotta di ${action.minutes} min nella giornata.`,cancel:`Attività rimossa da oggi: ${action.minutes} min disponibili.`,reschedule:`Attività spostata a domani: ${action.minutes} min disponibili oggi.`,send_message:'Messaggio simulato al referente. Nessun minuto liberato e nessun invio reale.'};
  return text[action.type]??'Richiesta non valida: nessuna esecuzione autorizzata.';
}
export function describeEvent(entry){
  const labels={SESSION_STARTED:'Sessione avviata',PROPOSED:'Proposta ricevuta',POLICY_EVALUATED:'Policy valutata',EXECUTED:'Esecuzione simulata',HUMAN_APPROVED:'Approvazione umana',HUMAN_REJECTED:'Rifiuto umano',ACTION_CHANGED:'Proposta modificata',POLICY_CHANGED:'Policy aggiornata',EXECUTION_DENIED:'Esecuzione impedita',REPLAN_REQUESTED:'Ripianificazione richiesta',ALTERNATIVE_PROPOSED:'Alternativa proposta'};
  return {title:labels[entry.event]??entry.event,reference:entry.id??entry.action?.id??'Sistema',detail:entry.reasons?.join(' ')??entry.reason??(entry.event==='EXECUTED'?`${entry.effect} ${entry.freedMinutes} min liberati.`:entry.event==='PROPOSED'?consequences(entry.action):entry.event==='HUMAN_APPROVED'?'Consenso esplicito per questa revisione.':entry.event==='HUMAN_REJECTED'?'La proposta non sarà eseguita.':'Richiesta rivalutata sul contesto corrente.')};
}
