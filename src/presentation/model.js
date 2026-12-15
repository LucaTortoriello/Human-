export const steps=Object.freeze([
 {id:'intro',label:'Introduzione',title:'HUMAN+',seconds:60},
 {id:'agency',label:'Agire',title:'L’essere umano che agisce',question:'Più automazione significa più autonomia?',lab:'human-agency',seconds:90,conclusion:'La qualità della prestazione non coincide necessariamente con lo sviluppo delle capacità umane.',limit:'Misure geometriche del cursore: non misurano autonomia, apprendimento o sense of agency. Nessuna validità clinica.'},
 {id:'data',label:'Conoscere',title:'L’essere umano che conosce',question:'Il dato rappresenta davvero la realtà?',lab:'data',seconds:90,conclusion:'Ogni dato nasce da una scelta di rappresentazione; ogni risultato richiede interpretazione.',limit:'Dati sintetici; risultati calcolati dai modelli. Seed dimostrativi selezionati. Nessuna validazione clinica o garanzia di equità; il modello categorico non è un LLM.'},
 {id:'intelligence',label:'Comprendere',title:'L’essere umano che comprende',question:'Elaborare equivale a comprendere?',lab:'intelligence',seconds:90,conclusion:'La plausibilità di un output non basta a giustificare una decisione.',limit:'Scenario e punteggi fittizi, testi predefiniti. Nessun LLM o interlocutore in diretta; la formula non dimostra cause, comprensione o correttezza dell’impiego.'},
 {id:'identity',label:'Relazionarsi',title:'L’essere umano che si relaziona',question:'La persona coincide con il suo profilo digitale?',lab:'digital-identity',seconds:90,conclusion:'Una rappresentazione digitale può descrivere alcuni aspetti della persona, ma non esaurisce la sua identità.',limit:'Attività interamente sintetiche; nessun sensore reale. Profilazione inizialmente spenta. Twin concettuale e media mobile, senza previsioni cliniche o anonimizzazione garantita.'},
 {id:'governance',label:'Decidere',title:'L’essere umano che decide',question:'Chi risponde delle decisioni delegate?',lab:'ethics-governance',seconds:90,conclusion:'La delega operativa non trasferisce alla macchina la responsabilità morale.',limit:'Caso HR fittizio. Classificazione e checklist ridotte, non una valutazione completa o un certificato. Verifica normativa delimitata al 15 dicembre 2026; una misura predisposta non è validata.'},
 {id:'conclusion',label:'Conclusione',title:'Human Flourishing',seconds:60}
]);
export const plannedSeconds=steps.reduce((n,s)=>n+s.seconds,0);
export function stepIndex(id='intro'){return steps.findIndex(s=>s.id===id);}
export function presentationTarget(hash){const [path,query='']=hash.replace(/^#/,'').split('?');return path==='/presentation'?stepIndex(new URLSearchParams(query).get('step')??'intro'):-1;}
export const stepRoute=index=>{if(!Number.isInteger(index)||index<0||index>=steps.length)throw new RangeError('Tappa non valida');return '#/presentation'+(index?`?step=${steps[index].id}`:'');};
export function adjacent(index,direction){if(!Number.isInteger(index)||index<0||index>=steps.length||![1,-1].includes(direction))throw new RangeError('Navigazione non valida');return Math.max(0,Math.min(steps.length-1,index+direction));}
export class PresentationClock{
 constructor(){this.reset();}
 reset(){this.accumulated=0;this.since=null;this.started=false;}
 start(now){if(!Number.isFinite(now))throw new TypeError('Tempo non valido');if(this.since===null){this.since=now;this.started=true;}}
 elapsed(now){return this.accumulated+(this.since===null?0:Math.max(0,now-this.since));}
 pause(now){this.accumulated=this.elapsed(now);this.since=null;}
 get running(){return this.since!==null;}
}
export const presentationSession={clock:new PresentationClock(),resumeOnMount:false};
export function shortcutAction(key,{interactive=false,alt=false,ctrl=false,meta=false,shift=false}={}){if(interactive||alt||ctrl||meta||shift)return null;return {ArrowRight:1,PageDown:1,ArrowLeft:-1,PageUp:-1}[key]??null;}
export const timeLabel=ms=>{const s=Math.floor(Math.max(0,ms)/1000);return `${String(Math.floor(s/60)).padStart(2,'0')}:${String(s%60).padStart(2,'0')}`;};
