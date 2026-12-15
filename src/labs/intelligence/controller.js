import { getScenario } from './scenarios.js';
import { evaluateRule, decisionFeedback } from './decision.js';
import { scoreModel, counterfactual, DEFAULT_INPUTS, DEFAULT_WEIGHTS } from './scoring.js';
import { IntelligenceSession } from './session.js';
import { revealToy, revealImitation, inspectClaim } from './text-experiments.js';
import { renderContributions } from './charts.js';

const number=(n,d=1)=>new Intl.NumberFormat('it-IT',{minimumFractionDigits:d,maximumFractionDigits:d}).format(n);

export function mountIntelligence(main) {
  const root=main.querySelector('#intelligence-lab');
  const $=selector=>root.querySelector(selector);
  const text=(selector,value)=>{ $(selector).textContent=value; };
  const session=new IntelligenceSession();
  const events=new AbortController();
  const listen=(target,type,fn)=>target.addEventListener(type,fn,{signal:events.signal});
  const announce=message=>text('#int-status',message);

  function selectTab(key,focus=false) {
    session.tab=key;
    for (const name of ['reasoning','box','texts']) {
      const selected=name===key, button=$(`#int-tab-${name}`);
      button.setAttribute('aria-selected',String(selected)); button.tabIndex=selected?0:-1;
      $(`#int-panel-${name}`).hidden=!selected;
      if (selected&&focus) button.focus({preventScroll:true});
    }
    announce({reasoning:'Esperimento A. Il confronto numerico non stabilisce la causa.',box:'Esperimento B. Black Box e White Box usano lo stesso modello.',texts:'Esperimento C. Testi dimostrativi, nessun interlocutore in diretta.'}[key]);
  }

  function createScenarioControls() {
    const scenario=getScenario(session.scenarioId);
    $('#int-scenario').value=scenario.id;
    const contexts=scenario.contexts.map((context,i)=>{
      const wrapper=document.createElement('div'), button=document.createElement('button'), p=document.createElement('p');
      button.dataset.revealContext=i; button.textContent=context.title; button.setAttribute('aria-expanded','false');
      button.setAttribute('aria-controls',`int-context-${i}`); p.id=`int-context-${i}`; p.textContent=context.text; p.hidden=true;
      wrapper.append(button,p); return wrapper;
    });
    $('#int-contexts').replaceChildren(...contexts);
    const hypotheses=scenario.hypotheses.map((item,i)=>{
      const button=document.createElement('button'); button.dataset.hypothesis=i; button.textContent=item.title;
      button.setAttribute('aria-pressed','false'); return button;
    });
    $('#int-hypothesis-options').replaceChildren(...hypotheses);
    renderReasoning();
  }

  function renderReasoning() {
    const scenario=getScenario(session.scenarioId), initial=scenario.initial, result=evaluateRule(initial);
    text('#int-initial-label',initial.label);
    text('#int-reading',`${initial.value} ${initial.unit}`);
    text('#int-rule',`Regola: ${initial.value} ${initial.operator==='>='?'≥':initial.operator} ${initial.threshold} ${initial.unit}. Soglia e lettura dimostrative.`);
    text('#int-rule-output',result?scenario.outputTrue:scenario.outputFalse);
    text('#int-extended-conclusion',scenario.conclusion);
    root.querySelectorAll('[data-reveal-context]').forEach((button,i)=>{
      const shown=session.contexts.has(i); button.setAttribute('aria-expanded',String(shown));
      $(`#int-context-${i}`).hidden=!shown;
    });
    root.querySelectorAll('[data-decision]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.decision===session.decision)));
    $('#int-decision-feedback').hidden=session.decision===null;
    if (session.decision) text('#int-decision-feedback',decisionFeedback(session.decision,session.contexts.size));
    $('#int-hypotheses').hidden=session.decision!=='hypothesis';
    root.querySelectorAll('[data-hypothesis]').forEach((button,i)=>button.setAttribute('aria-pressed',String(i===session.hypothesis)));
    text('#int-hypothesis-feedback',session.hypothesis===null?'Scegli una possibile spiegazione per leggere quali verifiche richiederebbe.':scenario.hypotheses[session.hypothesis].verification);
  }

  function renderScore() {
    const result=scoreModel(session.inputs,session.rawWeights,session.threshold);
    root.querySelectorAll('[data-box]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.box===session.box)));
    $('#int-white-panel').hidden=session.box!=='white'; $('#int-opacity-note').hidden=session.box!=='black';
    result.inputs.forEach((value,i)=>{
      $(`#int-input-${i}`).value=value; text(`#int-input-value-${i}`,String(value));
      $(`#int-weight-${i}`).value=session.rawWeights[i];
      text(`#int-weight-value-${i}`,`${session.rawWeights[i]} → ${number(result.weights[i]*100,2)}%`);
    });
    text('#int-score-value',number(result.score,2));
    text('#int-score-recommendation',result.recommend?'Raccomandazione: avviare una verifica tecnica del banco prova.':'La regola non suggerisce una verifica tecnica del banco prova.');
    text('#int-formula',`score ≈ ${result.weights.map((w,i)=>`${number(w,3)} × ${'ABC'[i]}`).join(' + ')} = ${number(result.score,2)}`);
    $('#int-threshold').value=session.threshold; text('#int-threshold-value',String(session.threshold));
    text('#int-score-rule',`Raccomandazione se score ≥ ${session.threshold}. Coefficienti visualizzati arrotondati; il calcolo usa i pesi normalizzati completi. Somma dei pesi = 1.`);
    renderContributions($('#int-contribution-chart'),result.contributions);
    const rows=result.inputs.map((value,i)=>{
      const row=document.createElement('tr');
      ['ABC'[i],String(value),number(result.weights[i],6),`${number(result.contributions[i],3)} punti`].forEach((v,j)=>{
        const cell=document.createElement(j===0?'th':'td'); if(j===0)cell.scope='row'; cell.textContent=v; row.append(cell);
      }); return row;
    });
    $('#int-contribution-rows').replaceChildren(...rows);
    $('#int-cf-input').value=session.cfIndex;
    const cf=counterfactual(session.inputs,session.rawWeights,session.threshold,session.cfIndex);
    text('#int-cf-result',cf?`Varia solo ${'ABC'[session.cfIndex]} da ${cf.from} a ${cf.value} (${cf.delta>0?'+':''}${cf.delta}). Il punteggio diventa ${number(cf.score,3)} e la raccomandazione ${cf.recommend?'si attiva':'si disattiva'}. È la variazione intera minima per questo input.`:`Non ottenibile variando solo ${'ABC'[session.cfIndex]} tra 0 e 100. Con gli altri input, pesi e soglia fissi, nessun valore ammesso cambia la raccomandazione.`);
  }

  function renderTexts() {
    for (const [attribute,selected] of [['toy',session.toyChoice],['imitation',session.imitationChoice],['claim',session.claimChoice]]) {
      root.querySelectorAll(`[data-${attribute}]`).forEach(button=>button.setAttribute('aria-pressed',String(String(selected)===button.dataset[attribute])));
    }
    $('#int-toy-reveal').hidden=session.toyChoice===null;
    text('#int-toy-reveal',session.toyChoice===null?'':revealToy(session.toyChoice));
    $('#int-imitation-reveal').hidden=session.imitationChoice===null;
    text('#int-template-code',session.imitationChoice===null?'':revealImitation(session.imitationChoice).code);
    text('#int-template-data',session.imitationChoice===null?'':`Dati fittizi del template: ${JSON.stringify(revealImitation(session.imitationChoice).data)}. Nessuna generazione statistica o apprendimento.`);
    $('#int-claim-feedback').hidden=session.claimChoice===null;
    text('#int-claim-feedback',session.claimChoice===null?'':inspectClaim(session.claimChoice).feedback);
  }

  root.querySelectorAll('[data-int-tab]').forEach(button=>{
    listen(button,'click',()=>selectTab(button.dataset.intTab));
    listen(button,'keydown',event=>{
      const order=['reasoning','box','texts'], current=order.indexOf(session.tab);
      const index={ArrowRight:(current+1)%3,ArrowLeft:(current+2)%3,Home:0,End:2}[event.key];
      if(index!==undefined){ event.preventDefault();selectTab(order[index],true); }
    });
  });
  listen($('#int-scenario'),'change',event=>{
    session.selectScenario(event.target.value);createScenarioControls();announce('Scenario fittizio ripristinato. La regola usa solo le premesse iniziali; il contesto è ancora da consultare.');
  });
  listen(root,'click',event=>{
    const button=event.target.closest('button'); if(!button)return;
    if(button.dataset.revealContext!==undefined){session.revealContext(Number(button.dataset.revealContext));renderReasoning();announce($(`#int-context-${button.dataset.revealContext}`).textContent);}
    if(button.dataset.decision){session.chooseDecision(button.dataset.decision);renderReasoning();announce($('#int-decision-feedback').textContent);}
    if(button.dataset.hypothesis!==undefined){session.chooseHypothesis(Number(button.dataset.hypothesis));renderReasoning();announce($('#int-hypothesis-feedback').textContent);}
    if(button.dataset.box){session.box=button.dataset.box;renderScore();announce(session.box==='white'?'White Box: formula, pesi e contributi visibili. Il risultato usa lo stesso algoritmo.':'Black Box: logica nascosta nell’interfaccia. Input e output restano gli stessi.');}
    if(button.dataset.toy){session.chooseToy(button.dataset.toy);renderTexts();announce($('#int-toy-reveal').textContent);}
    if(button.dataset.imitation){session.chooseImitation(button.dataset.imitation);renderTexts();announce('Origine rivelata: risposta A scritta e memorizzata; risposta B composta con il template mostrato.');}
    if(button.dataset.claim!==undefined){session.chooseClaim(Number(button.dataset.claim));renderTexts();announce($('#int-claim-feedback').textContent);}
    if(button.dataset.intNext){selectTab(button.dataset.intNext,true);$('.int-tabs').scrollIntoView({block:'start'});}
  });
  root.querySelectorAll('[data-score-input]').forEach(input=>listen(input,'input',event=>{
    session.inputs[Number(input.dataset.scoreInput)]=Number(event.target.value);renderScore();
    announce(`Punteggio aggiornato: ${$('#int-score-value').textContent}. ${$('#int-score-recommendation').textContent}`);
  }));
  root.querySelectorAll('[data-score-weight]').forEach(input=>listen(input,'input',event=>{
    session.rawWeights[Number(input.dataset.scoreWeight)]=Number(event.target.value);
    const empty=session.rawWeights.every(value=>value===0);
    if(empty)session.rawWeights=[...DEFAULT_WEIGHTS];
    renderScore();announce(empty?'Tutti i pesi erano nulli: ripristinati 50, 30 e 20.':'Pesi normalizzati e contributi aggiornati.');
  }));
  listen($('#int-threshold'),'input',event=>{session.threshold=Number(event.target.value);renderScore();announce(`Soglia aggiornata a ${session.threshold}. ${$('#int-score-recommendation').textContent}`);});
  listen($('#int-cf-input'),'change',event=>{session.cfIndex=Number(event.target.value);renderScore();announce($('#int-cf-result').textContent);});
  listen($('#int-reset-score'),'click',()=>{
    session.inputs=[...DEFAULT_INPUTS];session.rawWeights=[...DEFAULT_WEIGHTS];session.threshold=60;session.cfIndex=0;
    renderScore();announce('Parametri ripristinati: input 80, 50, 20; pesi 50, 30, 20; soglia 60. La visibilità corrente resta invariata.');
  });
  listen($('#int-reset-all'),'click',()=>{
    session.reset();createScenarioControls();renderScore();renderTexts();root.querySelectorAll('details').forEach(detail=>{detail.open=false;});selectTab('reasoning');
    announce('Laboratorio ripristinato: scenario ambientale, contesto da rivelare, Black Box e scelte testuali azzerate.');
  });
  createScenarioControls();renderScore();renderTexts();selectTab('reasoning');
  const cleanup=()=>events.abort();
  cleanup.presentation={select:key=>selectTab(key),stop:()=>announce('Nessun processo automatico in esecuzione.')};
  return cleanup;
}
