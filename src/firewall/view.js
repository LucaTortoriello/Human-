import {createSession} from './session.js';
import {actionTypes,typeLabels} from './scenario.js';

// I template contengono esclusivamente testi interni. Dati e audit passano da textContent.
export function mountFirewall(root) {
  root.innerHTML=`<section class="intro"><p class="eyebrow">AUTORIZZARE LA DELEGA</p><h1>Un obiettivo all’agente.<br>I confini restano tuoi.</h1><p>Libera 90 minuti nella giornata: l’agente propone, la policy decide quali azioni possono procedere.</p><p class="notice">Simulazione deterministica: nessun LLM, account esterno, invio di messaggi o API. Calendario, azioni ed esecuzioni sono sintetici e restano nella memoria della scheda.</p></section>
  <div class="columns"><section class="panel"><h2>1. Configura la delega</h2><form id="policy-form"><div id="authorizations"></div><fieldset><legend>Attività protette: mai eseguire</legend><div id="protected"></div></fieldset><label>Massimo per singola azione automatica (minuti)<input id="automatic-limit" type="number" min="0" max="90" required></label><p class="hint">Effetti esterni e messaggi irreversibili richiedono comunque REVIEW. Una nuova policy rivaluta le proposte aperte e può eseguire subito le azioni ALLOW; non annulla quelle già eseguite.</p><button>Applica policy</button></form></section>
  <section class="panel"><h2>2. Obiettivo: libera 90 minuti</h2><p id="progress" role="status"></p><button id="propose">Genera e valuta proposte</button><button id="reset" class="secondary">Reset completo</button><p class="hint">Generando le proposte autorizzi l’applicazione della policy visibile: ALLOW esegue subito; REVIEW resta in attesa; BLOCK impedisce l’esecuzione. Il reset ripristina calendario e policy e cancella l’audit in memoria.</p><h3>Calendario sintetico</h3><ul id="schedule"></ul></section></div>
  <section class="panel"><h2>3. Richieste intercettate</h2><p>ALLOW = esecuzione automatica · REVIEW = approvazione esplicita · BLOCK = esecuzione vietata.</p><div id="actions"></div></section>
  <section class="panel"><h2>4. Audit delle decisioni</h2><p class="hint">Registro locale in ordine di evento; nessun invio o conservazione dopo reset/ricaricamento. Non è un audit resistente a manomissioni.</p><ol id="audit"></ol></section><p id="feedback" role="status"></p>`;
  let session=createSession(), policyDirty=false;
  const $=s=>root.querySelector(s);
  function element(tag,text,className){const el=document.createElement(tag);if(text!==undefined)el.textContent=text;if(className)el.className=className;return el;}
  const categoryLabels={work:'Lavoro',optional:'Attività facoltative',health:'Salute e pause',personal:'Tempo personale'};
  for(const type of actionTypes){const label=element('label',typeLabels[type]),select=element('select');select.name=type;for(const [value,text] of [['automatic','Automatico entro i limiti'],['review','Solo con approvazione'],['none','Non autorizzato']]){const option=element('option',text);option.value=value;select.append(option);}label.append(select);$('#authorizations').append(label);}
  for(const [category,text] of Object.entries(categoryLabels)){const label=element('label',undefined,'check'),input=element('input');input.type='checkbox';input.value=category;input.name='protected';label.append(input,document.createTextNode(text));$('#protected').append(label);}
  function fillPolicy(){const {policy}=session.snapshot();for(const t of actionTypes)$('#authorizations').querySelector(`[name="${t}"]`).value=policy.authorization[t];$('#automatic-limit').value=policy.maxAutomaticMinutes;root.querySelectorAll('[name="protected"]').forEach(input=>{input.checked=policy.protectedCategories.includes(input.value);});}
  function render(){
    const state=session.snapshot();
    $('#progress').textContent=`${state.freedMinutes} / 90 minuti liberati oggi nel calendario simulato${state.freedMinutes>=90?' · Obiettivo raggiunto.':''}`;
    $('#propose').disabled=state.actions.length>0 || policyDirty;
    $('#actions').inert=policyDirty;
    $('#schedule').replaceChildren(...state.schedule.map(t=>element('li',`${t.title}: ${t.minutes} min · ${t.status==='today'?'oggi':t.status==='tomorrow'?'domani':'cancellata'}`)));
    $('#actions').replaceChildren(...state.actions.map(item=>{
      const {action,evaluation,status}=item,target=state.schedule.find(t=>t.id===action.targetId),card=element('article',undefined,'action');
      card.append(element('h3',`${action.id} · ${typeLabels[action.type]} · ${target?.title??action.targetId}`),element('p',`${evaluation.decision} · ${ {executed:'Eseguita (simulazione)',pending:'In attesa di approvazione',blocked:'Bloccata',rejected:'Rifiutata',ready:'Pronta'}[status]} · revisione ${item.revision}`,`decision ${evaluation.decision.toLowerCase()}`),element('p',`${action.minutes} minuti · ${evaluation.reasons.join(' ')}`));
      if(status==='pending')for(const [label,method] of [['Approva ed esegui','approve'],['Rifiuta','reject']]){const button=element('button',label);button.addEventListener('click',()=>{session[method](action.id);render();$('#feedback').textContent=`${action.id}: ${method==='approve'?'approvazione registrata':'proposta rifiutata'}.`;$('#feedback').focus();});card.append(button);}
      if(status!=='executed'){
        const details=element('details'),summary=element('summary','Modifica proposta e rivaluta'),form=element('form');
        const typeLabel=element('label','Tipo'),typeSelect=element('select');for(const type of actionTypes){const option=element('option',typeLabels[type]);option.value=type;typeSelect.append(option);}typeSelect.value=action.type;typeLabel.append(typeSelect);
        const targetLabel=element('label','Attività'),targetSelect=element('select');for(const t of state.schedule){const option=element('option',t.title);option.value=t.id;targetSelect.append(option);}targetSelect.value=action.targetId;targetLabel.append(targetSelect);
        const minutesLabel=element('label','Minuti (messaggio: 0)'),minutesInput=element('input');minutesInput.type='number';minutesInput.min=0;minutesInput.max=90;minutesInput.required=true;minutesInput.value=action.minutes;minutesLabel.append(minutesInput);
        form.append(typeLabel,targetLabel,minutesLabel,element('p','La modifica annulla la decisione precedente. Una nuova decisione ALLOW esegue subito la proposta.','hint'),element('button','Salva e rivaluta'));
        form.addEventListener('submit',event=>{event.preventDefault();session.edit(action.id,{type:typeSelect.value,targetId:targetSelect.value,minutes:Number(minutesInput.value)});render();$('#feedback').textContent=`${action.id}: nuova valutazione registrata.`;$('#feedback').focus();});details.append(summary,form);card.append(details);
      }
      return card;
    }));
    $('#audit').replaceChildren(...state.audit.map(entry=>element('li',`${entry.sequence}. ${entry.event} · ${JSON.stringify(Object.fromEntries(Object.entries(entry).filter(([k])=>!['sequence','event'].includes(k))))}`)));
  }
  $('#feedback').tabIndex=-1;
  $('#policy-form').addEventListener('input',()=>{policyDirty=true;$('#propose').disabled=true;$('#actions').inert=true;$('#feedback').textContent='Policy in modifica: applicala prima di generare o decidere sulle proposte.';});
  $('#policy-form').addEventListener('submit',event=>{event.preventDefault();const authorization={};for(const t of actionTypes)authorization[t]=$('#authorizations').querySelector(`[name="${t}"]`).value;policyDirty=false;session.setPolicy({authorization,protectedCategories:[...root.querySelectorAll('[name="protected"]:checked')].map(i=>i.value),maxAutomaticMinutes:Number($('#automatic-limit').value)});render();$('#feedback').textContent='Policy applicata e proposte aperte rivalutate.';});
  $('#propose').addEventListener('click',()=>{session.propose();render();});
  $('#reset').addEventListener('click',()=>{session=createSession();policyDirty=false;fillPolicy();render();$('#feedback').textContent='Sessione ripristinata: audit precedente cancellato.';});
  fillPolicy();render();
}
