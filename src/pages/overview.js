import { labs } from '../labs/registry.js';
import { labCard } from '../components/lab-card.js';
import { conceptDiagram } from '../components/concept-diagram.js';
import { icon } from '../components/icons.js';
import { courseMap } from '../components/course-map.js';

export function renderOverview() {
  return `<div class="page-heading"><div><h1>Il fattore umano, al centro.</h1><p>Un percorso per esplorare, comprendere e scegliere consapevolmente.</p></div></div>
    <section class="hero" aria-labelledby="hero-title">
      <div><p class="eyebrow">HUMAN+ / BEYOND AUTOMATION</p><h2 id="hero-title" class="hero-title">Oltre l’automazione.<br><span>Dentro la relazione<br>tra essere umano e AI.</span></h2>
      <p class="hero-description">Cinque laboratori per interrogare il ruolo della tecnologia e riscoprire ciò che rende umano il nostro modo di agire, conoscere e decidere.</p>
      <div class="hero-actions"><a class="button button-primary" href="#/presentation">Presentation Mode ${icon('arrow', 17)}</a><a class="button button-secondary" href="#/labs/human-agency">Explore Mode</a><button class="button button-secondary" data-project-info>Il progetto</button></div></div>
      ${conceptDiagram()}
    </section>
    <div class="path-strip" aria-label="Il percorso in sintesi">
      <div class="path-item">${icon('layers')}<div><strong>5 prospettive, un percorso</strong><span>Dall’agire umano alla responsabilità</span></div></div>
      <div class="path-item">${icon('clock')}<div><strong>Una demo entro 10 minuti</strong><span>Progettata per la presentazione finale</span></div></div>
      <div class="path-item">${icon('agency')}<div><strong>Il controllo resta umano</strong><span>La tecnologia come potenziamento</span></div></div>
    </div>
    <section aria-labelledby="labs-title"><div class="section-heading"><h2 id="labs-title">Esplora i laboratori</h2><span class="muted">Cinque domande da cui partire</span></div>
      <div class="lab-grid">${labs.map(labCard).join('')}
        <aside class="principle-card" aria-label="Il principio guida"><span class="eyebrow">IL PRINCIPIO GUIDA</span><blockquote>Potenziare l’essere umano.<br>Preservare la sua autonomia.</blockquote><p>L’elaborazione è algoritmica.<br>L’interpretazione e la responsabilità sono umane.</p></aside>
      </div>
    </section>
    <p class="scope-note">${icon('info', 16)}<span>Tutti e cinque i laboratori sono interattivi. Scenari e risultati hanno finalità didattica: la responsabilità delle scelte resta umana.</span></p>${courseMap(labs)}`;
}
