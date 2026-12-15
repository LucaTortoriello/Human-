export function renderContributions(container, contributions) {
  const ns = 'http://www.w3.org/2000/svg';
  function node(tag, attrs, value) {
    const element = document.createElementNS(ns, tag);
    Object.entries(attrs).forEach(([name, v])=>element.setAttribute(name,v));
    if (value !== undefined) element.textContent=value;
    return element;
  }
  const chart=node('svg',{viewBox:'0 0 720 155',role:'img','aria-label':'Contributi al punteggio per A, B e C; valori equivalenti nella tabella sottostante.'});
  chart.append(node('title',{},'Contributi ponderati: lunghezze su scala comune da 0 a 100 punti.'));
  contributions.forEach((value,i)=>{
    const y=20+i*43;
    chart.append(node('text',{x:10,y:y+14,class:'int-chart-label'},'ABC'[i]));
    chart.append(node('rect',{x:40,y,width:600,height:20,rx:3,fill:'#eef3f1'}));
    chart.append(node('rect',{x:40,y,width:value*6,height:20,rx:3,fill:['#146b61','#405d73','#8b623b'][i]}));
    chart.append(node('text',{x:650,y:y+14,class:'int-chart-label'},value.toFixed(2).replace('.',',')));
  });
  container.replaceChildren(chart);
}
