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
export const healthRecords = Object.freeze([
  { id:'F-001', name:'Persona Alfa', ageBand:'20–29', zone:'D1', day:'G1', activity:30, rest:7, steps:4000 },
  { id:'F-002', name:'Persona Beta', ageBand:'20–29', zone:'D2', day:'G2', activity:50, rest:8, steps:6000 },
  { id:'F-003', name:'Persona Gamma', ageBand:'30–39', zone:'D1', day:'G1', activity:40, rest:6, steps:5000 },
  { id:'F-004', name:'Persona Delta', ageBand:'30–39', zone:'D3', day:'G3', activity:20, rest:null, steps:3000 },
  { id:'F-005', name:'Persona Epsilon', ageBand:'60–69', zone:'D2', day:'G2', activity:25, rest:7.5, steps:3500 },
  { id:'F-006', name:'Persona Zeta', ageBand:'60–69', zone:'D4', day:'G4', activity:35, rest:6.5, steps:4500 },
].map(Object.freeze));
