export const interests = Object.freeze(['Tecnologia', 'Sport', 'Viaggi', 'Acquisti', 'Studio']);
export const activities = Object.freeze([
  { id:'tech', label:'Leggi articoli tecnologici', category:'Tecnologia', interaction:'lettura', source:'rivista-demo.invalid', weights:[3,0,0,0,1] },
  { id:'sport', label:'Guarda contenuti sportivi', category:'Sport', interaction:'visualizzazione', source:'sport-demo.invalid', weights:[0,3,0,0,0] },
  { id:'flights', label:'Cerca voli', category:'Viaggi', interaction:'ricerca', source:'voli-demo.invalid', weights:[0,0,4,1,0] },
  { id:'shop', label:'Consulta un catalogo', category:'Acquisti', interaction:'consultazione', source:'catalogo-demo.invalid', weights:[0,0,0,3,0] },
  { id:'routes', label:'Esplora itinerari turistici', category:'Viaggi', interaction:'visualizzazione', source:'itinerari-demo.invalid', weights:[0,1,3,0,0] },
  { id:'courses', label:'Cerca corsi universitari', category:'Studio', interaction:'ricerca', source:'corsi-demo.invalid', weights:[1,0,0,0,4] },
  { id:'services', label:'Usa un servizio digitale', category:'Servizi', interaction:'utilizzo', source:'servizio-demo.invalid', weights:[1,0,0,1,0] },
]);
export const ads = Object.freeze(['Kit elettronica Demo-T', 'Attrezzatura sportiva Demo-S', 'Itinerari Demo-V', 'Catalogo Demo-A', 'Materiali didattici Demo-U']);
export function createEvent(activityId, sequence, eligible) {
  const activity=activities.find(item=>item.id===activityId);
  if(!activity || !Number.isInteger(sequence) || sequence<1)throw new RangeError('Evento non valido');
  return { id:`EV-${String(sequence).padStart(3,'0')}`, person:'P-001', activityId,
    category:activity.category, timestamp:`T+${String(sequence*5).padStart(3,'0')} min`,
    interaction:activity.interaction, source:activity.source, eligible:Boolean(eligible) };
}
