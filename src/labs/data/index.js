import { renderDataLab } from './view.js';
import { mountDataLab } from './controller.js';

export default {
  id: 'data', number: '02', title: 'Data Lab', icon: 'data',
  render: renderDataLab, mount: mountDataLab,
  description: 'Osserva come la scelta e l’origine dei dati orientano i risultati.',
  question: 'Che cosa scegliamo di rappresentare quando costruiamo un dato?',
  intro: 'Un percorso sull’ontologia del dato: dalla selezione delle osservazioni alle categorie utilizzate per descriverle. Il laboratorio metterà in relazione rappresentazione, bias e uso dei dati sintetici.',
  topics: ['Ontologia del dato', 'Bias', 'Dati sintetici', 'Model collapse'],
  objectives: [
    'Riconoscere le scelte di selezione e rappresentazione nella costruzione di un dataset.',
    'Esplorare il rapporto tra composizione dei dati e bias nei risultati.',
    'Discutere i limiti dei dati sintetici e le condizioni del model collapse.'
  ],
  planned: 'Visualizzazioni di dataset dimostrativi, con provenienza e trasformazioni esplicitamente indicate.',
  boundary: 'Dataset interamente sintetici; metriche calcolate dai modelli dimostrativi, senza validazione clinica o inferenze sulla popolazione.'
};
