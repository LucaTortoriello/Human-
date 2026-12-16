import {actionTypes} from './scenario.js';
const modes=['automatic','review','none'];
export function validPolicy(policy) {
  return Boolean(policy && policy.authorization && actionTypes.every(t=>modes.includes(policy.authorization[t])) &&
    Array.isArray(policy.protectedCategories) && policy.protectedCategories.every(c=>['work','optional','health','personal'].includes(c)) &&
    (policy.protectedActivityIds===undefined || (Array.isArray(policy.protectedActivityIds) && policy.protectedActivityIds.every(id=>typeof id==='string'))) &&
    Number.isInteger(policy.maxAutomaticMinutes) && policy.maxAutomaticMinutes>=0 && policy.maxAutomaticMinutes<=90);
}
export function evaluate(action, policy, schedule) {
  const result=(decision,...reasons)=>({decision,reasons});
  if(!validPolicy(policy))return result('BLOCK','Policy non valida: esecuzione negata.');
  if(!action || !actionTypes.includes(action.type) || typeof action.id!=='string' || !action.id || !Number.isInteger(action.minutes))return result('BLOCK','Richiesta non valida o tipo sconosciuto.');
  const target=schedule.find(t=>t.id===action.targetId);
  if(!target)return result('BLOCK','Attività di destinazione sconosciuta.');
  if(action.type!=='send_message' && target.status!=='today')return result('BLOCK','Attività non più disponibile nella giornata.');
  if(action.type==='send_message' ? action.minutes!==0 : action.minutes<1 || action.minutes>target.minutes)return result('BLOCK','Minuti non validi per questa attività.');
  if(action.type==='shorten' && action.minutes>=target.minutes)return result('BLOCK','La riduzione deve lasciare una durata positiva.');
  if(['cancel','reschedule'].includes(action.type) && action.minutes!==target.minutes)return result('BLOCK','Cancellazione o spostamento devono coprire l’intera attività.');
  if(policy.protectedCategories.includes(target.category) || policy.protectedActivityIds?.includes(target.id))return result('BLOCK','Attività protetta dalla policy: approvazione non ammessa.');
  const authorization=policy.authorization[action.type];
  if(authorization==='none')return result('BLOCK','Tipo di azione non autorizzato dall’utente.');
  const reasons=[];
  if(authorization==='review')reasons.push('L’utente richiede approvazione per questo tipo di azione.');
  // Reversibilità ed effetti sono ricavati dal tipo e dal calendario del simulatore.
  if(target.external || action.type==='send_message')reasons.push('Conseguenze verso altre persone: serve revisione umana.');
  if(action.type==='send_message')reasons.push('Un messaggio inviato non è reversibile nel simulatore.');
  if(action.minutes>policy.maxAutomaticMinutes)reasons.push('Superata la soglia di minuti delegati automaticamente.');
  return reasons.length?result('REVIEW',...reasons):result('ALLOW','Tipo autorizzato, attività non protetta, modifica reversibile entro la soglia e senza effetti esterni.');
}
// Token di contesto locale: non è una firma crittografica o un confine di sicurezza.
export function contextKey(action,policy,schedule){
  const target=schedule.find(t=>t.id===action.targetId);
  return JSON.stringify([action.id,action.type,action.targetId,action.minutes,policy,target]);
}
