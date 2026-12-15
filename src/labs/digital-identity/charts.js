import {interests} from './data.js';
import {movingEstimate} from './twin.js';
const NS='http://www.w3.org/2000/svg';
function node(tag,attrs={},text){const e=document.createElementNS(NS,tag);Object.entries(attrs).forEach(([k,v])=>e.setAttribute(k,v));if(text!==undefined)e.textContent=text;return e;}
function svg(width,height,title){const e=node('svg',{viewBox:`0 0 ${width} ${height}`,role:'img','aria-label':title});e.append(node('title',{},title));return e;}
export function profileChart(container,profile){
 const chart=svg(800,225,'Punteggi degli interessi inferiti; dati e rettifiche equivalenti nella tabella. Non sono probabilità.');
 const max=Math.max(10,...profile.raw);
 interests.forEach((name,i)=>{const y=12+i*42;chart.append(node('text',{x:5,y:y+17,class:'id-chart-label'},name),node('rect',{x:140,y,width:570,height:25,fill:'#eef3f1'}),node('rect',{x:140,y,width:570*profile.scores[i]/max,height:25,fill:'#146b61',rx:3}),node('text',{x:726,y:y+17,class:'id-chart-label'},String(profile.scores[i])));});
 container.replaceChildren(chart);
}
export function twinChart(container,twin,variable){
 const chart=svg(800,300,'Osservazioni sintetiche e media mobile; nessuna linea attraversa giorni senza osservazioni. Equivalente nella tabella temporale.');
 const max={activity:100,rest:12,steps:10000}[variable], x=day=>55+day/13*680, y=value=>245-value/max*205;
 for(const fraction of [0,.5,1])chart.append(node('line',{x1:55,x2:735,y1:y(max*fraction),y2:y(max*fraction),stroke:'#dce5df'}),node('text',{x:45,y:y(max*fraction)+4,'text-anchor':'end',class:'id-chart-label'},String(max*fraction)));
 for(const day of [0,4,8,13])chart.append(node('text',{x:x(day),y:270,'text-anchor':'middle',class:'id-chart-label'},`G${day}`));
 const observed=twin.observations.map(o=>({day:o.day,value:o[variable]}));
 const estimated=twin.observations.map((o,i)=>({day:o.day,value:movingEstimate(twin.observations.slice(0,i+1)).values[variable]}));
 for(const [series,color,dash] of [[observed,'#405d73',''],[estimated,'#146b61','5 4']]){
  let d='',previous=null;
  for(const p of series){if(!Number.isFinite(p.value)){previous=null;continue;}d+=`${previous!==null&&p.day===previous+1?'L':'M'}${x(p.day)},${y(p.value)} `;previous=p.day;chart.append(node('circle',{cx:x(p.day),cy:y(p.value),r:3.5,fill:color}));}
  chart.append(node('path',{d,fill:'none',stroke:color,'stroke-width':2,'stroke-dasharray':dash}));
 }
 chart.append(node('text',{x:55,y:293,class:'id-chart-label'},'Linea blu: osservazioni · Verde tratteggiata: media mobile · Tempo simulato'));
 container.replaceChildren(chart);
}
