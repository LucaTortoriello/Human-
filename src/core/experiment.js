// Solo stringhe editoriali interne; i risultati dinamici usano textContent.
export function experiment(title, question, intro, body, conclusion, limit) {
  return `<section class="experiment"><header><p class="eyebrow">SIMULAZIONE DIDATTICA · 45–60 SECONDI</p><h1>${title}</h1><p class="lab-question">${question}</p><p>${intro}</p></header>${body}<aside class="notice"><strong>Il messaggio</strong><p>${conclusion}</p><small>Limiti: ${limit}</small></aside></section>`;
}
export function bindings(root) {
  const events=new AbortController();
  return { $:s=>root.querySelector(s), on:(el,type,fn)=>el.addEventListener(type,fn,{signal:events.signal}), cleanup:()=>events.abort() };
}
