import {getScenario,purposes} from './scenarios.js';
export const statuses={unexamined:'Non esaminato',issue:'Criticità individuata',insufficient:'Evidenza insufficiente',prepared:'Misura predisposta',na:'Non applicabile, con motivazione'};
export const naReasons={outside:'Attività esclusa dal perimetro dichiarato: da verificare',alternative:'Requisito trattato da un processo distinto: evidenza da richiedere'};
const definitions=[
 ['agency','Intervento e sorveglianza umani','Chi può contestare e fermare l’azione?','Protocollo di revisione umana','Conferma ridotta a formalità','Prevedere revisione competente e canale di ricorso','Responsabile operativo'],
 ['safety','Robustezza tecnica e sicurezza','Come si riconoscono e gestiscono gli errori?','Piano di test e fallback','Test fuori contesto non documentati','Predisporre test di errore e procedura di fallback','Responsabile validazione'],
 ['privacy','Privacy e governance dei dati','Quali dati sono necessari e chi vi accede?','Mappa delle fonti e degli accessi','Origine o minimizzazione da verificare','Revisionare accessi, necessità e conservazione','Referente governance dati'],
 ['transparency','Trasparenza','La persona comprende ruolo e limiti del sistema?','Bozza informativa e scheda del sistema','Limiti non comunicati in modo comprensibile','Preparare spiegazione e informativa accessibile','Responsabile comunicazione'],
 ['fairness','Diversità, non discriminazione ed equità','Chi rischia di essere escluso dal modello?','Protocollo di confronto tra gruppi','Rappresentatività e ricorso da verificare','Coinvolgere interessati e analizzare esclusioni','Referente inclusione'],
 ['wellbeing','Benessere sociale e ambientale','Quali capacità umane e risorse vengono coinvolte?','Scheda impatti organizzativi e ambientali','Efficienza scambiata per benessere','Valutare effetti su lavoro, relazioni e risorse','Responsabile impatti'],
 ['accountability','Accountability','Chi risponde della scelta e delle correzioni?','Matrice delle responsabilità e registro','Responsabilità distribuita senza titolare','Assegnare titolare e procedura di revisione','Responsabile di progetto']
];
export function requirementsFor(id,features){
 const s=getScenario(id),changed=features.purpose!==s.purpose;
 const focus=changed?(purposes[features.purpose]??'finalità non documentata'):s.focus;
 return definitions.map(([key,title,question,evidence,issue,correction,owner],i)=>({
  id:key,title,question:`${question} Ambito: ${purposes[features.purpose]??'non documentato'}.`,
  evidence:`${evidence} · dossier ${s.id} · ${focus}. Documento sintetico dimostrativo.${changed?' Finalità modificata: richiedere nuove evidenze.':''}`,
  available:!changed&&!['safety','fairness'].includes(key),issue:`${issue} per ${focus}.`,
  correction:`${correction} per ${focus}.`,owner:`${owner} · team fittizio ${s.id}`,scenarioId:id,number:i+1
 }));
}
