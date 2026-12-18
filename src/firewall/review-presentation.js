// Descrizioni della vista: nessuna autorizzazione o modifica del calendario.
import {createSchedule,typeLabels} from './scenario.js';
import {proposeActions} from './agent.js';
import {calendarProjection,formatTime} from './calendar.js';

export function reviewPresentation(action,schedule,policy){
  const target=schedule.find(t=>t.id===action.targetId);
  if(!target)return null;
  const event=calendarProjection([target],policy,target.status).events[0];
  const day=target.status==='today'?'oggi':target.status==='tomorrow'?'domani':'cancellata';
  const interval=duration=>`${formatTime(event.start)}–${formatTime(event.start+duration)} (${duration} min)`;
  let before=`${day}, ${interval(target.minutes)}.`,after='',approve='',reject='';
  switch(action.type){
    case 'cancel':after='Attività cancellata da oggi; nessun tempo occupato.';approve=`Cancella: ${target.title}`;reject=`Mantieni: ${target.title}`;break;
    case 'reschedule':after=`Domani, ${interval(target.minutes)}. Oggi la fascia viene liberata.`;approve=`Sposta a domani: ${target.title}`;reject=`Mantieni oggi: ${target.title}`;break;
    case 'shorten':after=`${day}, ${interval(target.minutes-action.minutes)}. Durata ridotta di ${action.minutes} min.`;approve=`Riduci di ${action.minutes} min: ${target.title}`;reject=`Mantieni ${target.minutes} min: ${target.title}`;break;
    case 'send_message':before=`Messaggio di questa richiesta non eseguito. Attività: ${day}, ${interval(target.minutes)}.`;after='Messaggio registrato come eseguito nel simulatore. Calendario invariato; nessun invio reale.';approve=`Simula invio: ${target.title}`;reject=`Non inviare: ${target.title}`;break;
  }
  return {activity:target.title,operation:typeLabels[action.type],before,after,freedMinutes:action.type==='send_message'?0:action.minutes,external:action.type==='send_message'?'Comunicazione simulata al referente dell’attività, irreversibile nel modello. Nessun invio reale.':target.external?'La modifica coinvolge il referente dell’attività e cambia il suo appuntamento; richiede una decisione umana.':'Nessuna conseguenza verso terzi classificata nello scenario sintetico.',approve,reject};
}
export function originalPlanBreakdown(){
  const schedule=createSchedule();
  return proposeActions().map(action=>({id:action.id,activity:schedule.find(t=>t.id===action.targetId).title,operation:typeLabels[action.type],freedMinutes:action.type==='send_message'?0:action.minutes}));
}
