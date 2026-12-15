import test from 'node:test';
import assert from 'node:assert/strict';
import {chapters,courseSections,topicId,topicRoute} from '../src/course/catalog.js';
import {resolveRoute} from '../src/core/router.js';
import {courseNotes,escapeText} from '../src/components/course-notes.js';
import {EthicsSession} from '../src/labs/ethics-governance/state.js';
import {featuresFor} from '../src/labs/ethics-governance/scenarios.js';
import {classify} from '../src/labs/ethics-governance/classifier.js';
import {readFile} from 'node:fs/promises';
test('programma completo: 18 capitoli e 71 sottocapitoli ordinati e senza duplicati',()=>{
 assert.deepEqual(chapters.map(c=>c.id),Array.from({length:18},(_,i)=>i+1));
 assert.equal(courseSections.length,71);assert.equal(new Set(courseSections.map(s=>s.id)).size,71);
 const sizes=[3,3,4,4,3,3,3,2,4,2,5,4,2,5,7,5,5,7];
 for(const c of chapters){const rows=courseSections.filter(s=>s.id.startsWith(`${c.id}.`));assert.deepEqual(rows.map(s=>s.id),Array.from({length:sizes[c.id-1]},(_,i)=>`${c.id}.${i+1}`));}
});
test('ogni link della mappa risolve il laboratorio e l’ancora reale corrispondenti',()=>{
 for(const s of courseSections){const route=resolveRoute(topicRoute(s));assert.equal(route.path,`/labs/${s.lab}`);assert.equal(route.target,topicId(s.id));assert.ok(route.html.includes(`id="${route.target}"`));assert.ok(route.html.includes(escapeText(s.note)));}
});
test('panoramica con 18 capitoli e ritorno al capitolo specifico',()=>{const r=resolveRoute('#/?chapter=15');assert.equal(r.target,'course-chapter-15');assert.equal((r.html.match(/class="course-chapter"/g)||[]).length,18);assert.ok(r.html.includes('Mappa del corso'));assert.ok(r.html.includes(topicRoute(courseSections.at(-1))));});
test('query non valide non diventano selettori, HTML o destinazioni arbitrarie',()=>{for(const h of ['#/?chapter=19','#/?chapter=1%22%20onclick=alert(1)','#/labs/data?topic=15.3','#/labs/data?topic=%3Cimg%3E'])assert.equal(resolveRoute(h).target,null);assert.equal(resolveRoute('#/invalid?topic=1.1').title,'Pagina non trovata');assert.equal(escapeText('<a "x">&'), '&lt;a &quot;x&quot;&gt;&amp;');});
test('approfondimenti fuori dai pannelli interattivi, con riferimenti e nessun PDF distribuito',()=>{for(const id of ['human-agency','data','intelligence','digital-identity','ethics-governance']){const html=courseNotes(id);assert.ok(html.includes('fuori dal percorso della demo'));assert.ok(html.includes('<details'));assert.ok(!html.includes('.pdf'));assert.ok(!html.includes('<script'));}});
test('concetti richiesti sono contenuti spiegati, non solo etichette',()=>{const required=['Cherubini','Leibniz','Elmer','Spinoza','Lebenswelt','Körper','Leib','autopoiesi','Otto','Inga','Affordance','Backpropagation','Ontological Misclassification','Ethical Blind Spots','Inadequate Epistemology','altruismo','Literacy'];const notes=courseSections.map(s=>s.note).join(' ');for(const concept of required)assert.ok(notes.toLowerCase().includes(concept.toLowerCase()),concept);});
test('finalità modificata non riusa documenti del vecchio dossier',()=>{const s=new EthicsSession();s.assess('agency',{reviewed:true});s.changeConditions({purpose:'info'});assert.equal(s.summary.examined,0);assert.ok(s.requirements.every(r=>!r.available));assert.ok(s.requirements.every(r=>r.question.includes('informazioni generali')));assert.throws(()=>s.assess('agency',{reviewed:true}));});
test('audit distingue criticità potenziale da criticità effettivamente individuata',()=>{const s=new EthicsSession();s.assess('agency',{reviewed:true});assert.equal(s.audit.entries.at(-1).detail.identifiedIssue,null);s.assess('agency',{status:'issue'});assert.ok(s.audit.entries.at(-1).detail.identifiedIssue);});
test('nessuna combinazione di trasparenza o profilazione rimuove un divieto accertato',()=>{for(const id of ['social','emotion'])for(const interaction of [false,true])for(const profiling of [false,true])assert.equal(classify({...featuresFor(id),interaction,profiling}).category,'prohibited');});
test('percorso prodotto art. 6(1) indipendente dal settore; altro percorso alto rischio noto resta valido',()=>{for(const id of ['spam','chatbot','recruitment']){const f=featuresFor(id);assert.equal(classify({...f,product:true,thirdParty:true}).category,'high');assert.equal(classify({...f,product:true,thirdParty:false}).category,id==='recruitment'?'high':'unknown');}assert.equal(classify({...featuresFor('recruitment'),profiling:false,auxiliary:true,noSignificantRisk:true,product:true}).category,'unknown');assert.equal(classify({...featuresFor('social'),product:true,thirdParty:true}).category,'prohibited');});
test('audit e matrice documentano ogni sottocapitolo e i quattro stati senza casi persi',async()=>{const audit=JSON.parse(await readFile(new URL('../docs/course-audit.json',import.meta.url),'utf8'));const md=await readFile(new URL('../docs/COURSE_COVERAGE.md',import.meta.url),'utf8');for(const s of courseSections)assert.ok(audit.rows.some(r=>r.section===s.id&&r.priority==='Centrale'),s.id);for(const r of audit.rows){assert.ok(courseSections.some(s=>s.id===r.section));assert.ok(['I','T','P','M'].includes(r.after));assert.ok(['I','T','P','M'].includes(r.before));assert.ok(md.includes(r.concept));if(r.preSource)await readFile(new URL('../'+r.preSource,import.meta.url),'utf8');}assert.equal(audit.rows.length,98);});
