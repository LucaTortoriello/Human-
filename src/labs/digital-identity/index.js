import {renderIdentity} from './view.js';
import {mountIdentity} from './controller.js';
export default {
  id: 'digital-identity', number: '04', title: 'Digital Identity Lab', icon: 'identity',
  render:renderIdentity,mount:mountIdentity,
  description: 'Esplora la distanza tra una persona e il suo profilo digitale.',
  question: 'Quanto può conoscere di noi una macchina senza conoscere realmente chi siamo?',
  intro: 'Un percorso su privacy, profilazione e monetizzazione dei dati. Un Digital Twin concettuale e le trasformazioni di dati fittizi interrogano i confini della rappresentazione digitale della persona.',
  topics: ['Privacy', 'Profilazione', 'Monetizzazione dei dati', 'Digital Twin'],
  objectives: [
    'Distinguere identità personale, tracce digitali e inferenze di un profilo.',
    'Rendere visibili gli scambi tra condivisione dei dati e servizi ricevuti.',
    'Discutere i limiti di un Digital Twin come rappresentazione della persona.'
  ],
  planned: 'Un profilo interamente fittizio per esplorare gli effetti delle scelte di condivisione.',
  boundary: 'Tracce e dati interamente fittizi, solo in memoria. Digital Twin concettuale, senza validazione clinica, anonimizzazione garantita o conformità normativa certificata.'
};
