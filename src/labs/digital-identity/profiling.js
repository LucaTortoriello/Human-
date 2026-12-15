import { activities, interests, ads } from './data.js';
export function buildProfile(events, corrections={}) {
  const raw=interests.map(()=>0), contributions=[];
  for(const event of events){
    if(!event.eligible)continue;
    const activity=activities.find(item=>item.id===event.activityId);
    if(!activity)throw new RangeError('Attività sconosciuta');
    activity.weights.forEach((value,i)=>{raw[i]+=value;});
    contributions.push({eventId:event.id,weights:[...activity.weights]});
  }
  return {raw,scores:raw.map((value,i)=>corrections[i]===true?0:value),contributions};
}
export function advertising(preferences, profile, context=0){
  if(preferences.mode===null)return 'Nessuna modalità scelta: nessun annuncio selezionato.';
  if(preferences.mode==='subscription')return 'Abbonamento dimostrativo: nessun annuncio.';
  if(preferences.mode==='contextual')return `Annuncio contestuale fittizio: ${ads[context]}. Dipende dal tema, non dal profilo.`;
  if(!preferences.profiling)return 'Profilazione sospesa: nessun annuncio personalizzato selezionato.';
  const maximum=Math.max(...profile.scores);
  if(maximum===0)return 'Nessun interesse utilizzabile: nessun annuncio personalizzato selezionato.';
  const index=profile.scores.indexOf(maximum);
  return `Annuncio personalizzato fittizio: ${ads[index]}. Selezionato dall’interesse ${interests[index]}.`;
}
