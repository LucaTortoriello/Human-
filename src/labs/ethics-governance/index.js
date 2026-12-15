import {renderEthics} from './view.js';
import {mountEthics} from './controller.js';
export default {
  id: 'ethics-governance', number: '05', title: 'Ethics & Governance Lab', icon: 'ethics',
  render:renderEthics,mount:mountEthics,
  description: 'Valuta rischi, evidenze e responsabilità prima di introdurre un sistema AI.',
  question: 'Possiamo realizzare una tecnologia. Ma abbiamo anche la responsabilità di domandarci se sia giusto realizzarla?',
  intro: 'Classificazione dimostrativa, autovalutazione ispirata ad ALTAI e decisione umana motivata lungo il ciclo di vita.',
  topics: ['AI Act', 'ALTAI', 'Ethics by Design', 'Responsabilità umana'],
  objectives: [
    'Individuare soggetti, interessi e responsabilità in uno scenario di progettazione.',
    'Distinguere riflessione etica, autovalutazione e obblighi normativi.',
    'Integrare momenti di valutazione e controllo umano nel ciclo di progetto.'
  ],
  boundary: 'Il percorso non costituisce consulenza legale, verifica di conformità all’AI Act o certificazione ALTAI.'
};
