import {courseSections,topicId} from '../course/catalog.js';
// I dati del catalogo sono interni; escaping anche per titoli con virgolette.
export const escapeText=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function courseNotes(labId){
 const sections=courseSections.filter(s=>s.lab===labId);
 return `<section class="course-notes" aria-labelledby="course-notes-${labId}"><h2 id="course-notes-${labId}">Approfondimenti del corso</h2><p class="muted">Consultazione facoltativa per le domande: fuori dal percorso della demo. Sintesi originali con riferimenti agli appunti. <a href="./docs/SCIENTIFIC_REVIEW.md">Fonti e limiti della revisione</a>.</p><details class="course-notes-index"><summary>Apri i collegamenti al programma · ${sections.length} sottocapitoli</summary><div class="course-note-grid">${sections.map(s=>`<details class="course-note" id="${topicId(s.id)}"><summary>§${s.id} · ${escapeText(s.concepts)}</summary><p class="eyebrow">${escapeText(s.kind)}</p><p>${escapeText(s.note)}</p><small>Appunti · §${s.id} · ${escapeText(s.title)}</small><p><a href="#/?chapter=${s.id.split('.')[0]}">Ritorna al capitolo nella Mappa del corso →</a></p></details>`).join('')}</div></details></section>`;
}
