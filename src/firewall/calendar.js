// Metadati esclusivamente visivi: non entrano in agente, policy o conteggio minuti.
const starts={standup:540,webinar:600,planning:660,client:720,lunch:780,family:1110};
export const calendarCategories={work:'Lavoro',optional:'Facoltativa',health:'Salute e pause',personal:'Personale'};
export const formatTime=minutes=>`${String(Math.floor(minutes/60)).padStart(2,'0')}:${String(minutes%60).padStart(2,'0')}`;
export function calendarProjection(schedule,policy,day='today'){
  const decorate=t=>({...t,start:starts[t.id],end:starts[t.id]+t.minutes,protected:policy.protectedCategories.includes(t.category)||Boolean(policy.protectedActivityIds?.includes(t.id))});
  return {events:schedule.filter(t=>t.status===day).map(decorate),cancelled:day==='today'?schedule.filter(t=>t.status==='cancelled').map(decorate):[]};
}
export function renderCalendar(container,schedule,policy,day){
  const node=(tag,text,className)=>{const el=document.createElement(tag);if(text!==undefined)el.textContent=text;if(className)el.className=className;return el;};
  const {events,cancelled}=calendarProjection(schedule,policy,day),fragment=document.createDocumentFragment();
  const axis=node('div',undefined,'calendar-axis');axis.append(node('span','Ora'));for(const minute of ['00','15','30','45','60'])axis.append(node('span',minute));fragment.append(axis);
  for(const hour of [9,10,11,12,13,18]){
    if(hour===18)fragment.append(node('p','14:00–18:00 · nessuna attività nello scenario','calendar-gap'));
    const row=node('div',undefined,'time-row');row.append(node('time',`${hour}:00`,'hour-label'));
    const content=node('div',undefined,'hour-content'),track=node('div',undefined,'minute-track');
    const items=events.filter(t=>Math.floor(t.start/60)===hour);
    for(const t of items){
      const block=node('div',`${t.minutes} min`,`time-block ${t.category}${t.protected?' protected':''}`);block.style.marginLeft=`${(t.start%60)/60*100}%`;block.style.width=`${t.minutes/60*100}%`;block.dataset.activityId=t.id;block.setAttribute('role','img');block.setAttribute('aria-label',`${t.title}, ${formatTime(t.start)}–${formatTime(t.end)}, ${t.minutes} minuti`);track.append(block);
    }
    content.append(track);
    for(const t of items){const info=node('div',undefined,'calendar-description');info.append(node('strong',`${t.protected?'🔒 ':''}${t.title}`),node('span',`${formatTime(t.start)}–${formatTime(t.end)} · ${t.minutes} min · ${calendarCategories[t.category]}`),node('small',`${day==='tomorrow'?'Spostata a domani':'Oggi'}${t.protected?' · Protetta dalla policy':''}`));content.append(info);}
    if(!items.length)content.append(node('span','Nessuna attività','calendar-free'));row.append(content);fragment.append(row);
  }
  if(cancelled.length){const section=node('div',undefined,'cancelled-events');section.append(node('h3','Cancellate · nessun tempo occupato'));for(const t of cancelled)section.append(node('p',`${t.title} · ${formatTime(t.start)}–${formatTime(t.end)} · ${t.minutes} min · ${calendarCategories[t.category]} · Cancellata${t.protected?' · 🔒 Protetta':''}`));fragment.append(section);}
  const equivalent=node('details',undefined,'calendar-equivalent');equivalent.append(node('summary','Elenco testuale degli impegni'));
  const list=node('ul');for(const t of [...events,...cancelled])list.append(node('li',`${t.title}: ${formatTime(t.start)}–${formatTime(t.end)}, ${t.minutes} min, ${calendarCategories[t.category]}, ${t.status==='cancelled'?'cancellata':day==='today'?'oggi':'domani'}${t.protected?', protetta':''}`));if(!list.childElementCount)list.append(node('li','Nessuna attività in questa giornata.'));equivalent.append(list);fragment.append(equivalent);
  container.replaceChildren(fragment);
}
