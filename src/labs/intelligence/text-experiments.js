export const toyMessages = Object.freeze([
  'Backup in corso: tempo stimato 12 minuti. Nessuna azione richiesta.',
  'Puoi prenderti una pausa: il backup è in corso e richiede circa 12 minuti. Per ora non devi intervenire.',
]);
export const manualResponse = 'Una misura di 38 °C richiede verifiche sullo strumento e sull’ambiente; il solo numero non identifica la causa.';
export const templateData = Object.freeze({ sensor: 'S1', temperature: 38 });
export function templateResponse({ sensor, temperature }) {
  return `Il sensore ${sensor} misura ${temperature} °C. Prima di attribuire una causa, controlla il contesto di misura.`;
}
export function imitationResponses() {
  return [manualResponse, templateResponse(templateData)];
}
export function revealToy(choice) {
  if (!['a', 'b', 'same'].includes(choice)) throw new RangeError('Scelta non prevista');
  return 'Entrambi i messaggi sono stringhe predefinite nel codice. Il primo è funzionale, il secondo adotta una formulazione relazionale. La tua preferenza non misura empatia, stati psicologici o un Toy Story Effect: il programma non prova emozioni né comprende l’attesa.';
}
export function revealImitation(choice) {
  if (!['a', 'b', 'unknown'].includes(choice)) throw new RangeError('Scelta non prevista');
  return { manual: 'A', template: 'B', code: templateResponse.toString(), data: { ...templateData } };
}

export const demoDocuments = Object.freeze([
  { id: 'D1', title: 'Registro di misura fittizio', text: 'Alla rilevazione T0, S1 indica 38 °C; la soglia dimostrativa è 30 °C. Un secondo sensore S2 indica 24 °C in un punto diverso.' },
  { id: 'D2', title: 'Nota tecnica fittizia', text: 'S1 è stato riposizionato vicino a una fonte di calore. Non è stata documentata una verifica dopo lo spostamento. Nessuna causa dell’anomalia è stata accertata.' },
]);
export const demoClaims = Object.freeze([
  { text: 'S1 ha superato la soglia di 30 °C.', supported: true, source: 'D1 riporta 38 °C e la soglia di 30 °C: il confronto è verificabile.' },
  { text: 'L’anomalia dimostra un guasto irreversibile del sensore.', supported: false, source: 'Né D1 né D2 dimostrano un guasto, tantomeno irreversibile. “Non supportato” non equivale a “certamente falso”: occorrono verifiche.' },
  { text: 'Un secondo sensore indica 24 °C in un altro punto.', supported: true, source: 'D1 documenta questa seconda lettura, senza stabilire una causa per la prima.' },
]);
export function inspectClaim(index) {
  if (!Number.isInteger(index) || !demoClaims[index]) throw new RangeError('Affermazione non prevista');
  return { supported: demoClaims[index].supported, feedback: demoClaims[index].source };
}
