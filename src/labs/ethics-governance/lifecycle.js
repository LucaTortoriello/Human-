import {getScenario,purposes} from './scenarios.js';
export const phases=[
 ['problem','Definizione del problema','Responsabile di progetto','Definire bisogno, alternative e persone coinvolte','Analisi del bisogno con gli interessati','Automatizzare un problema mal definito','Scegliere anche di non sviluppare'],
 ['design','Progettazione','Responsabile architettura','Limitare delega e definire possibilità di arresto','Specifiche di supervisione e limiti','Controllo umano soltanto nominale','Rendere contestabili le azioni'],
 ['data','Raccolta dei dati','Referente governance dati','Motivare fonti, rappresentazione e accessi','Scheda provenienza e minimizzazione','Campioni selettivi e dati non pertinenti','Condizionare chi sarà rappresentato'],
 ['development','Sviluppo','Responsabile sviluppo','Documentare regole e versioni','Versioni, test e log tecnici','Metriche usate come unico obiettivo','Incorporare scelte di valore nel codice'],
 ['validation','Validazione','Responsabile validazione','Verificare limiti e condizioni di errore','Test indipendenti e scenari di danno','Validità assunta fuori contesto','Richiedere correzioni prima dell’uso'],
 ['introduction','Introduzione','Responsabile introduzione','Verificare ruoli giuridici, formazione e obblighi','Dossier e decisione motivata','Disponibilità tecnica scambiata per ammissibilità','Autorizzare, rinviare o rinunciare'],
 ['use','Utilizzo','Responsabile operativo','Controllare e consentire contestazioni','Istruzioni e registro di revisione','Automation bias e dipendenza','Conservare competenza e autonomia'],
 ['monitoring','Monitoraggio','Responsabile impatti','Riesaminare effetti, incidenti e cambiamenti','Registro incidenti e revisioni','Danni che emergono dopo l’introduzione','Correggere, sospendere o ritirare']
];
export function lifecycleFor(id,f){const s=getScenario(id);return phases.map(([key,title,owner,decision,evidence,issue,consequence])=>({id:key,title,owner:`${owner} · team fittizio ${s.id}`,decision:`${decision}. Finalità attuale: ${purposes[f.purpose]??'non documentata'}.`,evidence:`${evidence} per ${s.focus}.`,issue,consequence}));}
