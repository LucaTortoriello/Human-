// Solo memoria della scheda: nessun LocalStorage, rete o dato identificativo.
// Sopravvive ai cambi di route; ricaricare la pagina cancella i risultati.
export const session = { results: new Map(), mode: 'manual', strength: 60 };
