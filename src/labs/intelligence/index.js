import { renderIntelligence } from './view.js';
import { mountIntelligence } from './controller.js';

export default {
  id: 'intelligence', number: '03', title: 'Intelligence Lab', icon: 'intelligence',
  render: renderIntelligence, mount: mountIntelligence,
  description: 'Distingui elaborazione algoritmica, comprensione e giudizio umano.',
  question: 'Un risultato plausibile è sufficiente per giustificare una decisione?',
  intro: 'Uno spazio per esaminare i limiti dell’AI e il rapporto tra output, spiegazioni e interpretazione. Il ragionamento umano e il controllo delegato saranno discussi attraverso scenari espliciti.',
  topics: ['Limiti dell’AI', 'Black box', 'Ragionamento umano', 'Controllo delegato'],
  objectives: [
    'Distinguere il risultato di un’elaborazione algoritmica dalla sua interpretazione umana.',
    'Esaminare il problema della black box e i limiti delle spiegazioni disponibili.',
    'Individuare punti di verifica e intervento prima di utilizzare un output.'
  ],
  planned: 'Scenari predefiniti per confrontare output algoritmici e valutazione umana, senza servizi AI esterni.',
  boundary: 'Regole deterministiche e testi locali dimostrativi: nessun LLM, interlocutore in diretta o misura di coscienza, comprensione o intenzionalità.'
};
