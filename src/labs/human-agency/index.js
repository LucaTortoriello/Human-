import { renderAgency } from './view.js';
import { mountAgency } from './controller.js';

export default {
  id: 'human-agency', number: '01', title: 'Human Agency Lab', icon: 'agency',
  render: renderAgency, mount: mountAgency,
  description: 'Esplora il confine tra delega alla tecnologia e capacità umana di agire.',
  question: 'Quando deleghiamo un’azione, quanto rimaniamo protagonisti della decisione?',
  intro: 'Uno spazio per interrogare il rapporto tra automazione, autonomia ed esperienza vissuta dell’agire. Il contributo umano include corpo, contesto e capacità di attribuire significato.',
  topics: ['Automazione e autonomia', 'Embodiment', 'Sense of agency', 'Frizione cognitiva'],
  objectives: [
    'Distinguere l’esecuzione automatizzata dall’autonomia della persona.',
    'Esplorare come embodiment e sense of agency contribuiscono all’esperienza dell’agire.',
    'Discutere quando una pausa di riflessione può sostenere il controllo umano.'
  ],
  planned: 'Un’esperienza guidata sui diversi livelli di delega e sui momenti di intervento umano.',
  boundary: 'Le misure geometriche descrivono il cursore. Non misurano autonomia, apprendimento, benessere o sense of agency e non hanno validità clinica.'
};
