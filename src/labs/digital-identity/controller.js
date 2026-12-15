import {activities,interests,healthRecords} from './data.js';
import {accessModes} from './preferences.js';
import {advertising} from './profiling.js';
import {IdentitySession} from './session.js';
import {variables,movingEstimate} from './twin.js';
import {pseudonymize,generalize,aggregate} from './transformations.js';
import {governanceViews,ehdsScenarios} from './content.js';
import {profileChart,twinChart} from './charts.js';
const format=(v,d=1)=>v===null?'Mancante':new Intl.NumberFormat('it-IT',{maximumFractionDigits:d}).format(v);
export function mountIdentity(main){
 const root=main.querySelector('#identity-lab'), $=s=>root.querySelector(s), state=new IdentitySession(), events=new AbortController();
 const text=(s,v)=>{$(s).textContent=v;}, announce=v=>text('#id-status',v);
 const listen=(target,type,fn)=>target.addEventListener(type,fn,{signal:events.signal});
 function table(selector,rows){const fragment=document.createDocumentFragment();for(const values of rows){const row=document.createElement('tr');values.forEach((value,i)=>{const cell=document.createElement(i===0?'th':'td');if(i===0)cell.scope='row';if(value instanceof Node)cell.append(value);else cell.textContent=value;row.append(cell);});fragment.append(row);}$(selector).replaceChildren(fragment);}
 function selectTab(key,focus=false){state.tab=key;for(const name of ['profile','privacy','twin']){const on=key===name,b=$(`#id-tab-${name}`);b.setAttribute('aria-selected',String(on));b.tabIndex=on?0:-1;$(`#id-panel-${name}`).hidden=!on;if(on&&focus)b.focus({preventScroll:true});}announce({profile:'Esperimento A. Le attività e le inferenze riguardano solo P-001.',privacy:'Esperimento B. Nessuna scelta di accesso è obbligatoria o valutata moralmente.',twin:'Esperimento C. Modello concettuale, nessun dato o sensore reale.'}[key]);}
 function renderProfile(){
  $('#id-profiling').checked=state.preferences.profiling;
  text('#id-collection',state.collecting?'Interrompi raccolta simulata':'Riprendi raccolta simulata');
  text('#id-capture-status',`Raccolta ${state.collecting?'attiva':'ferma'} · Profilazione ${state.preferences.profiling?'attiva':'ferma'}. La raccolta riguarda solo i pulsanti demo; nessun ascolto della navigazione reale.`);
  text('#id-event-count',`${state.events.length} eventi`);
  const eligible=state.events.filter(e=>e.eligible).length;
  text('#id-event-summary',`${state.events.length} record disponibili; ${eligible} eleggibili alla profilazione al momento della creazione. Nessuna stima inventata del loro valore economico.`);
  text('#id-profile-summary',state.profile.scores.some(n=>n>0)?'Interessi convenzionali, non identità':'Nessuna inferenza utilizzabile');
  text('#id-profile-state',state.preferences.profiling?'Aggiornamento attivo':'Storico non usato per annunci personalizzati');
  root.querySelectorAll('[data-activity]').forEach(button=>{button.disabled=!state.collecting;});$('#id-preset').disabled=!state.collecting;
  profileChart($('#id-profile-chart'),state.profile);
  table('#id-profile-rows',interests.map((name,i)=>{const button=document.createElement('button');button.dataset.correct=i;button.textContent=state.corrections[i]?'Rimuovi rettifica':'P-001: interesse non confermato';button.setAttribute('aria-pressed',String(Boolean(state.corrections[i])));button.setAttribute('aria-label',`${button.textContent}: ${name}`);return [name,String(state.profile.raw[i]),String(state.profile.scores[i]),button];}));
  text('#id-contributions',state.profile.contributions.length?state.profile.contributions.map(c=>`${c.eventId}: [${c.weights.join(', ')}]`).join(' · '):'Nessun evento eleggibile presente.');
  const rows=state.events.map(event=>{const button=document.createElement('button');button.dataset.deleteEvent=event.id;button.textContent='Elimina';button.setAttribute('aria-label',`Elimina evento ${event.id}`);return [event.id,event.category,event.timestamp,event.interaction,event.source,event.eligible?'Eleggibile alla creazione':'Solo registro, non profilabile',button];});
  if(rows.length)table('#id-event-rows',rows);else table('#id-event-rows',[['Nessuna traccia','—','—','—','—','—','—']]);
  const ad=advertising(state.preferences,state.profile,state.context);text('#id-ad',ad);text('#id-privacy-ad',ad);
 }
 function renderPreferences(){
  root.querySelectorAll('[data-access]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.access===state.preferences.mode)));
  const selected=accessModes.find(m=>m.id===state.preferences.mode);
  text('#id-preference-state',selected?`Scelta: ${selected.label}. Profilazione pubblicitaria effettivamente ${state.preferences.profiling?'attiva':'ferma'}. Tracce conservate: ${state.events.length}.`:'Nessuna scelta attiva. Profilazione spenta; lo storico, se presente, non è cancellato.');
  $('#id-context-theme').value=state.context;
  table('#id-access-rows',accessModes.map(m=>[m.label,m.id===state.preferences.mode?'Selezionata':'Non selezionata',m.cost,m.data,m.purpose,m.id===state.preferences.mode?(state.preferences.profiling?'Attiva':'Ferma'):m.profiling?'Prevista solo su scelta':'Non prevista',m.advertising,m.ethical]));
 }
 function renderTwin(){
  const twin=state.twin,estimate=twin.estimate();
  text('#id-twin-flow',twin.flow?'Interrompi flusso dati':'Riprendi flusso dati');$('#id-twin-next').disabled=twin.day>=twin.lastDay;
  text('#id-twin-state',`Giorno simulato ${twin.day}. Flusso ${twin.flow?'attivo':'interrotto'}. Ultimo aggiornamento G${estimate.asOf}. ${estimate.stale?'MODELLO NON AGGIORNATO: stima ferma allo storico ricevuto.':'Modello aggiornato all’ultima osservazione.'} ${twin.observations.length} osservazioni ricevute.`);
  $('#id-twin-variable').value=state.variable;twinChart($('#id-twin-chart'),twin,state.variable);
  const metrics=variables.map(v=>{const div=document.createElement('div'),dt=document.createElement('dt'),dd=document.createElement('dd'),small=document.createElement('small');dt.textContent=`Media ${v.label.toLowerCase()}`;dd.textContent=estimate.values[v.id]===null?'Non disponibile':`${format(estimate.values[v.id])} ${v.unit}`;small.textContent=`${estimate.counts[v.id]} valori disponibili nella finestra`;div.append(dt,dd,small);return div;});$('#id-twin-metrics').replaceChildren(...metrics);
  table('#id-twin-rows',Array.from({length:twin.day+1},(_,day)=>{const observation=twin.observations.find(o=>o.day===day);const at=observation?movingEstimate(twin.observations.filter(o=>o.day<=day)):null;return [`G${day}`,observation?format(observation.activity):'Non ricevuto',observation?format(observation.rest):'Non ricevuto',observation?format(observation.steps,0):'Non ricevuto',observation?'Ricevuto · campi mancanti espliciti':'Flusso interrotto / non acquisito',...variables.map(v=>at?format(at.values[v.id]):'Nessun aggiornamento')];}));
 }
 function renderGovernance(){
  root.querySelectorAll('[data-data-view]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.dataView===state.dataView)));
  const view=governanceViews[state.dataView];text('#id-transform-description',view.description);text('#id-transform-caption',`${view.label} · Dati sanitari interamente sintetici`);
  const pseudonymized=pseudonymize(healthRecords);
  let headers,rows;
  if(state.dataView==='direct'){headers=['ID fittizio','Nome fittizio','Età','Zona','Giorno','Attività min','Riposo ore','Passi'];rows=healthRecords.map(r=>[r.id,r.name,r.ageBand,r.zone,r.day,format(r.activity),format(r.rest),format(r.steps,0)]);}
  if(state.dataView==='pseudo'){headers=['Pseudonimo','Età','Zona','Giorno','Attività min','Riposo ore','Passi'];rows=pseudonymized.data.map(r=>[r.code,r.ageBand,r.zone,r.day,format(r.activity),format(r.rest),format(r.steps,0)]);}
  if(state.dataView==='generalized'){headers=['Età generalizzata','Attività per fascia','Passi per fascia'];rows=generalize(healthRecords).map(r=>[r.ageBand,r.activityBand,r.stepsBand]);}
  if(state.dataView==='aggregated'){headers=['Età ampia','Record','Media attività','Media riposo','Media passi'];rows=aggregate(healthRecords).map(r=>[r.ageBand,String(r.n),`${format(r.activity)} (n=${r.activityN})`,`${format(r.rest)} (n=${r.restN})`,`${format(r.steps)} (n=${r.stepsN})`]);}
  const head=document.createElement('tr');headers.forEach(h=>{const th=document.createElement('th');th.scope='col';th.textContent=h;head.append(th);});$('#id-transform-head').replaceChildren(head);table('#id-transform-rows',rows);
  $('#id-mapping-panel').hidden=state.dataView!=='pseudo';if(state.dataView!=='pseudo')$('#id-mapping-panel').open=false;
  table('#id-mapping-rows',pseudonymized.mapping.map(r=>[r.code,r.id,r.name]));
  root.querySelectorAll('[data-ehds]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.ehds===state.ehds)));
  const scenario=ehdsScenarios[state.ehds];text('#id-ehds-title',scenario.label);const nodes=[];
  for(const [key,label] of [['purpose','Finalità'],['access','Accesso'],['minimization','Minimizzazione'],['responsibility','Responsabilità']]){const div=document.createElement('div'),dt=document.createElement('dt'),dd=document.createElement('dd');dt.textContent=label;dd.textContent=scenario[key];div.append(dt,dd);nodes.push(div);}$('#id-ehds-details').replaceChildren(...nodes);
 }
 function renderAll(){renderProfile();renderPreferences();renderTwin();renderGovernance();}
 root.querySelectorAll('[data-identity-tab]').forEach(button=>{listen(button,'click',()=>selectTab(button.dataset.identityTab));listen(button,'keydown',event=>{const order=['profile','privacy','twin'],current=order.indexOf(state.tab),index={ArrowRight:(current+1)%3,ArrowLeft:(current+2)%3,Home:0,End:2}[event.key];if(index!==undefined){event.preventDefault();selectTab(order[index],true);}});});
 listen(root,'click',event=>{
  const b=event.target.closest('button');if(!b)return;
  if(b.dataset.activity){const added=state.addActivity(b.dataset.activity);renderProfile();renderPreferences();announce(added?'Evento sintetico registrato. Il profilo si aggiorna soltanto se la profilazione è attiva.':'Raccolta ferma: nessun evento registrato.');}
  if(b.dataset.deleteEvent){state.removeEvent(b.dataset.deleteEvent);renderProfile();renderPreferences();$('#id-log-title').focus({preventScroll:true});announce('Evento eliminato: interessi ricalcolati solo dalle tracce eleggibili rimaste.');}
  if(b.dataset.correct!==undefined){const i=Number(b.dataset.correct);state.correct(i,!state.corrections[i]);renderProfile();$(`[data-correct="${i}"]`).focus({preventScroll:true});announce('Rettifica di P-001 applicata. La traccia non è stata cancellata.');}
  if(b.dataset.access){state.selectAccess(b.dataset.access);renderProfile();renderPreferences();announce(`Scelta simulata aggiornata. Profilazione ${state.preferences.profiling?'attiva':'ferma'}; storico conservato.`);}
  if(b.dataset.dataView){state.dataView=b.dataset.dataView;renderGovernance();announce(governanceViews[state.dataView].description);}
  if(b.dataset.ehds){state.ehds=b.dataset.ehds;renderGovernance();announce(ehdsScenarios[state.ehds].label);}
  if(b.dataset.identityNext){selectTab(b.dataset.identityNext,true);$('.id-tabs').scrollIntoView({block:'start'});}
 });
 listen($('#id-profiling'),'change',event=>{state.toggleProfiling(event.target.checked);renderProfile();renderPreferences();announce(`Profilazione ${state.preferences.profiling?'abilitata tramite scelta personalizzata':'disattivata'}. Nessuna traccia precedente è cancellata o resa retroattivamente eleggibile.`);});
 listen($('#id-collection'),'click',()=>{state.collecting=!state.collecting;renderProfile();announce(state.collecting?'Raccolta sintetica ripresa.':'Raccolta sintetica interrotta. Il profilo precedente resta disponibile.');});
 listen($('#id-preset'),'click',()=>{state.presetEvents();renderProfile();renderPreferences();announce('Aggiunte quattro tracce sintetiche senza modificare le preferenze.');});
 listen($('#id-clear-profile'),'click',()=>{state.clearProfile();renderProfile();renderPreferences();announce('Tracce, inferenze e rettifiche cancellate; scelta revocata e raccolta ferma. Il Twin indipendente non è stato modificato.');});
 listen($('#id-disable-profiling'),'click',()=>{state.toggleProfiling(false);renderProfile();renderPreferences();announce('Profilazione ferma: dati precedenti conservati, nessun nuovo aggiornamento pubblicitario.');});
 listen($('#id-revoke'),'click',()=>{state.preferences.revoke();renderProfile();renderPreferences();announce('Scelta revocata. Profilazione ferma e storico conservato.');});
 listen($('#id-context-theme'),'change',event=>{state.context=Number(event.target.value);renderProfile();renderPreferences();announce('Tema della pagina aggiornato senza dedurre interessi dallo storico.');});
 listen($('#id-twin-next'),'click',()=>{state.twin.advance();renderTwin();announce($('#id-twin-state').textContent);});
 listen($('#id-twin-flow'),'click',()=>{state.twin.flow=!state.twin.flow;renderTwin();announce(state.twin.flow?'Flusso ripreso: il prossimo avanzamento acquisirà un nuovo dato; nessun recupero automatico dei giorni persi.':'Flusso interrotto: avanza nel tempo per osservare la stima che diventa obsoleta.');});
 listen($('#id-twin-preset'),'click',()=>{state.twin.preset();renderTwin();announce('Preset Twin al giorno 4: un valore di riposo manca; la media usa solo i valori disponibili.');});
 listen($('#id-twin-reset'),'click',()=>{state.twin.reset();renderTwin();announce('Twin ripristinato al giorno 0 con flusso attivo.');});
 listen($('#id-twin-variable'),'change',event=>{state.variable=event.target.value;renderTwin();announce('Variabile del grafico aggiornata.');});
 listen($('#id-reset-all'),'click',()=>{state.reset();renderAll();root.querySelectorAll('details').forEach(d=>{d.open=false;});selectTab('profile');announce('Laboratorio ripristinato: nessuna scelta di accesso, profilazione spenta, registro vuoto e Twin al giorno 0.');});
 renderAll();selectTab('profile');const cleanup=()=>events.abort();
 cleanup.presentation={select:key=>selectTab(key),stop:()=>{state.collecting=false;state.twin.flow=false;state.toggleProfiling(false);renderAll();announce('Raccolta, profilazione e flusso Twin interrotti. Lo storico resta disponibile.');}};
 return cleanup;
}
