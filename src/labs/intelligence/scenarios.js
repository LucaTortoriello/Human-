// Dati interamente fittizi: non sono sistemi industriali o valutativi validati.
export const scenarios = Object.freeze([
  {
    id: 'environment', title: 'Monitoraggio ambientale', optional: false,
    initial: { label: 'Temperatura del sensore S1', value: 38, unit: '°C', threshold: 30, operator: '>' },
    outputTrue: 'Anomalia rilevata: temperatura oltre la soglia.', outputFalse: 'Nessun superamento della soglia rilevato.',
    conclusion: 'La temperatura dell’intero ambiente è aumentata e la causa è già identificata.',
    contexts: [
      { title: 'Posizione del sensore', text: 'S1 si trova vicino a una fonte di calore. La nota non quantifica il suo effetto sulla lettura.' },
      { title: 'Secondo punto di misura', text: 'Un secondo sensore S2 riporta 24 °C. È un punto diverso: non prova da solo che S1 sia guasto.' },
      { title: 'Storia dello strumento', text: 'S1 è stato riposizionato di recente. Non è documentata una verifica dopo lo spostamento.' },
    ],
    hypotheses: [
      { title: 'Aumento reale della temperatura ambientale', verification: 'Servono misure ripetute e distribuite nello spazio, con strumenti verificati. Una lettura locale non basta a generalizzare.' },
      { title: 'Riscaldamento localizzato del sensore', verification: 'Confrontare posizioni e distanza dalla fonte di calore. È una spiegazione possibile, non una causa dimostrata.' },
      { title: 'Problema di posizionamento o misurazione', verification: 'Verificare collocazione, taratura e ripetibilità. Non si può dichiarare un guasto dal solo superamento della soglia.' },
    ],
  },
  {
    id: 'network', title: 'Guasto di rete · facoltativo', optional: true,
    initial: { label: 'Perdita di pacchetti nel test N1', value: 8, unit: '%', threshold: 3, operator: '>' },
    outputTrue: 'Anomalia rilevata: perdita di pacchetti oltre la soglia.', outputFalse: 'Nessun superamento della soglia rilevato.',
    conclusion: 'Il router è certamente guasto e va sostituito.',
    contexts: [
      { title: 'Modalità di collegamento', text: 'Il test N1 è stato eseguito via Wi-Fi; non è disponibile un confronto via cavo.' },
      { title: 'Traffico simultaneo', text: 'Durante il test era in corso un trasferimento consistente. Il suo impatto non è stato isolato.' },
      { title: 'Percorso di rete', text: 'La misura attraversa più dispositivi: non localizza il punto in cui si perdono i pacchetti.' },
    ],
    hypotheses: [
      { title: 'Guasto di un apparato', verification: 'Isolare il segmento e ripetere il test con apparati e percorsi di confronto.' },
      { title: 'Congestione temporanea', verification: 'Ripetere le misure in condizioni di carico diverse, senza confondere correlazione e causa.' },
      { title: 'Problema del collegamento radio o del test', verification: 'Confrontare collegamento via cavo, copertura e metodo di rilevazione.' },
    ],
  },
  {
    id: 'academic', title: 'Risultato accademico · facoltativo', optional: true,
    initial: { label: 'Esito di una prova fittizia', value: 18, unit: '/30', threshold: 18, operator: '>=' },
    outputTrue: 'La soglia dimostrativa di sufficienza è raggiunta.', outputFalse: 'La soglia dimostrativa non è raggiunta.',
    conclusion: 'Un singolo risultato descrive completamente la comprensione della materia.',
    contexts: [
      { title: 'Ambito della prova', text: 'La prova copre soltanto una parte degli argomenti e alcune abilità.' },
      { title: 'Formato della verifica', text: 'Il formato è scritto. Non sono disponibili osservazioni su altre modalità di esposizione.' },
      { title: 'Condizioni della prova', text: 'Non sono documentate le condizioni in cui è stata sostenuta. Non vanno inventate a posteriori.' },
    ],
    hypotheses: [
      { title: 'Comprensione stabile degli argomenti', verification: 'Servono occasioni di verifica diverse e una discussione degli argomenti, non una deduzione dal solo voto.' },
      { title: 'Prestazione situata nel contesto della prova', verification: 'Chiarire condizioni e formato senza attribuire caratteristiche personali non osservate.' },
      { title: 'Misura parziale delle competenze', verification: 'Confrontare obiettivi formativi, parti valutate e ulteriori evidenze.' },
    ],
  },
]);

export function getScenario(id) {
  const scenario = scenarios.find(item => item.id === id);
  if (!scenario) throw new RangeError('Scenario non disponibile');
  return scenario;
}
