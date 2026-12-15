import {statuses,naReasons} from './requirements.js';
export const emptyAssessment=()=>({status:'unexamined',reviewed:false,correction:false,reason:''});
export function updateAssessment(previous,patch,requirement){const next={...previous,...patch};if(!Object.hasOwn(statuses,next.status))throw new Error('Stato non valido');if(next.reviewed&&!requirement.available)throw new Error('Il documento è mancante: non può essere verificato');if(next.status==='na'&&!Object.hasOwn(naReasons,next.reason))throw new Error('Scegli una motivazione per la non applicabilità');if(next.status==='prepared'&&!next.correction)throw new Error('Predisponi prima l’intervento correttivo');return next;}
export function progress(items,requirements){
 const rows=requirements.map(r=>({r,a:items[r.id]}));
 return {examined:rows.filter(({a})=>a.status!=='unexamined').length,total:rows.length,
  // Predisporre un piano ed esaminare una bozza non validano la sua efficacia.
  open:rows.filter(({a})=>['issue','insufficient','prepared'].includes(a.status)).length,
  missing:rows.filter(({r,a})=>!r.available||!a.reviewed).length};
}
