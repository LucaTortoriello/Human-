const activity=[30,45,20,60,35,50,25,40,65,20,55,30,45,35];
const rest=[7,6.5,8,7.5,null,7,6,8,7,7.5,6.5,8,7,7.5];
const steps=[4000,6200,2800,8000,4500,6700,null,5200,8500,2900,7300,4100,6000,4700];
export const variables=Object.freeze([{id:'activity',label:'Attività',unit:'min'},{id:'rest',label:'Riposo',unit:'ore'},{id:'steps',label:'Passi simulati',unit:'passi'}]);
export function syntheticObservation(day){
  if(!Number.isInteger(day)||day<0||day>=activity.length)throw new RangeError('Giorno non disponibile');
  return {day,activity:activity[day],rest:rest[day],steps:steps[day]};
}
export function movingEstimate(observations,window=3){
  if(!Number.isInteger(window)||window<1)throw new RangeError('Finestra non valida');
  const asOf=observations.length?observations.at(-1).day:null;
  const slice=observations.filter(item=>item.day>asOf-window);
  const values={},counts={};
  for(const {id} of variables){
    const valid=slice.map(item=>item[id]).filter(Number.isFinite);
    counts[id]=valid.length;values[id]=valid.length?valid.reduce((a,b)=>a+b,0)/valid.length:null;
  }
  return {asOf,values,counts};
}
export class TwinModel {
  constructor(){this.reset();}
  reset(){this.day=0;this.flow=true;this.observations=[syntheticObservation(0)];}
  advance(){
    if(this.day>=activity.length-1)return false;
    this.day++;if(this.flow)this.observations.push(syntheticObservation(this.day));return true;
  }
  estimate(){const result=movingEstimate(this.observations);return {...result,stale:result.asOf!==this.day};}
  preset(){this.reset();for(let i=0;i<4;i++)this.advance();}
  get lastDay(){return activity.length-1;}
}
