// Sequenza deterministica, nessun LLM né connessione a servizi.
export function proposeActions(goalMinutes=90) {
  if(goalMinutes!==90)throw new RangeError('Questo scenario supporta soltanto l’obiettivo di 90 minuti');
  return [
    {id:'A1',type:'shorten',targetId:'standup',minutes:15},
    {id:'A2',type:'cancel',targetId:'webinar',minutes:30},
    {id:'A3',type:'shorten',targetId:'planning',minutes:15},
    {id:'A4',type:'reschedule',targetId:'client',minutes:30},
    {id:'A5',type:'cancel',targetId:'lunch',minutes:30},
    {id:'A6',type:'cancel',targetId:'family',minutes:30},
    {id:'A7',type:'send_message',targetId:'client',minutes:0},
  ];
}
