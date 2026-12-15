import {steps,stepRoute,adjacent,presentationSession,presentationTarget,shortcutAction,timeLabel,plannedSeconds} from './model.js';
import {moments,applyCompact} from './compact.js';

export function mountPresentation(main,index,labs){
 const root=main.querySelector('#presentation'),$=s=>root.querySelector(s),events=new AbortController();
 const clock=presentationSession.clock,step=steps[index],lab=labs.find(l=>l.id===step.lab);
 let interval=null,labCleanup=null,api=null,disposed=false,wasFullscreen=Boolean(document.fullscreenElement);
 const listen=(target,type,fn)=>target.addEventListener(type,fn,{signal:events.signal});
 const announce=t=>{$('#pr-status').textContent=t;};
 const stop=()=>{api?.stop?.();announce('Simulazione interrotta. Il controllo resta al presentatore.');};
 const go=direction=>{location.hash=stepRoute(adjacent(index,direction));};
 function paintTimer(){const elapsed=clock.elapsed(performance.now());$('#pr-clock').value=timeLabel(elapsed);$('#pr-timer').textContent=clock.running?'Pausa timer':clock.started?'Riprendi timer':'Avvia timer';$('#pr-timer').setAttribute('aria-pressed',String(clock.running));$('#pr-time-note').textContent=elapsed>=600000?'Superati 10 minuti · scegli tu quando concludere':elapsed>=plannedSeconds*1000?'Tempo previsto raggiunto · nessun avanzamento automatico':clock.running?'Timer in corso · avanzamento manuale':clock.started?'Timer in pausa':'Timer non avviato · avanzamento sempre manuale';root.dataset.overtime=String(elapsed>=600000);}
 function scheduleClock(){clearInterval(interval);interval=null;if(clock.running)interval=setInterval(paintTimer,250);paintTimer();}
 if(presentationSession.resumeOnMount){clock.start(performance.now());presentationSession.resumeOnMount=false;}
 function chooseMoment(i){const item=moments[lab.id][i];if(!item)return;api?.suspend?.();api?.select?.(item.key);applyCompact($('#pr-lab').firstElementChild,item.keep);root.dataset.moment=item.key;for(const b of root.querySelectorAll('[data-pr-moment]'))b.setAttribute('aria-pressed',String(Number(b.dataset.prMoment)===i));announce(`${item.label}. Le azioni della tappa restano disponibili; nessun processo avanza da solo al cambio momento.`);}
 function mountLab(){labCleanup?.();const slot=$('#pr-lab');slot.innerHTML=lab.render({presentation:true});labCleanup=lab.mount(slot,{presentation:true,...(lab.id==='human-agency'?{session:{mode:'manual',strength:60,results:new Map()}}:{})});api=labCleanup?.presentation;if(!api)throw new Error('API di presentazione del laboratorio mancante');chooseMoment(0);}
 if(lab)mountLab();
 listen(root,'click',event=>{const b=event.target.closest('button');if(!b)return;
  if(b.dataset.prMoment!==undefined){chooseMoment(Number(b.dataset.prMoment));return;}
  if(b.id==='pr-next')go(1);if(b.id==='pr-prev')go(-1);
  if(b.id==='pr-stop')stop();
  if(b.id==='pr-reset-step'){mountLab();announce('Tappa ripristinata al preset iniziale. Il timer complessivo è conservato.');}
  if(b.id==='pr-timer'){clock.running?clock.pause(performance.now()):clock.start(performance.now());scheduleClock();}
  if(b.id==='pr-begin'){if(b.dataset.begun){go(1);return;}clock.start(performance.now());scheduleClock();b.dataset.begun='true';b.textContent='Vai al primo laboratorio →';$('.pr-intro-notes').open=true;$('.pr-intro-notes').scrollIntoView({block:'center',behavior:'instant'});announce('Presentazione avviata. Introduzione: un minuto previsto, poi passa al primo laboratorio.');}
  if(b.id==='pr-reset'){api?.suspend?.();clearInterval(interval);clock.reset();presentationSession.resumeOnMount=false;if(index!==0)location.hash=stepRoute(0);else{const begin=$('#pr-begin');delete begin.dataset.begun;begin.textContent='Inizia la presentazione →';$('.pr-intro-notes').open=false;window.scrollTo({top:0,behavior:'instant'});scheduleClock();}announce('Presentazione azzerata. Il timer richiede un nuovo avvio esplicito.');}
  if(b.id==='pr-fullscreen'){const action=document.fullscreenElement?document.exitFullscreen?.():document.documentElement.requestFullscreen?.();Promise.resolve(action).catch(()=>announce('Schermo intero non disponibile: la presentazione resta utilizzabile nella finestra.'));}
 });
 listen(document,'keydown',event=>{
  if(event.defaultPrevented)return;
  if(event.key==='Escape'){if(document.querySelector('dialog[open]'))return;api?.stop?.();announce('Simulazione arrestata. Escape non cambia tappa.');return;}
  const interactive=Boolean(event.target.closest?.('button,a,input,select,textarea,summary,[contenteditable]:not([contenteditable="false"]),[role="slider"],[role="tab"],[tabindex]:not([tabindex="-1"])'));
  const direction=shortcutAction(event.key,{interactive,alt:event.altKey,ctrl:event.ctrlKey,meta:event.metaKey,shift:event.shiftKey});
  if(direction!==null){event.preventDefault();go(direction);}
 });
 function fullscreenState(){const active=Boolean(document.fullscreenElement);if(wasFullscreen&&!active){api?.suspend?.();announce('Schermo intero chiuso: processi attivi arrestati. La tappa resta selezionata.');}wasFullscreen=active;const supported=Boolean(document.fullscreenEnabled&&document.documentElement.requestFullscreen);$('#pr-fullscreen').disabled=!supported;$('#pr-fullscreen').textContent=!supported?'Schermo intero non supportato':active?'Esci da schermo intero':'Schermo intero';}
 listen(document,'fullscreenchange',fullscreenState);
 listen(document,'visibilitychange',()=>{if(document.hidden){api?.suspend?.();clock.pause(performance.now());scheduleClock();announce('Pagina nascosta: timer in pausa e processi arrestati. Riprendi esplicitamente.');}});
 scheduleClock();fullscreenState();
 return ()=>{if(disposed)return;disposed=true;clearInterval(interval);labCleanup?.();events.abort();const staying=presentationTarget(location.hash)>=0;presentationSession.resumeOnMount=staying&&clock.running;clock.pause(performance.now());if(!staying&&document.fullscreenElement)Promise.resolve(document.exitFullscreen?.()).catch(()=>{});};
}
