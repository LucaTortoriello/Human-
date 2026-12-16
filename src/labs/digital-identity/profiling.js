import { activities, interests } from './data.js';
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
