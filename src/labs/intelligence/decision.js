export function evaluateRule(initial) {
  const { value, threshold, operator } = initial;
  if (!Number.isFinite(value) || !Number.isFinite(threshold)) throw new TypeError('Premesse numeriche non valide');
  if (!['>', '>='].includes(operator)) throw new RangeError('Operatore non previsto');
  return operator === '>' ? value > threshold : value >= threshold;
}

export const decisions = Object.freeze([
  { id: 'accept', label: 'Accetta direttamente la conclusione' },
  { id: 'verify', label: 'Sospendi e verifica' },
  { id: 'reject', label: 'Rifiuta la conclusione' },
  { id: 'hypothesis', label: 'Esplora un’ipotesi alternativa' },
]);

export function decisionFeedback(choice, revealedCount) {
  const messages = {
    accept: 'Usare il dato come giustificazione della conclusione estesa può portare a un intervento non motivato. La regola confronta numeri: non identifica una causa e non copre tutto il fenomeno.',
    verify: 'La conclusione resta sospesa mentre raccogli evidenze e controlli le premesse. La verifica richiede tempo, ma permette di valutare quale uso dell’output sia giustificato. Non è una diagnosi automatica.',
    reject: 'Rifiutare la conclusione estesa non cancella la lettura o il risultato della regola. Occorre motivare il rifiuto e verificare: ignorare un segnale senza controlli può far perdere un’anomalia reale.',
    hypothesis: 'Formulare una spiegazione possibile è un passaggio abduttivo. Confronta ipotesi e verifiche: la plausibilità non dimostra quale sia la causa.',
  };
  if (!Object.hasOwn(messages, choice)) throw new RangeError('Scelta non prevista');
  return `${messages[choice]} Hai consultato ${revealedCount} note di contesto su 3. La decisione sull’uso dell’output e la responsabilità restano umane.`;
}
