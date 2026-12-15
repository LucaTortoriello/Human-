import {EthicsSession,decisions,reasons} from './state.js';
import {getScenario,purposes} from './scenarios.js';
import {statuses,naReasons} from './requirements.js';
import {lifecycleFor} from './lifecycle.js';
import {conditionLabels} from './view.js';

export function mountEthics(root){
 const session=new EthicsSession(),abort=new AbortController();let timer=null,disposed=false,renderedCase='';
 const $=s=>root.querySelector(s),all=s=>[...root.querySelectorAll(s)];
 const node=(tag,text,className)=>{const e=document.createElement(tag);if(text!==undefined)e.textContent=text;if(className)e.className=className;return e;};
 const say=t=>{$('#eg-status').textContent=t;};
 const clear=()=>{clearTimeout(timer);timer=null;};
 function dl(target,rows){target.replaceChildren();for(const [term,text] of rows)target.append(node('dt',term),node('dd',text));}
 function optionSelect(id,values){const e=node('select');e.id=id;for(const [v,t] of Object.entries(values)){const o=node('option',t);o.value=v;e.append(o);}return e;}
 function check(labelText,action,id){const label=node('label',undefined,'eg-check'),input=node('input');input.type='checkbox';input.dataset.egRequirement=id;input.dataset.egAction=action;label.append(input,document.createTextNode(labelText));return label;}
 function renderRequirements(){const container=$('#eg-requirements');container.replaceChildren();for(const r of session.requirements){
  const details=node('details',undefined,'eg-detail eg-requirement');details.id=`eg-requirement-${r.id}`;details.open=r.id==='agency';details.append(node('summary',`${String(r.number).padStart(2,'0')} · ${r.title}`));details.append(node('p',r.question));
  const list=node('dl');dl(list,[['Evidenza dimostrativa',`${r.available?'Disponibile nel dossier fittizio':'Mancante nel dossier fittizio'} · ${r.evidence}`],['Criticità da verificare',r.issue],['Intervento possibile',r.correction],['Responsabile umano',r.owner]]);details.append(list);
  const review=check('Ho esaminato la scheda dimostrativa disponibile','reviewed',r.id);review.firstElementChild.disabled=!r.available;details.append(review,check('Predisponi il piano correttivo indicato (simulato, non attuato)','correction',r.id));
  const reasonLabel=node('label','Motivazione se non applicabile');const reason=optionSelect(`eg-na-${r.id}`,{'':'Scegli una motivazione',...naReasons});reason.dataset.egRequirement=r.id;reason.dataset.egAction='reason';reasonLabel.append(reason);details.append(reasonLabel);
  const statusLabel=node('label','Stato della valutazione');const status=optionSelect(`eg-assessment-${r.id}`,statuses);status.dataset.egRequirement=r.id;status.dataset.egAction='status';statusLabel.append(status);details.append(statusLabel, node('p',undefined,'eg-small'));details.lastChild.id=`eg-evidence-state-${r.id}`;container.append(details);
 }}
 function paint(){
  const c=session.current,s=getScenario(c.scenarioId),classification=session.classification,o=c.oversight;
  if(renderedCase!==c.id){renderRequirements();renderedCase=c.id;$('#eg-decision').value='';$('#eg-reason').value='';}
  $('#eg-scenario').value=c.scenarioId;$('#eg-purpose').value=c.features.purpose;
  for(const [key] of Object.entries(conditionLabels))$(`[data-eg-condition="${key}"]`).checked=c.features[key];
  $('#eg-case').textContent=`${c.id} · ${session.archives.length} valutazioni archiviate`;
  $('#eg-context-scenario').textContent=`${s.title} · ${classification.label}`;
  dl($('#eg-dossier'),[['Finalità attuale',purposes[c.features.purpose]],['Contesto del dossier di partenza',s.context],['Soggetti coinvolti',s.stakeholders],['Beneficio possibile / dichiarato',s.benefit],['Rischi per la persona',s.risk],['Condizioni e limiti','Solo gli impieghi modellati; varianti e altre normative richiedono una verifica specifica. Cambiare finalità non valida il vecchio dossier.']]);
  const result=$('#eg-result');result.dataset.category=classification.category;result.replaceChildren(node('h3',classification.label),node('p',classification.reason),node('p',`Riferimenti: ${classification.refs.join(' · ')||'da verificare'}`),node('p',classification.transparency.length?`Obbligo sovrapposto: ${classification.transparency.join('; ')}`:'Trasparenza art. 50(1): non attivata dalle caratteristiche dichiarate; verificare comunque gli altri obblighi.'),node('p',classification.consequence));
  for(const e of all('[data-eg-level]'))e.classList.toggle('is-current',e.dataset.egLevel===classification.category);
  const p=session.summary;$('#eg-progress').textContent=`${p.examined} / ${p.total} requisiti esaminati`;$('#eg-open').textContent=`${p.open} criticità aperte · ${p.missing} evidenze mancanti o non esaminate`;$('#eg-progress-bar').value=p.examined;
  for(const r of session.requirements){const a=c.assessments[r.id];$(`#eg-assessment-${r.id}`).value=a.status;$(`#eg-na-${r.id}`).value=a.reason;for(const key of ['reviewed','correction'])$(`[data-eg-requirement="${r.id}"][data-eg-action="${key}"]`).checked=a[key];$(`#eg-evidence-state-${r.id}`).textContent=a.status==='na'?'Motivazione dichiarata, non convalidata automaticamente.':a.status==='prepared'?'Misura predisposta; efficacia non validata. La criticità resta aperta.':'Lo stato documenta una valutazione umana simulata, non una conformità.';}
  $('#eg-mode').value=o.mode;$('#eg-limit').value=String(o.limit);$('#eg-conditions').checked=o.conditions;
  const running=o.status==='running',blocked=['prohibited','unknown'].includes(classification.category);
  for(const id of ['mode','limit','conditions'])$(`#eg-${id}`).disabled=running;
  $('#eg-start').disabled=o.status!=='idle'||blocked||(o.mode==='hic'&&!o.conditions);
  $('#eg-accept').disabled=$('#eg-reject').disabled=o.pending===null;
  $('#eg-stop').disabled=!running;$('#eg-restore').disabled=!['stopped','completed'].includes(o.status);
  $('#eg-mode-description').textContent={hitl:'Ogni proposta attende conferma o rifiuto umano; il tempo non la approva.',hotl:'Eventi automatici ogni 900 ms: controlla il registro e usa lo stop.',hic:'Definisci prima limite e condizioni. Il processo procede soltanto entro questo perimetro.'}[o.mode];
  $('#eg-process').textContent=`${{idle:'Pronto',running:'In esecuzione',stopped:'Arrestato: serve ripristino esplicito',completed:'Sequenza completata'}[o.status]} · ${o.cursor}/${o.limit} eventi risolti.${o.pending?` Proposta in attesa: ${o.pending}.`:''}${blocked?' Avvio bloccato dal dossier attuale.':''}`;
  $('#eg-events').replaceChildren(...o.events.map(e=>node('li',`${e.kind} · ${e.proposal}`)));
  const phase=lifecycleFor(c.scenarioId,c.features).find(x=>x.id===c.phase);const phasePanel=$('#eg-phase');phasePanel.replaceChildren(node('h3',phase.title));const phaseDl=node('dl');dl(phaseDl,[['Responsabile',phase.owner],['Decisioni',phase.decision],['Evidenze necessarie',phase.evidence],['Possibili criticità',phase.issue],['Conseguenze',phase.consequence]]);phasePanel.append(phaseDl);
  for(const b of all('[data-eg-phase]'))b.setAttribute('aria-pressed',String(b.dataset.egPhase===c.phase));
  $('#eg-decision option[value="proceed"]').disabled=blocked;if(blocked&&$('#eg-decision').value==='proceed')$('#eg-decision').value='';
  $('#eg-final-boundary').textContent=blocked?'Procedere non è selezionabile: il caso è vietato o non classificabile. Una checklist non rimuove questo limite.':'“Procedere” resta subordinato a ulteriori verifiche: non autorizza un impiego reale. Gli aspetti non esaminati restano visibili nel report.';
  $('#eg-report').replaceChildren(node('p',`${c.id} · ${s.title} · ${classification.label}`),node('p',`${p.examined}/7 requisiti esaminati; ${p.open} criticità aperte; ${p.missing} evidenze mancanti o non esaminate.`),node('p',c.final?`Decisione: ${decisions[c.final.decision]}. Motivazione: ${reasons[c.final.reason]}.`:'Nessuna decisione finale registrata per questa valutazione.'),node('p','Evidenze fittizie. Il report non è un certificato di conformità.'));
  $('#eg-audit-summary').textContent=`Registro cronologico · ${session.audit.entries.length} interazioni · tutti i dossier`;
  $('#eg-archives').replaceChildren(...session.archives.map(a=>node('p',`${a.id} · ${getScenario(a.scenarioId).title} · ${a.final?decisions[a.final.decision]:'nessuna decisione attuale'} · archivio separato`)));
  $('#eg-audit').replaceChildren(...session.audit.entries.map(e=>{const li=node('li');li.append(node('strong',`${e.sequence} · ${e.caseId} · ${e.action}`));const details=node('details');details.append(node('summary','Dettagli dell’interazione'),node('pre',JSON.stringify(e.detail,null,2)));li.append(details);return li;}));
 }
 function schedule(){clear();const o=session.current.oversight;if(disposed||o.status!=='running'||o.pending!==null)return;const caseId=session.current.id;timer=setTimeout(()=>{timer=null;if(disposed||session.current.id!==caseId)return;session.control('tick');paint();schedule();},900);}
 function run(action,success){try{action();paint();schedule();if(success)say(success);}catch(error){paint();say(error.message);}}
 function tab(key,focus=true){const current=$('[role="tab"][aria-selected="true"]')?.dataset.egTab;if(current!==key&&session.current.oversight.status==='running'){clear();session.control('stop');paint();say('Processo arrestato al cambio esperimento. Ripristino esplicito richiesto.');}for(const b of all('[data-eg-tab]')){const active=b.dataset.egTab===key;b.setAttribute('aria-selected',String(active));b.tabIndex=active?0:-1;$(`#eg-panel-${b.dataset.egTab}`).hidden=!active;}if(focus)$(`#eg-tab-${key}`).focus();}
 root.addEventListener('click',event=>{const b=event.target.closest('button');if(!b)return;
  if(b.dataset.egTab){tab(b.dataset.egTab);return;}if(b.dataset.egNext){tab(b.dataset.egNext);return;}
  if(b.dataset.egPhase){run(()=>session.selectPhase(b.dataset.egPhase));return;}
  if(b.id==='eg-reset'){clear();session.reset();renderedCase='';paint();tab('risk');say('Reset completo: archivi e registro cancellati. Preset HR ripristinato.');return;}
  const action={'eg-start':'start','eg-accept':'accept','eg-reject':'reject','eg-stop':'stop','eg-restore':'restore'}[b.id];
  if(action){clear();run(()=>session.control(action),action==='stop'?'Processo realmente arrestato; nessun evento avanzerà fino al ripristino.':'Comando di supervisione registrato.');return;}
  if(b.id==='eg-export'){const blob=new Blob([JSON.stringify(session.report(),null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),a=node('a');a.href=url;a.download='engineering-responsibility-report-simulazione.json';a.click();URL.revokeObjectURL(url);say('Report esportato localmente, senza trasmissioni.');}
 },{signal:abort.signal});
 root.addEventListener('change',event=>{const e=event.target;
  if(e.id==='eg-scenario'){clear();run(()=>session.selectScenario(e.value),'Nuovo dossier: valutazioni ed evidenze precedenti archiviate separatamente.');return;}
  if(e.id==='eg-purpose'||e.dataset.egCondition){clear();run(()=>session.changeConditions(e.id==='eg-purpose'?{purpose:e.value}:{[e.dataset.egCondition]:e.checked}),'Condizioni modificate: aperta una nuova valutazione, senza riutilizzare le revisioni precedenti.');return;}
  if(e.dataset.egRequirement){run(()=>session.assess(e.dataset.egRequirement,{[e.dataset.egAction]:e.type==='checkbox'?e.checked:e.value}),'Valutazione aggiornata; nessuna conformità attribuita.');return;}
  if(['eg-mode','eg-limit','eg-conditions'].includes(e.id))run(()=>session.control('configure',{[{'eg-mode':'mode','eg-limit':'limit','eg-conditions':'conditions'}[e.id]]:e.id==='eg-limit'?Number(e.value):e.type==='checkbox'?e.checked:e.value}),'Perimetro di supervisione aggiornato.');
 },{signal:abort.signal});
 root.addEventListener('keydown',event=>{const tabs=all('[data-eg-tab]'),i=tabs.indexOf(event.target);if(i<0)return;const next={ArrowRight:(i+1)%3,ArrowLeft:(i+2)%3,Home:0,End:2}[event.key];if(next===undefined)return;event.preventDefault();tab(tabs[next].dataset.egTab);},{signal:abort.signal});
 $('#eg-final-form').addEventListener('submit',event=>{event.preventDefault();run(()=>session.finalize($('#eg-decision').value,$('#eg-reason').value),'Decisione umana e motivazione registrate nel report.');},{signal:abort.signal});
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&session.current.oversight.status==='running'){clear();session.control('stop');paint();say('Processo arrestato perché la pagina non è visibile.');}},{signal:abort.signal});
 paint();say('Preset HR pronto: classificazione, evidenze, decisione.');
 const stopProcess=()=>{clear();if(session.current.oversight.status==='running')run(()=>session.control('stop'),'Processo arrestato. Ripristino esplicito richiesto.');};
 const cleanup=()=>{disposed=true;clear();abort.abort();if(session.current.oversight.status==='running')session.control('stop');};
 cleanup.presentation={select:key=>tab(key,false),stop:stopProcess,suspend:stopProcess};
 return cleanup;
}
