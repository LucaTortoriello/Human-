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
  const today=calendarProjection(schedule,policy),tomorrow=calendarProjection(schedule,policy,'tomorrow');
  const events=[...today.events,...tomorrow.events],cancelled=today.cancelled,fragment=document.createDocumentFragment();
  const headers=node('div',undefined,'agenda-head');headers.append(node('span','Ora'),node('strong','Oggi · Mar'),node('strong','Domani · Mer'));fragment.append(headers);
  const grid=node('div',undefined,'vertical-agenda');
  const axis=node('div',undefined,'agenda-axis');for(let h=8;h<=20;h++){const time=node('time',`${String(h).padStart(2,'0')}:00`);time.style.top=`${(h-8)*120}px`;axis.append(time);}grid.append(axis);
  for(const [key,projection] of [['today',today],['tomorrow',tomorrow]]){
    const column=node('div',undefined,'agenda-day');column.dataset.day=key;
    for(const t of projection.events){
      const block=node('div',undefined,`agenda-event ${t.category}${t.protected?' protected':''}`);block.style.top=`${(t.start-480)*2}px`;block.style.height=`${t.minutes*2}px`;block.dataset.activityId=t.id;block.setAttribute('role','img');block.setAttribute('aria-label',`${t.title}, ${formatTime(t.start)}–${formatTime(t.end)}, ${t.minutes} minuti`);
      const label=node('div',undefined,`agenda-label${t.minutes<45?' adjacent':''}`);label.append(node('strong',`${t.protected?'🔒 ':''}${t.title}`),node('span',`${formatTime(t.start)}–${formatTime(t.end)} · ${t.minutes} min`),node('small',`${calendarCategories[t.category]} · ${key==='today'?'Oggi':'Spostata a domani'}${t.protected?' · Protetta':''}`));block.append(label);column.append(block);
    }grid.append(column);
  }fragment.append(grid);
  if(cancelled.length){const section=node('div',undefined,'cancelled-events');section.append(node('h3','Cancellate · nessun tempo occupato'));for(const t of cancelled)section.append(node('p',`${t.title} · ${formatTime(t.start)}–${formatTime(t.end)} · ${t.minutes} min · ${calendarCategories[t.category]} · Cancellata${t.protected?' · 🔒 Protetta':''}`));fragment.append(section);}
  const equivalent=node('details',undefined,'calendar-equivalent');equivalent.append(node('summary','Elenco testuale degli impegni'));
  const list=node('ul');for(const t of [...events,...cancelled])list.append(node('li',`${t.title}: ${formatTime(t.start)}–${formatTime(t.end)}, ${t.minutes} min, ${calendarCategories[t.category]}, ${t.status==='cancelled'?'cancellata':day==='today'?'oggi':'domani'}${t.protected?', protetta':''}`));if(!list.childElementCount)list.append(node('li','Nessuna attività in questa giornata.'));equivalent.append(list);fragment.append(equivalent);
  container.replaceChildren(fragment);
}
