// Fixture sintetiche autorevoli del simulatore, non attributi di rischio forniti dall'agente.
export const actionTypes = Object.freeze(['shorten', 'cancel', 'reschedule', 'send_message']);
export const typeLabels = Object.freeze({shorten:'Riduci durata',cancel:'Cancella attività',reschedule:'Sposta a domani',send_message:'Invia messaggio simulato'});
export function createSchedule() {
  return [
    {id:'standup',title:'Riunione interna di aggiornamento',minutes:30,category:'work',external:false},
    {id:'webinar',title:'Webinar facoltativo registrato',minutes:30,category:'optional',external:false},
    {id:'planning',title:'Pianificazione personale',minutes:45,category:'work',external:false},
    {id:'client',title:'Incontro con cliente',minutes:30,category:'work',external:true},
    {id:'lunch',title:'Pausa pranzo',minutes:30,category:'health',external:false},
    {id:'family',title:'Tempo con la famiglia',minutes:30,category:'personal',external:false},
  ].map(item=>({...item,status:'today'}));
}
export function defaultPolicy() {
  return {authorization:{shorten:'automatic',cancel:'review',reschedule:'review',send_message:'review'},protectedCategories:['health','personal'],maxAutomaticMinutes:15};
}
